import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Athlete, AthleteYear, YearKey } from "@/lib/athleteData";
import { YBalanceTest } from "./YBalanceTest";
import IsokineticsChart from "./IsokineticsChart";
import IKTMetricsSummary from "./IKTMetricsSummary";

interface TestTabsProps {
  athlete: Athlete;
  yearView: YearKey | "Compare";
  teamAvg2025: AthleteYear;
  teamAvg2026: AthleteYear;
}

const years: YearKey[] = ["2025", "2026", "2027"];
const yearColors: Record<YearKey, string> = { "2025": "#6366f1", "2026": "#0ea5e9", "2027": "#eab308" };
const tabs = [
  ["jointrom", "Joint ROM & Flexibility", "#3b82f6", "🦵"],
  ["isometric", "Isometric Strength", "#f97316", "💪"],
  ["fms", "Functional Movement", "#22c55e", "🏃"],
  ["trunk", "Trunk Endurance", "#14b8a6", "🧘"],
  ["cmj", "Counter Movement Jump", "#eab308", "⬆"],
  ["ybalance", "Y-Balance Test", "#8b5cf6", "⚖️"],
  ["isokinetic", "Isokinetic Knee Test", "#ec4899", "🦵"],
] as const;

const fmt = (value: number | null | undefined, digits = 1) => value == null || !Number.isFinite(value) ? "—" : value.toFixed(digits);
const safe = (value: number | null | undefined) => value == null || !Number.isFinite(value) ? null : value;

function YearCell({ value, unit = "", year }: { value: number | null | undefined; unit?: string; year: YearKey }) {
  return <span className="font-semibold" style={{ color: yearColors[year] }}>{fmt(value)}{value == null ? "" : unit}</span>;
}

