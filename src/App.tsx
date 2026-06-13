import { useMemo, useState } from "react";
import { applyFilter, sum, wAvg, groupBy, type Filter, type Row } from "./lib/agg";
import { rows, schools, years } from "./data/records";

type Tab = "adm" | "career" | "research";

export default function App() {
  const [f, setF] = useState<Filter>({ year: "all", school: "all" });
  const [tab, setTab] = useState<Tab>("adm");
  const data = useMemo(() => applyFilter(rows, f), [f]);
  const dim: "school" | "year" = f.school === "all" ? "school" : "year";

  const metric: keyof Row = tab === "adm" ? "applicants" : tab === "career" ? "avgSalary" : "papers";
  const mode = tab === "career" ? "wavg" : "sum";
  const groups = useMemo(() => groupBy(data, dim, metric, mode as "sum" | "wavg"), [data, dim, metric, mode]);
  const max = Math.max(1, ...groups.map((g) => g.value));

  const admitRate = sum(data, "applicants") > 0 ? sum(data, "admitted") / sum(data, "applicants") : 0;

  return (
    <div className="app">
      <header className="top">
        <div className="brand">CampusBI</div>
        <h1>高校数据看板</h1>
        <p className="sub">按年份与学院筛选，招生 / 就业 / 科研指标实时分组聚合与下钻。100% 浏览器本地。</p>
      </header>

      <main>
        <div className="filters">
          <Select label="年份" value={String(f.year)} onChange={(v) => setF({ ...f, year: v === "all" ? "all" : Number(v) })}
            opts={[["all", "全部"], ...years.map((y) => [String(y), String(y)] as [string, string])]} />
          <Select label="学院" value={f.school} onChange={(v) => setF({ ...f, school: v })}
            opts={[["all", "全部"], ...schools.map((s) => [s, s] as [string, string])]} />
          <span className="dim">下钻维度：{dim === "school" ? "按学院" : "按年份"}</span>
        </div>

        <nav className="tabs">
          {([["adm", "招生"], ["career", "就业"], ["research", "科研"]] as [Tab, string][]).map(([id, l]) => (
            <button key={id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>{l}</button>
          ))}
        </nav>

        <div className="cards">
          {tab === "adm" && <>
            <Card k="申请人数" v={sum(data, "applicants").toLocaleString()} />
            <Card k="录取人数" v={sum(data, "admitted").toLocaleString()} />
            <Card k="录取率" v={(admitRate * 100).toFixed(1) + "%"} />
          </>}
          {tab === "career" && <>
            <Card k="加权就业率" v={(wAvg(data, "employmentRate", "admitted") * 100).toFixed(1) + "%"} />
            <Card k="加权平均薪资" v={wAvg(data, "avgSalary", "admitted").toFixed(1) + " 万"} />
            <Card k="毕业生(录取)" v={sum(data, "admitted").toLocaleString()} />
          </>}
          {tab === "research" && <>
            <Card k="论文总数" v={sum(data, "papers").toLocaleString()} />
            <Card k="科研经费" v={sum(data, "funding").toLocaleString() + " 万"} />
            <Card k="人均论文" v={(sum(data, "admitted") > 0 ? (sum(data, "papers") / sum(data, "admitted") * 1000).toFixed(1) : "0") + " ‰"} />
          </>}
        </div>

        <div className="chart">
          <div className="chead">
            {tab === "adm" ? "申请人数" : tab === "career" ? "平均薪资（万）" : "论文数"} · {dim === "school" ? "按学院" : "按年份"}
          </div>
          {groups.map((g) => (
            <div key={g.key} className="grow">
              <span className="gk">{g.key}</span>
              <div className="gtrack"><div className="gfill" style={{ width: `${(g.value / max) * 100}%` }} /></div>
              <span className="gv">{tab === "career" ? g.value.toFixed(1) : Math.round(g.value).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </main>

      <footer className="foot">
        <span>CampusBI · 分组聚合在浏览器本地完成（加权就业率/薪资按录取人数加权）· 演示数据</span>
        <a href="https://github.com/JessicaPesonel/university-dashboard" target="_blank" rel="noreferrer">GitHub · 源码 ↗</a>
      </footer>
    </div>
  );
}

function Select({ label, value, onChange, opts }: { label: string; value: string; onChange: (v: string) => void; opts: [string, string][] }) {
  return (
    <label className="sel">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

function Card({ k, v }: { k: string; v: string }) {
  return <div className="statcard"><div className="sv">{v}</div><div className="sk">{k}</div></div>;
}
