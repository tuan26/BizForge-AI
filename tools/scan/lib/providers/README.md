# Discovery providers

Every provider exports `{ id, cost, enabled, search(query, ctx) }` and returns **raw candidates**:

```js
{ source, source_id, name, lat, lon, address, district, city, phone, email, website, social: [], opening_hours,
  extra: {}, evidence: [{ source, url, retrieved_at, fields: [...] }] }
```

`query` = `{ industry, osmTags, bbox: [south, west, north, east], area, limit }`.

| Provider | Cost | Status |
|---|---|---|
| `osm` (Overpass + Nominatim) | free, ODbL | on (default) |
| `csv` (manual import by Founder) | free | on |
| `places` (Google Places) | paid | **off**: stub only, Founder has not approved billing |

Adding a paid provider later: implement `search`, set `cost: "paid"`, keep `enabled: false` until the Founder approves; `scan.mjs` refuses to run any provider with `cost: "paid"` unless `--allow-paid` is passed.
