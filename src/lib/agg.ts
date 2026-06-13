export interface Row {
  year: number;
  school: string;
  applicants: number;
  admitted: number;
  employmentRate: number; // 0–1
  avgSalary: number; // 万元/年
  papers: number;
  funding: number; // 万元
}

export interface Filter {
  year: number | "all";
  school: string | "all";
}

export const applyFilter = (rows: Row[], f: Filter) =>
  rows.filter((r) => (f.year === "all" || r.year === f.year) && (f.school === "all" || r.school === f.school));

export const sum = (rows: Row[], k: keyof Row) => rows.reduce((a, r) => a + (r[k] as number), 0);

export const wAvg = (rows: Row[], k: keyof Row, weight: keyof Row) => {
  const w = sum(rows, weight);
  return w > 0 ? rows.reduce((a, r) => a + (r[k] as number) * (r[weight] as number), 0) / w : 0;
};

export interface GroupPoint {
  key: string;
  value: number;
}

/** Group rows by a dimension and aggregate a metric (sum or admitted-weighted avg). */
export function groupBy(rows: Row[], dim: "school" | "year", metric: keyof Row, mode: "sum" | "wavg"): GroupPoint[] {
  const m = new Map<string, Row[]>();
  for (const r of rows) {
    const key = String(r[dim]);
    (m.get(key) ?? m.set(key, []).get(key)!).push(r);
  }
  const out = [...m.entries()].map(([key, rs]) => ({
    key,
    value: mode === "sum" ? sum(rs, metric) : wAvg(rs, metric, "admitted"),
  }));
  return out.sort((a, b) => (dim === "year" ? a.key.localeCompare(b.key) : b.value - a.value));
}
