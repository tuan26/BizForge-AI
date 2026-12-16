"""Build the BizForge Lean CRM workbook from a single schema definition.

The schema in SCHEMA is the source of truth: it maps 1:1 to future PostgreSQL
tables (sheet = table, first column = primary key, *_id columns = foreign keys).
Run:  python3 crm/build_crm.py   ->  writes crm/BizForge-CRM.xlsx and crm/schema.md
"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT_DIR = Path(__file__).resolve().parent

# Enumerations used for dropdown validation (kept configurable here, not in sheets).
ENUMS = {
    "prospect_type": ["BUSINESS", "CREATOR", "INFLUENCER", "CELEBRITY", "PROFESSIONAL", "FREELANCER", "AGENCY", "OTHER"],
    "website_status": ["NOT_FOUND", "ACTIVE", "OUTDATED", "BROKEN", "SOCIAL_ONLY", "UNVERIFIED"],
    "confidence": ["HIGH", "MEDIUM", "LOW"],
    "design_level": ["STARTER", "L1", "L2", "L3", "L4"],
    "commercial_model": ["A", "B", "C"],
    "deployment_model": ["MANAGED", "STANDALONE"],
    "pipeline_stage": ["DISCOVERED", "QUALIFIED", "APPROVED_BY_FOUNDER", "PROTOTYPE_READY", "CONTACTED",
                       "RESPONDED", "NEGOTIATION", "WON", "LOST", "NO_RESPONSE"],
    "channel": ["ZALO", "PHONE", "EMAIL", "FACEBOOK", "INSTAGRAM", "TIKTOK", "WEBSITE_FORM", "OTHER"],
    "yes_no": ["YES", "NO", "UNKNOWN"],
    "duration": ["MONTHLY", "1Y", "2Y", "3Y", "5Y", "CUSTOM", "BUYOUT"],
    "currency": ["VND", "JPY"],
    "status_simple": ["TODO", "IN_PROGRESS", "DONE", "CANCELLED"],
    "cost_category": ["API", "AI_TOKENS", "HOSTING", "DOMAIN", "ASSETS", "LABOR", "OTHER"],
}

# sheet -> list of (column, type/enum, description)
SCHEMA = {
    "Prospects": [
        ("prospect_id", "text PK", "Mã khách tiềm năng, ví dụ P-0001"),
        ("type", "enum:prospect_type", "Loại khách"),
        ("name", "text", "Tên doanh nghiệp/thương hiệu công khai"),
        ("industry", "text", "Ngành nghề"),
        ("province_city", "text", "Tỉnh/thành"),
        ("address", "text", "Địa chỉ kinh doanh công khai"),
        ("website_url", "url", "Website chính thức (nếu có)"),
        ("social_urls", "text", "Kênh mạng xã hội chính thức"),
        ("business_phone", "text", "SĐT doanh nghiệp công khai (không lưu SĐT cá nhân riêng tư)"),
        ("business_email", "text", "Email công khai/hợp tác"),
        ("source", "text", "Nguồn dữ liệu (Places, YouTube, website…)"),
        ("source_place_id", "text", "Place ID / Channel ID nếu có"),
        ("collected_at", "datetime", "Thời điểm thu thập"),
        ("activity_evidence", "text", "Bằng chứng còn hoạt động (đánh giá gần đây, bài đăng…)"),
        ("pipeline_stage", "enum:pipeline_stage", "Trạng thái pipeline"),
        ("notes", "text", "Ghi chú"),
    ],
    "Inbound_Leads": [
        ("lead_id", "text PK", "L-YYYYMMDD-xxxx, tạo bởi Apps Script khi khách gửi form website"),
        ("received_at", "datetime", "Thời điểm nhận (giờ máy chủ)"),
        ("name", "text", "Tên người liên hệ (khách tự nhập)"),
        ("contact", "text", "Zalo/SĐT/email khách tự nhập để BizForge liên hệ lại"),
        ("business", "text", "Tên doanh nghiệp (nếu có)"),
        ("industry", "text", "Lĩnh vực khách chọn"),
        ("link", "url", "Website/fanpage hiện có (nếu có)"),
        ("interest", "text", "Mẫu/gói khách quan tâm"),
        ("message", "text", "Lời nhắn"),
        ("page_lang", "text", "Ngôn ngữ trang khi gửi: vi/en/ja"),
        ("page_path", "text", "Trang gửi form"),
        ("consent", "enum:yes_no", "Khách đồng ý để BizForge liên hệ"),
        ("pipeline_stage", "enum:pipeline_stage", "Founder cập nhật; mặc định RESPONDED (khách chủ động liên hệ)"),
        ("prospect_id", "FK Prospects", "Gắn khi Founder chuyển thành khách tiềm năng"),
        ("founder_notes", "text", "Ghi chú của Founder"),
    ],
    "Website_Audit": [
        ("audit_id", "text PK", "A-0001"),
        ("prospect_id", "FK Prospects", ""),
        ("audited_at", "datetime", ""),
        ("website_status", "enum:website_status", ""),
        ("lighthouse_performance_mobile", "number", "0–100"),
        ("lighthouse_seo", "number", "0–100"),
        ("lighthouse_accessibility", "number", "0–100"),
        ("visual_score", "number", "0–20, có lý do"),
        ("mobile_score", "number", "0–15"),
        ("conversion_score", "number", "0–15"),
        ("total_quality_score", "number", "0–100"),
        ("key_issues", "text", "Vấn đề chính kèm vị trí"),
        ("evidence_urls", "text", "Link ảnh chụp/kết quả đo"),
        ("confidence", "enum:confidence", ""),
    ],
    "Opportunity_Scoring": [
        ("score_id", "text PK", "S-0001"),
        ("prospect_id", "FK Prospects", ""),
        ("scored_at", "datetime", ""),
        ("activity", "number", "0–20"),
        ("ability_to_pay", "number", "0–20"),
        ("website_need", "number", "0–20"),
        ("business_value", "number", "0–15"),
        ("decision_maker_access", "number", "0–15"),
        ("upsell_potential", "number", "0–10"),
        ("total_score", "number", "0–100 (heuristic, KHÔNG phải xác suất mua)"),
        ("reasons", "text", "Lý do chấm điểm"),
        ("unverified_info", "text", "Thông tin chưa xác minh"),
        ("confidence", "enum:confidence", ""),
        ("weights_version", "text", "Phiên bản trọng số cấu hình"),
    ],
    "Proposals": [
        ("proposal_id", "text PK", "Q-0001"),
        ("prospect_id", "FK Prospects", ""),
        ("option_label", "text", "A/B/C (phương án)"),
        ("design_level", "enum:design_level", ""),
        ("commercial_model", "enum:commercial_model", ""),
        ("duration", "enum:duration", ""),
        ("scope_summary", "text", "Trang & chức năng"),
        ("effort_hours", "number", "Công số dự kiến"),
        ("currency", "enum:currency", ""),
        ("design_fee", "number", "Phí thiết kế"),
        ("operation_fee_year", "number", "Phí vận hành/năm"),
        ("total_first_year", "number", ""),
        ("internal_cost", "number", "NỘI BỘ – không gửi khách"),
        ("expected_profit", "number", "NỘI BỘ – không gửi khách"),
        ("recommended", "enum:yes_no", "Phương án AI đề xuất"),
        ("founder_approved", "enum:yes_no", ""),
        ("report_url", "url", "Báo cáo gửi khách"),
    ],
    "Prototypes": [
        ("prototype_id", "text PK", "PR-0001"),
        ("prospect_id", "FK Prospects", ""),
        ("proposal_id", "FK Proposals", ""),
        ("design_level", "enum:design_level", ""),
        ("preview_url", "url", "Preview riêng tư, noindex"),
        ("created_at", "datetime", ""),
        ("build_hours", "number", "Thời gian tạo thực tế"),
        ("build_cost", "number", "Chi phí thực tế (API/AI)"),
        ("quality_gate_passed", "enum:yes_no", ""),
        ("test_evidence_url", "url", "Ảnh chụp/kết quả Playwright, Lighthouse"),
        ("founder_approved", "enum:yes_no", ""),
    ],
    "Sales_Activities": [
        ("activity_id", "text PK", "SA-0001"),
        ("prospect_id", "FK Prospects", ""),
        ("contacted_at", "datetime", "Ngày giờ liên hệ"),
        ("channel", "enum:channel", ""),
        ("reached_decision_maker", "enum:yes_no", "Đã gặp đúng người quyết định?"),
        ("summary", "text", "Nội dung trao đổi"),
        ("customer_response", "text", "Phản hồi"),
        ("budget_mentioned", "number", "Ngân sách khách nêu"),
        ("option_interested", "text", "Phương án khách quan tâm"),
        ("price_quoted", "number", "Giá đã báo"),
        ("outcome", "enum:pipeline_stage", "Kết quả"),
        ("lost_reason", "text", "Lý do từ chối"),
    ],
    "Follow_ups": [
        ("followup_id", "text PK", "F-0001"),
        ("prospect_id", "FK Prospects", ""),
        ("due_date", "date", "Ngày Founder cần liên hệ lại"),
        ("attempt_no", "number", "Lần thứ"),
        ("planned_message", "text", "Nội dung dự kiến (Founder tự gửi)"),
        ("status", "enum:status_simple", ""),
    ],
    "Won_Customers": [
        ("customer_id", "text PK", "C-0001"),
        ("prospect_id", "FK Prospects", ""),
        ("legal_name", "text", "Tên pháp lý"),
        ("tax_code", "text", "MST (nếu có)"),
        ("contact_person", "text", ""),
        ("decision_maker", "text", ""),
        ("country", "text", ""),
        ("language", "text", ""),
        ("currency", "enum:currency", ""),
        ("won_at", "date", ""),
    ],
    "Contracts": [
        ("contract_id", "text PK", "CT-0001"),
        ("customer_id", "FK Won_Customers", ""),
        ("website_name", "text", ""),
        ("commercial_model", "enum:commercial_model", ""),
        ("deployment_model", "enum:deployment_model", ""),
        ("design_level", "enum:design_level", ""),
        ("package_id", "FK Service_Packages", "Phiên bản gói tại thời điểm ký"),
        ("price_snapshot", "text", "Snapshot giá & quyền lợi lúc ký"),
        ("design_fee", "number", ""),
        ("signed_at", "date", ""),
        ("service_start", "date", "Theo điều khoản, không mặc định ngày cọc"),
        ("service_end", "date", ""),
        ("source_code_rights", "text", ""),
        ("dev_progress", "enum:status_simple", "Tiến độ phát triển"),
        ("accepted_at", "date", "Nghiệm thu"),
        ("handed_over_at", "date", "Bàn giao"),
        ("infrastructure", "text", "Hosting/CMS/domain"),
        ("contract_file_url", "url", ""),
    ],
    "Payments": [
        ("payment_id", "text PK", "PM-0001"),
        ("contract_id", "FK Contracts", ""),
        ("type", "text", "Đặt cọc / đợt / gia hạn / hoàn tiền"),
        ("amount", "number", ""),
        ("currency", "enum:currency", ""),
        ("due_date", "date", ""),
        ("paid_at", "date", ""),
        ("method", "text", ""),
        ("invoice_ref", "text", "Số hóa đơn/chứng từ"),
    ],
    "Service_Packages": [
        ("package_id", "text PK", "PKG-L1-OPS-v1"),
        ("name", "text", ""),
        ("version", "text", ""),
        ("design_level", "enum:design_level", ""),
        ("commercial_model", "enum:commercial_model", ""),
        ("duration", "enum:duration", ""),
        ("price", "number", ""),
        ("currency", "enum:currency", ""),
        ("benefits", "text", "Quyền lợi, hạn mức hỗ trợ"),
        ("active", "enum:yes_no", "Đang bán?"),
    ],
    "Renewals": [
        ("renewal_id", "text PK", "R-0001"),
        ("contract_id", "FK Contracts", ""),
        ("expires_at", "date", ""),
        ("remind_from", "date", "Bắt đầu nhắc (90/60/30/15/7 ngày)"),
        ("renewal_price", "number", ""),
        ("status", "text", "Chưa liên hệ / đã nhắc / đã gia hạn / không gia hạn"),
        ("notes", "text", ""),
    ],
    "Costs": [
        ("cost_id", "text PK", "CO-0001"),
        ("date", "date", ""),
        ("category", "enum:cost_category", ""),
        ("workstream", "text", "WS1…WS9"),
        ("prospect_id", "FK Prospects", "Nếu gắn với khách cụ thể"),
        ("contract_id", "FK Contracts", "Nếu gắn với hợp đồng"),
        ("amount", "number", ""),
        ("currency", "text", "USD/VND"),
        ("hours", "number", "Thời gian làm"),
        ("description", "text", ""),
    ],
    "Profitability": [
        ("contract_id", "FK Contracts", ""),
        ("contract_value", "number", "Tổng giá trị hợp đồng"),
        ("cash_collected", "number", "Tiền đã thu"),
        ("receivable", "number", "Công nợ"),
        ("costs_to_date", "number", "Chi phí thực tế"),
        ("future_ops_cost_reserve", "number", "Dự phòng chi phí vận hành còn lại"),
        ("contribution_margin", "number", "Lãi đóng góp"),
        ("notes", "text", "Không ghi nhận tiền trả trước nhiều năm là lợi nhuận ngay"),
    ],
}

HEADER_FILL = PatternFill("solid", fgColor="1F1B16")
HEADER_FONT = Font(bold=True, color="F4EFE6")


def build_workbook() -> Workbook:
    wb = Workbook()
    wb.remove(wb.active)
    lists = wb.create_sheet("_lists")
    for col, (enum_name, values) in enumerate(ENUMS.items(), start=1):
        lists.cell(row=1, column=col, value=enum_name).font = Font(bold=True)
        for row, value in enumerate(values, start=2):
            lists.cell(row=row, column=col, value=value)
    enum_ranges = {
        name: f"'_lists'!${get_column_letter(i)}$2:${get_column_letter(i)}${len(v) + 1}"
        for i, (name, v) in enumerate(ENUMS.items(), start=1)
    }
    for sheet_name, columns in SCHEMA.items():
        ws = wb.create_sheet(sheet_name)
        for col, (name, kind, desc) in enumerate(columns, start=1):
            cell = ws.cell(row=1, column=col, value=name)
            cell.fill, cell.font = HEADER_FILL, HEADER_FONT
            cell.alignment = Alignment(vertical="center")
            ws.cell(row=2, column=col, value=f"{kind}{' — ' + desc if desc else ''}").font = Font(italic=True, color="7A7064")
            ws.column_dimensions[get_column_letter(col)].width = max(14, min(42, len(name) + 6))
            if kind.startswith("enum:"):
                dv = DataValidation(type="list", formula1=enum_ranges[kind[5:]], allow_blank=True)
                ws.add_data_validation(dv)
                dv.add(f"{get_column_letter(col)}3:{get_column_letter(col)}2000")
        ws.freeze_panes = "B3"
    lists.sheet_state = "hidden"
    return wb


def build_schema_md() -> str:
    lines = [
        "# BizForge Lean CRM — Schema",
        "",
        "> Sinh tự động từ `crm/build_crm.py` — không sửa tay. Mỗi sheet = 1 bảng PostgreSQL tương lai;",
        "> cột đầu = khóa chính; cột `FK <Sheet>` = khóa ngoại. Hàng 2 trong file Excel là mô tả, dữ liệu bắt đầu từ hàng 3.",
        "",
    ]
    for sheet, columns in SCHEMA.items():
        lines += [f"## {sheet}", "", "| Cột | Kiểu | Mô tả |", "|---|---|---|"]
        lines += [f"| `{n}` | {k} | {d} |" for n, k, d in columns]
        lines.append("")
    lines += ["## Danh mục giá trị (enum)", ""]
    lines += [f"- **{k}**: {', '.join(v)}" for k, v in ENUMS.items()]
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    build_workbook().save(OUT_DIR / "BizForge-CRM.xlsx")
    (OUT_DIR / "schema.md").write_text(build_schema_md(), encoding="utf-8")
    print("Wrote", OUT_DIR / "BizForge-CRM.xlsx", "and schema.md")
