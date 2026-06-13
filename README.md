# CampusBI — 高校数据看板 / university BI dashboard

An interactive university **business-intelligence dashboard**. Filter by **year** and
**school**, switch between **admissions / careers / research**, and the KPIs and the
breakdown chart **re-aggregate live** — with drill-down: pick a school and the chart
regroups by year.

> **Live:** https://university-dashboard.vercel.app
> **Stack:** Vite + React + TypeScript, zero runtime deps, no backend.

---

## Aggregation engine (`src/lib/agg.ts`)

A tiny, honest group-by layer over a flat record set:

- **filter** by year and/or school,
- **sum** and **admitted-weighted average** (`wAvg`) — so employment-rate / salary are
  weighted by cohort size, not naïvely averaged across schools,
- **groupBy(dimension, metric, mode)** with automatic **drill-down**: dimension is
  *school* when viewing all schools, and switches to *year* once a school is selected.

KPIs are derived from the filtered set (e.g. 录取率 = Σ admitted / Σ applicants),
and everything recomputes via `useMemo` on filter/tab change.

## Data (`src/data/records.ts`)

16 synthetic program-year records (4 schools × 4 years) with applicants, admitted,
employment rate, average salary, papers and funding.

## Run locally

```bash
npm install
npm run dev
npm run build
```

## Roadmap

- [ ] CSV upload + arbitrary dimension/metric picker.
- [ ] Multi-dimension pivot + export.
- [ ] Year-over-year deltas and trend lines.

## License

MIT © Longyu Xu