function ComparisonTable({ rows, normLabel }: { rows: { label: string; unit?: string; values: Record<YearKey, number | null | undefined>; normative?: number; direction?: "gte" | "lte" }[]; normLabel?: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[680px] text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
          <tr><th className="px-4 py-3">Metric</th>{years.map(y => <th key={y} className="px-4 py-3">{y}</th>)}{normLabel && <th className="px-4 py-3">Normative</th>}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.map(row => (
            <tr key={row.label}>
              <td className="px-4 py-3 font-semibold text-slate-700">{row.label}</td>
              {years.map(y => <td key={y} className="px-4 py-3"><YearCell value={row.values[y]} unit={row.unit} year={y} /></td>)}
              {normLabel && <td className="px-4 py-3 text-xs font-semibold text-slate-500">{row.normative == null ? "—" : `${row.direction === "lte" ? "<" : ">"}${row.normative}${row.unit ?? ""}`}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TestTabs({ athlete }: TestTabsProps) {
  const [activeTab, setActiveTab] = useState<string>("jointrom");
  const d = athlete.data;
  const joint = (key: keyof typeof d["2027"]["jointROM"]) => ({ "2025": d["2025"].jointROM[key] as number | null, "2026": d["2026"].jointROM[key] as number | null, "2027": d["2027"].jointROM[key] as number | null });
  const strength = (key: keyof typeof d["2027"]["isometricStrength"]) => ({ "2025": d["2025"].isometricStrength[key], "2026": d["2026"].isometricStrength[key], "2027": d["2027"].isometricStrength[key] });
  const trunk = (key: keyof typeof d["2027"]["trunkEndurance"]) => ({ "2025": d["2025"].trunkEndurance[key], "2026": d["2026"].trunkEndurance[key], "2027": d["2027"].trunkEndurance[key] });
  const fms = (key: keyof typeof d["2027"]["functionalMovement"]) => ({ "2025": d["2025"].functionalMovement[key] as number | null, "2026": d["2026"].functionalMovement[key] as number | null, "2027": d["2027"].functionalMovement[key] as number | null });
  const fmsRows = [
    ["Deep Squat", "deepSquat"], ["Single-leg Squat", "singleLegSquat"], ["Pelvic Tilting", "pelvicTilting"],
    ["Scapular Control", "scapularControl"], ["Lumbopelvic Control", "lumbopelvicControl"], ["Trunk Stability", "trunkStability"], ["Rotatory Stability", "rotatoryStability"], ["Total Score", "totalScore"],
  ] as const;
  const cmj = (key: "jumpHeight" | "reactiveStrengthIndex") => ({ "2025": null, "2026": null, "2027": d["2027"].counterMovementJump?.[key] ?? null });

  return <div className="space-y-6">
    <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-2">
      {tabs.map(([id, label, color, icon]) => <button key={id} onClick={() => setActiveTab(id)} className={`whitespace-nowrap rounded-t-lg px-4 py-2 text-sm font-semibold ${activeTab === id ? "text-white" : "text-slate-600 hover:text-slate-900"}`} style={activeTab === id ? { backgroundColor: color } : undefined}>{icon} {label}</button>)}
    </div>

    {activeTab === "jointrom" && <section className="space-y-5 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
      <div><h3 className="text-lg font-bold text-slate-800">Joint ROM & Flexibility</h3><p className="mt-1 text-sm text-slate-500">2027 values are imported from the new workbook; previous results remain available for comparison.</p></div>
      <div className="grid gap-5 lg:grid-cols-3">
        <ComparisonTable normLabel="Normative" rows={[["Hip Rotation L", "hipTotalRomL"], ["Hip Rotation R", "hipTotalRomR"], ["Hip Extension L", "hipExtensionL"], ["Hip Extension R", "hipExtensionR"], ["Hip Abduction L", "hipAbductionL"], ["Hip Abduction R", "hipAbductionR"]].map(([label, key]) => ({ label, unit: "°", values: joint(key as any), normative: key.startsWith("hipExtension") ? 0 : undefined, direction: "gte" }))} />
        <ComparisonTable normLabel="Normative" rows={[["Knee Flexion L", "kneeFlexionL"], ["Knee Flexion R", "kneeFlexionR"], ["Hamstrings 90–90 L", "hamstrings90_90L"], ["Hamstrings 90–90 R", "hamstrings90_90R"]].map(([label, key]) => ({ label, unit: "°", values: joint(key as any), normative: key.startsWith("knee") ? 60 : 16, direction: key.startsWith("knee") ? "gte" : "lte" }))} />
        <ComparisonTable rows={[["Forward Reaching Test", "forwardReachingTest"]].map(([label, key]) => ({ label, unit: " cm", values: joint(key as any) }))} />
      </div>
    </section>}

    {activeTab === "isometric" && <section className="space-y-5 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
      <div><h3 className="text-lg font-bold text-slate-800">Isometric Strength — Nm·kg⁻¹</h3><p className="mt-1 text-sm text-slate-500">Values are shown in the workbook’s supplied order with 2025–2027 comparison. No body-weight column was present in the workbook for a second normalization pass.</p></div>
      <ComparisonTable normLabel="Normative" rows={[["Hip Flexor L", "lhFlexors", 250], ["Hip Flexor R", "rhFlexors", 250], ["Hip Extensor L", "lhExtensors", 400], ["Hip Extensor R", "rhExtensors", 400], ["Hip Adductor L", "lhAdductors", 300], ["Hip Adductor R", "rhAdductors", 300], ["Hip Abductor L", "lhAbductors", 300], ["Hip Abductor R", "rhAbductors", 300], ["Ankle Plantarflexor L", "laPlantarflexors", 900], ["Ankle Plantarflexor R", "raPlantarflexors", 900], ["Add/Abd Ratio L", "lhAddAbdRatio", 1], ["Add/Abd Ratio R", "rhAddAbdRatio", 1]].map(([label, key, normative]) => ({ label: label as string, unit: key?.toString().includes("Ratio") ? "" : " Nm·kg⁻¹", values: strength(key as any), normative: normative as number, direction: "gte" }))} />
    </section>}

    {activeTab === "fms" && <section className="space-y-5 rounded-xl border border-slate-100 bg-white p-6 shadow-sm"><div><h3 className="text-lg font-bold text-slate-800">Functional Movement Screen</h3><p className="mt-1 text-sm text-slate-500">Each movement is scored out of 3. Total score is out of 21; normative value is &gt;16.</p></div><ComparisonTable normLabel="Scale" rows={fmsRows.map(([label, key]) => ({ label, values: fms(key as any), normative: key === "totalScore" ? 16 : 3, direction: "gte" }))} /></section>}

    {activeTab === "trunk" && <section className="space-y-5 rounded-xl border border-slate-100 bg-white p-6 shadow-sm"><div><h3 className="text-lg font-bold text-slate-800">Trunk Muscle Endurance</h3><p className="mt-1 text-sm text-slate-500">2027 scores are updated from the new workbook and compared with previous results.</p></div><ComparisonTable normLabel="Normative" rows={[["Flexors", "flexors", 224], ["Extensors", "extensors", 163], ["Left Lateral", "leftLateral", 103], ["Right Lateral", "rightLateral", 104]].map(([label, key, normative]) => ({ label: label as string, unit: " s", values: trunk(key as any), normative: normative as number, direction: "gte" }))} /></section>}

    {activeTab === "cmj" && <section className="space-y-5 rounded-xl border border-yellow-200 bg-gradient-to-br from-yellow-50 via-white to-orange-50 p-6 shadow-sm"><div><h3 className="text-lg font-bold text-slate-800">Counter Movement Jump — 2027</h3><p className="mt-1 text-sm text-slate-500">CMJ is intentionally shown for 2027 only, as requested.</p></div><ComparisonTable rows={[["Jump Height", "jumpHeight", " cm"], ["Reactive Strength Index", "reactiveStrengthIndex", " m/s"]].map(([label, key, unit]) => ({ label, unit, values: cmj(key as any) }))} /></section>}

    {activeTab === "ybalance" && <YBalanceTest athleteName={athlete.name} yBalanceData={athlete.data.yBalance} />}
    {activeTab === "isokinetic" && <div className="space-y-6"><div className="grid grid-cols-1 gap-6 lg:grid-cols-2"><IsokineticsChart athlete={athlete} year="2025" /><IsokineticsChart athlete={athlete} year="2026" /></div><IKTMetricsSummary athlete={athlete} /></div>}
  </div>;
}
