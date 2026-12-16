/**
 * BizForge — website contact form → Google Sheet "Inbound_Leads" (Lean CRM).
 * Paste into Extensions → Apps Script of the CRM Google Sheet. Setup: tools/crm-webhook/README.md.
 *
 * Contract (the website's server action, apps/website/src/app/actions/contact.ts):
 *   POST JSON { token, name, contact, business, industry, link, interest, message, page_lang, page_path, consent, receivedAt }
 *   → JSON { ok: true, id } | { ok: false, error }
 * Apps Script web apps cannot read request headers, so the shared secret travels in the body.
 * Nothing here contacts the customer. The only optional e-mail goes to the Founder (Script property NOTIFY_EMAIL).
 */
var SHEET = 'Inbound_Leads';
var COLS = ['lead_id', 'received_at', 'name', 'contact', 'business', 'industry', 'link', 'interest', 'message',
  'page_lang', 'page_path', 'consent', 'pipeline_stage', 'prospect_id', 'founder_notes'];
var STAGES = ['DISCOVERED', 'QUALIFIED', 'APPROVED_BY_FOUNDER', 'PROTOTYPE_READY', 'CONTACTED',
  'RESPONDED', 'NEGOTIATION', 'WON', 'LOST', 'NO_RESPONSE'];
var LIMITS = { name: 120, contact: 160, business: 160, industry: 80, link: 300, interest: 120, message: 2000, page_lang: 5, page_path: 200 };

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k) || ''; }
/** Plain text only: trims, caps length, and neutralises spreadsheet formulas (=, +, -, @ at the start). */
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}
function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  if (sh.getLastRow() === 0) {
    sh.appendRow(COLS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, COLS.length).setFontWeight('bold');
    var rule = SpreadsheetApp.newDataValidation().requireValueInList(STAGES, true).setAllowInvalid(false).build();
    sh.getRange(2, COLS.indexOf('pipeline_stage') + 1, 999, 1).setDataValidation(rule);
  }
  return sh;
}
function same_(a, b) { return String(a) === String(b); }

/** Run once from the editor (▶ setup) to create the tab and check the token is set. */
function setup() {
  sheet_();
  if (!prop_('TOKEN')) throw new Error('Thiếu Script property TOKEN (xem README).');
  return 'OK';
}

function doPost(e) {
  var body;
  try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return json_({ ok: false, error: 'bad_json' }); }
  var token = prop_('TOKEN');
  if (!token || body.token !== token) return json_({ ok: false, error: 'unauthorized' });

  var r = {};
  for (var k in LIMITS) r[k] = clean_(body[k], LIMITS[k]);
  if (!r.name || r.contact.length < 6) return json_({ ok: false, error: 'invalid' });
  if (body.consent !== true) return json_({ ok: false, error: 'no_consent' });
  if (r.page_lang && ['vi', 'en', 'ja'].indexOf(r.page_lang) < 0) r.page_lang = '';

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  try {
    var sh = sheet_(), now = new Date();
    // Same contact + same message within 10 minutes = a double click or a retry: keep one row.
    var last = sh.getLastRow();
    if (last > 1) {
      var from = Math.max(2, last - 19), rows = sh.getRange(from, 1, last - from + 1, COLS.length).getValues();
      for (var i = rows.length - 1; i >= 0; i--) {
        var at = new Date(rows[i][1]);
        if (now - at > 10 * 60 * 1000) break;
        if (same_(rows[i][3], r.contact) && same_(rows[i][8], r.message)) return json_({ ok: true, id: rows[i][0], duplicate: true });
      }
    }
    var tz = Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh';
    var id = 'L-' + Utilities.formatDate(now, tz, 'yyyyMMdd') + '-' + Utilities.getUuid().slice(0, 4).toUpperCase();
    sh.appendRow([id, now, r.name, r.contact, r.business, r.industry, r.link, r.interest, r.message, r.page_lang, r.page_path,
      'YES', 'RESPONDED', '', '']);
    var to = prop_('NOTIFY_EMAIL');
    if (to) {
      MailApp.sendEmail(to, 'BizForge: khách mới để lại liên hệ (' + id + ')',
        [r.name + ' · ' + r.contact, r.business && 'Doanh nghiệp: ' + r.business, r.industry && 'Lĩnh vực: ' + r.industry,
          r.interest && 'Quan tâm: ' + r.interest, r.link && 'Link: ' + r.link, r.message && '\n' + r.message,
          '\nTrang: ' + r.page_path + ' (' + r.page_lang + ')', 'Mở Sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()]
          .filter(function (x) { return x; }).join('\n'));
    }
    return json_({ ok: true, id: id });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Read access for the local Management Console (tools/console). Off unless Script property ALLOW_READ = "yes".
 * GET ?token=…&limit=200 → { ok, leads: [ {lead_id, …}, … ] } newest first.
 */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (prop_('ALLOW_READ') !== 'yes') return json_({ ok: false, error: 'read_disabled' });
  if (!prop_('TOKEN') || p.token !== prop_('TOKEN')) return json_({ ok: false, error: 'unauthorized' });
  var sh = sheet_(), last = sh.getLastRow();
  if (last < 2) return json_({ ok: true, leads: [] });
  var n = Math.min(Math.max(parseInt(p.limit, 10) || 200, 1), 500), from = Math.max(2, last - n + 1);
  var rows = sh.getRange(from, 1, last - from + 1, COLS.length).getValues().reverse();
  return json_({ ok: true, leads: rows.map(function (row) {
    var o = {}; COLS.forEach(function (c, i) { o[c] = row[i] instanceof Date ? row[i].toISOString() : row[i]; }); return o;
  }) });
}
