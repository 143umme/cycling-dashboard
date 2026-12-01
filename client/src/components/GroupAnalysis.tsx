import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { athletes, type Gender, type GroupType, type YearKey } from "@/lib/athleteData";

interface GroupAnalysisProps { yearView: YearKey | "Compare"; }
const groups = [
  { group: "SD" as GroupType, gender: "Male" as Gender, label: "Short Distance · Male", color: "#f97316" },
  { group: "SD" as GroupType, gender: "Female" as Gender, label: "Short Distance · Female", color: "#ec4899" },
  { group: "LD" as GroupType, gender: "Male" as Gender, label: "Long Distance · Male", color: "#22c55e" },
  { group: "LD" as GroupType, gender: "Female" as Gender, label: "Long Distance · Female", color: "#0891b2" },
];
const years: YearKey[] = ["2025", "2026", "2027"];
const colors: Record<YearKey, string> = { "2025": "#6366f1", "2026": "#0ea5e9", "2027": "#eab308" };
const n = (v: number | null | undefined) => v == null ? null : v;
const avg = (values: (number | null | undefined)[]) => { const valid = values.filter((v): v is number => typeof v === "number" && Number.isFinite(v)); return valid.length ? Number((valid.reduce((a, b) => a + b, 0) / valid.length).toFixed(1)) : null; };

export default function GroupAnalysis({ yearView }: GroupAnalysisProps) {
  const [selected, setSelected] = useState(0);
  const group = groups[selected];
  const members = useMemo(() => athletes.filter(a => a.group === group.group && a.gender === group.gender), [group]);
  const summaries = years.map(year => ({
    year,
    "Hip Rotation L": avg(members.map(a => a.data[year].jointROM.hipTotalRomL)),
    "Hip Rotation R": avg(members.map(a => a.data[year].jointROM.hipTotalRomR)),
    "FMS Total": avg(members.map(a => a.data[year].functionalMovement.totalScore)),
    "Trunk Flexors": avg(members.map(a => a.data[year].trunkEndurance.flexors)),
    "CMJ Height": avg(members.map(a => a.data[year].counterMovementJump?.jumpHeight)),
  }));
  const rows = members.map(a => ({
    name: a.name,
    year2027: a.data["2027"],
    prior2026: a.data["2026"],
  }));

  return <div className="space-y-6">
    <div className="grid grid-cols-1 gap-3 md:grid-cols-4">{groups.map((g, i) => <button key={g.label} onClick={() => setSelected(i)} className={`rounded-xl p-4 text-left transition ${selected === i ? "text-white shadow-lg" : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"}`} style={selected === i ? { background: g.color } : undefined}><div className="text-sm font-bold">{g.label}</div><div className="mt-1 text-xs opacity-80">{athletes.filter(a => a.group === g.group && a.gender === g.gender).length} athletes</div></button>)}</div>
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm" style={{ borderTop: `4px solid ${group.color}` }}>
      <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-bold" style={{ color: group.color }}>{group.label}</h2><p className="mt-1 text-sm text-slate-500">{members.length} current 2027 athletes · historical values retained where available</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">View: {yearView === "Compare" ? "2025 · 2026 · 2027" : yearView}</span></div>
    </section>
    <section className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm"><h3 className="mb-4 text-lg font-bold text-slate-800">Group comparison overview</h3><ResponsiveContainer width="100%" height={330}><BarChart data={summaries} margin={{ top: 10, right: 20, left: 0, bottom: 25 }}><CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" /><XAxis dataKey="year" /><YAxis /><Tooltip /><Legend /><Bar dataKey="Hip Rotation L" fill="#6366f1" radius={[5,5,0,0]} /><Bar dataKey="Hip Rotation R" fill="#0ea5e9" radius={[5,5,0,0]} /><Bar dataKey="FMS Total" fill="#22c55e" radius={[5,5,0,0]} /><Bar dataKey="CMJ Height" fill="#eab308" radius={[5,5,0,0]} /></BarChart></ResponsiveContainer><p className="mt-2 text-xs text-slate-500">CMJ bars are populated only for 2027. Other metrics show available historical and current group averages.</p></section>
    <section className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm"><h3 className="mb-4 text-lg font-bold text-slate-800">Current roster and 2027 results</h3><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm"><thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-3 py-3">Athlete</th><th className="px-3 py-3">Hip rotation L/R</th><th className="px-3 py-3">FMS /21</th><th className="px-3 py-3">CMJ height</th><th className="px-3 py-3">Prior FMS 2026</th></tr></thead><tbody className="divide-y divide-slate-100">{rows.map(r => <tr key={r.name}><td className="px-3 py-3 font-semibold text-slate-700">{r.name}</td><td className="px-3 py-3"><span className="font-semibold text-yellow-700">{n(r.year2027.jointROM.hipTotalRomL) ?? "—"}° / {n(r.year2027.jointROM.hipTotalRomR) ?? "—"}°</span></td><td className="px-3 py-3 font-semibold text-green-700">{n(r.year2027.functionalMovement.totalScore) ?? "—"}</td><td className="px-3 py-3 font-semibold text-orange-700">{n(r.year2027.counterMovementJump?.jumpHeight) ?? "—"} cm</td><td className="px-3 py-3 text-slate-500">{n(r.prior2026.functionalMovement.totalScore) ?? "—"}</td></tr>)}</tbody></table></div></section>
  </div>;
}
