import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, LineChart, Line, ComposedChart, ScatterChart, Scatter, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, RadialBarChart, RadialBar } from "recharts";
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

const testTabs = [
  { id: "jointrom", label: "Joint ROM & Flexibility", color: "#3b82f6", icon: "🦵" },
  { id: "isometric", label: "Isometric Strength", color: "#f97316", icon: "💪" },
  { id: "fms", label: "Functional Movement", color: "#22c55e", icon: "🏃" },
  { id: "trunk", label: "Trunk Endurance", color: "#14b8a6", icon: "🧘" },
  { id: "cmj", label: "Counter Movement Jump", color: "#eab308", icon: "⬆" },
  { id: "ybalance", label: "Y-Balance Test", color: "#8b5cf6", icon: "⚖️" },
  { id: "isokinetic", label: "Isokinetic Knee Test", color: "#ec4899", icon: "🦵" },
];

// Normative values for each test
const NORMATIVE_VALUES = {
  hipROM: 90,
  hipExtension: 0,
  hipAbduction: 0,
  hamstrings90_90: 16,
  kneeFlexion: 60,
  forwardReach: 29,
  hipFlexors: 250,
  hipExtensors: 400,
  hipAdductors: 300,
  hipAbductors: 300,
  addAbdRatio: 1,
  ankleStrength: 900,
  trunkFlexors: 224,
  trunkExtensors: 163,
  trunkLeftLateral: 103,
  trunkRightLateral: 104,
};

export default function TestTabs({ athlete, yearView, teamAvg2025, teamAvg2026 }: TestTabsProps) {
  const [activeTab, setActiveTab] = useState("jointrom");
  const d25 = athlete.data["2025"];
  const d26 = athlete.data["2026"];
  const d27 = athlete.data["2027"];

  // Hip ROM Data - Bar Chart (L Hip ROM & R Hip ROM together)
  const hipROMData = [
    { name: "L Hip Rotation", 2025: d25.jointROM.hipTotalRomL, 2026: d26.jointROM.hipTotalRomL, 2027: d27.jointROM.hipTotalRomL, normative: NORMATIVE_VALUES.hipROM, direction: "min" as const },
    { name: "R Hip Rotation", 2025: d25.jointROM.hipTotalRomR, 2026: d26.jointROM.hipTotalRomR, 2027: d27.jointROM.hipTotalRomR, normative: NORMATIVE_VALUES.hipROM, direction: "min" as const },
    { name: "L Hip Extension", 2025: null, 2026: null, 2027: d27.jointROM.hipExtensionL ?? null, normative: NORMATIVE_VALUES.hipExtension, direction: "strictMin" as const },
    { name: "R Hip Extension", 2025: null, 2026: null, 2027: d27.jointROM.hipExtensionR ?? null, normative: NORMATIVE_VALUES.hipExtension, direction: "strictMin" as const },
    { name: "L Hip Abduction", 2025: null, 2026: null, 2027: d27.jointROM.hipAbductionL ?? null, normative: NORMATIVE_VALUES.hipAbduction, direction: "strictMin" as const },
    { name: "R Hip Abduction", 2025: null, 2026: null, 2027: d27.jointROM.hipAbductionR ?? null, normative: NORMATIVE_VALUES.hipAbduction, direction: "strictMin" as const },
  ];

  const kneeAndHamstringData = [
    { name: "L Hamstrings 90–90", 2027: d27.jointROM.hamstrings90_90L ?? null, normative: NORMATIVE_VALUES.hamstrings90_90, direction: "max" as const },
    { name: "R Hamstrings 90–90", 2027: d27.jointROM.hamstrings90_90R ?? null, normative: NORMATIVE_VALUES.hamstrings90_90, direction: "max" as const },
    { name: "L Knee Flexion", 2027: d27.jointROM.kneeFlexionL ?? null, normative: NORMATIVE_VALUES.kneeFlexion, direction: "strictMin" as const },
    { name: "R Knee Flexion", 2027: d27.jointROM.kneeFlexionR ?? null, normative: NORMATIVE_VALUES.kneeFlexion, direction: "strictMin" as const },
  ];

  // Forward Reaching Test Data (separate - different units)
  const forwardReachData = [
    { name: "Forward Reach", 2025: d25.jointROM.forwardReachingTest, 2026: d26.jointROM.forwardReachingTest, 2027: d27.jointROM.forwardReachingTest, normative: NORMATIVE_VALUES.forwardReach },
  ];

  // Isometric Strength - Main measurements (without ratios)
  const isometricData = [
    { name: "LH Flexors", 2025: d25.isometricStrength.lhFlexors, 2026: d26.isometricStrength.lhFlexors, 2027: d27.isometricStrength.lhFlexors, normative: NORMATIVE_VALUES.hipFlexors },
    { name: "RH Flexors", 2025: d25.isometricStrength.rhFlexors, 2026: d26.isometricStrength.rhFlexors, 2027: d27.isometricStrength.rhFlexors, normative: NORMATIVE_VALUES.hipFlexors },
    { name: "LH Extensors", 2025: d25.isometricStrength.lhExtensors, 2026: d26.isometricStrength.lhExtensors, 2027: d27.isometricStrength.lhExtensors, normative: NORMATIVE_VALUES.hipExtensors },
    { name: "RH Extensors", 2025: d25.isometricStrength.rhExtensors, 2026: d26.isometricStrength.rhExtensors, 2027: d27.isometricStrength.rhExtensors, normative: NORMATIVE_VALUES.hipExtensors },
    { name: "LH Adductors", 2025: d25.isometricStrength.lhAdductors, 2026: d26.isometricStrength.lhAdductors, 2027: d27.isometricStrength.lhAdductors, normative: NORMATIVE_VALUES.hipAdductors },
    { name: "RH Adductors", 2025: d25.isometricStrength.rhAdductors, 2026: d26.isometricStrength.rhAdductors, 2027: d27.isometricStrength.rhAdductors, normative: NORMATIVE_VALUES.hipAdductors },
    { name: "LH Abductors", 2025: d25.isometricStrength.lhAbductors, 2026: d26.isometricStrength.lhAbductors, 2027: d27.isometricStrength.lhAbductors, normative: NORMATIVE_VALUES.hipAbductors },
    { name: "RH Abductors", 2025: d25.isometricStrength.rhAbductors, 2026: d26.isometricStrength.rhAbductors, 2027: d27.isometricStrength.rhAbductors, normative: NORMATIVE_VALUES.hipAbductors },
  ];

  // Ankle Plantarflexors - Separate (different normative)
  const ankleData = [
    { name: "L Ankle Plantarflexors", 2025: d25.isometricStrength.laPlantarflexors, 2026: d26.isometricStrength.laPlantarflexors, 2027: d27.isometricStrength.laPlantarflexors, normative: NORMATIVE_VALUES.ankleStrength },
    { name: "R Ankle Plantarflexors", 2025: d25.isometricStrength.raPlantarflexors, 2026: d26.isometricStrength.raPlantarflexors, 2027: d27.isometricStrength.raPlantarflexors, normative: NORMATIVE_VALUES.ankleStrength },
  ];

  // Add/Abd Ratios - Separate section
  const ratioData = [
    { name: "LH Add/Abd Ratio", 2025: d25.isometricStrength.lhAddAbdRatio, 2026: d26.isometricStrength.lhAddAbdRatio, 2027: d27.isometricStrength.lhAddAbdRatio, normative: NORMATIVE_VALUES.addAbdRatio },
    { name: "RH Add/Abd Ratio", 2025: d25.isometricStrength.rhAddAbdRatio, 2026: d26.isometricStrength.rhAddAbdRatio, 2027: d27.isometricStrength.rhAddAbdRatio, normative: NORMATIVE_VALUES.addAbdRatio },
  ];

  // Trunk Endurance Data with Normative Values
  const trunkData = [
    { name: "Flexors", 2025: d25.trunkEndurance.flexors, 2026: d26.trunkEndurance.flexors, 2027: d27.trunkEndurance.flexors, normative: NORMATIVE_VALUES.trunkFlexors },
    { name: "Extensors", 2025: d25.trunkEndurance.extensors, 2026: d26.trunkEndurance.extensors, 2027: d27.trunkEndurance.extensors, normative: NORMATIVE_VALUES.trunkExtensors },
    { name: "Left Lateral", 2025: d25.trunkEndurance.leftLateral, 2026: d26.trunkEndurance.leftLateral, 2027: d27.trunkEndurance.leftLateral, normative: NORMATIVE_VALUES.trunkLeftLateral },
    { name: "Right Lateral", 2025: d25.trunkEndurance.rightLateral, 2026: d26.trunkEndurance.rightLateral, 2027: d27.trunkEndurance.rightLateral, normative: NORMATIVE_VALUES.trunkRightLateral },
  ];

  const cmj2025 = d25.counterMovementJump;
  const cmj2026 = d26.counterMovementJump;
  const cmj2027 = d27.counterMovementJump;
  const cmjMetrics = [
    { key: "jumpHeight", label: "Jump Height", unit: "cm", color: "#eab308" },
    { key: "reactiveStrengthIndex", label: "Reactive Strength Index", unit: "m/s", color: "#ec4899" },
  ] as const;
  const cmjValue = (yearData: typeof cmj2025, key: keyof NonNullable<typeof cmj2025>) => {
    const value = yearData?.[key];
    return typeof value === "number" && Number.isFinite(value) ? value : null;
  };
  const cmjChartData = cmjMetrics
    .map((metric) => ({
      name: metric.label,
      "2027": cmjValue(cmj2027, metric.key),
    }))
    .filter((metric) => metric["2027"] !== null);

  const fmsScore = d25.functionalMovement.totalScore ?? 0;
  const fmsScore26 = d26.functionalMovement.totalScore ?? 0;
  const fmsScore27 = d27.functionalMovement.totalScore ?? 0;
  const fmsRadarData = [
    { metric: "Deep Squat", score: d27.functionalMovement.deepSquat ?? 0 },
    { metric: "Single Leg Squat", score: d27.functionalMovement.singleLegSquat ?? 0 },
    { metric: "Pelvic Tilting", score: d27.functionalMovement.pelvicTilting ?? 0 },
    { metric: "Scapular Control", score: d27.functionalMovement.scapularControl ?? 0 },
    { metric: "Lumbopelvic Control", score: d27.functionalMovement.lumbopelvicControl ?? 0 },
    { metric: "Trunk Stability", score: d27.functionalMovement.trunkStability ?? 0 },
    { metric: "Rotatory Stability", score: d27.functionalMovement.rotatoryStability ?? 0 },
  ];
  const fmsStatus = (score: number) => {
    if (score < 14) return { text: "Poor", color: "#ef4444" };
    if (score < 18) return { text: "Moderate", color: "#eab308" };
    return { text: "Good", color: "#22c55e" };
  };

  // Helper function to calculate change
  const calculateChange = (val2025: number | null, val2026: number | null) => {
    if (val2025 == null || val2026 == null) return { change: "0.0", percent: "—" };
    const change = val2026 - val2025;
    const percent = ((change / val2025) * 100).toFixed(1);
    return { change: change.toFixed(1), percent };
  };

  // Metric Card Component
  const MetricCard = ({ label, value2025, value2026, value2027, unit, normative }: any) => {
    const comparisonValue = value2027 ?? value2026;
    const { change, percent } = calculateChange(value2026, comparisonValue);
    const isAboveNorm = comparisonValue >= normative;
    return (
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border border-slate-200">
        <p className="text-xs font-semibold text-slate-600 mb-2">{label}</p>
        <div className="flex justify-between items-center mb-2">
          <div>
            <p className="text-sm text-slate-500">2025: <span className="font-bold text-slate-800">{value2025 == null ? "—" : `${value2025.toFixed(1)}${unit}`}</span></p>
            <p className="text-sm text-slate-500">2026: <span className="font-bold text-slate-800">{value2026 == null ? "—" : `${value2026.toFixed(1)}${unit}`}</span></p>
            {value2027 !== undefined && <p className="text-sm text-slate-500">2027: <span className="font-bold text-slate-800">{value2027 == null ? "—" : `${value2027.toFixed(1)}${unit}`}</span></p>}
          </div>
          <div className={`text-right ${parseFloat(change) >= 0 ? "text-green-600" : "text-red-600"}`}>
            <p className="text-sm font-bold">{parseFloat(change) >= 0 ? "+" : ""}{change}{unit}</p>
            <p className="text-xs">{value2027 !== undefined ? "26→27 " : ""}{parseFloat(change) >= 0 ? "+" : ""}{percent}%</p>
          </div>
        </div>
        <p className={`text-xs font-semibold ${isAboveNorm ? "text-green-600" : "text-red-600"}`}>
          {isAboveNorm ? "✓ Above Norm" : "✗ Below Norm"} ({normative}{unit})
        </p>
      </div>
    );
  };

  const JointROMMetricCard = ({ label, value2025, value2026, value2027, unit, normative, direction = "min" }: any) => {
    const change = value2025 != null && value2027 != null ? value2027 - value2025 : null;
    const isWithinNorm = value2027 == null
      ? false
      : direction === "max" ? value2027 < normative : direction === "strictMin" ? value2027 > normative : value2027 >= normative;
    return (
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border border-slate-200">
        <p className="text-xs font-semibold text-slate-600 mb-2">{label}</p>
        <div className="space-y-1 text-sm">
          <p className="text-slate-500">2025: <span className="font-bold text-slate-800">{value2025 == null ? "—" : `${value2025.toFixed(1)}${unit}`}</span></p>
          <p className="text-slate-500">2026: <span className="font-bold text-slate-800">{value2026 == null ? "—" : `${value2026.toFixed(1)}${unit}`}</span></p>
          <p className="text-slate-500">2027: <span className="font-bold text-yellow-700">{value2027 == null ? "—" : `${value2027.toFixed(1)}${unit}`}</span></p>
        </div>
        {change != null && (
          <p className={`mt-2 text-xs font-bold ${change >= 0 ? "text-green-600" : "text-red-600"}`}>
            2027 vs 2025: {change >= 0 ? "+" : ""}{change.toFixed(1)}{unit}
          </p>
        )}
        <p className={`mt-2 text-xs font-semibold ${isWithinNorm ? "text-green-600" : "text-red-600"}`}>
          {value2027 == null ? "No 2027 result" : isWithinNorm ? "✓ Within Norm" : "✗ Outside Norm"} ({direction === "max" ? `<${normative}` : direction === "strictMin" ? `>${normative}` : `≥${normative}`}{unit})
        </p>
      </div>
    );
  };

  // Ratio Card Component - Simple display
  const RatioCard = ({ label, value2025, value2026, normative }: any) => {
    const { change, percent } = calculateChange(value2025, value2026);
    const isBalanced = value2026 != null && Math.abs(value2026 - normative) < 0.2;
    return (
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border border-slate-200">
        <p className="text-xs font-semibold text-slate-600 mb-2">{label}</p>
        <div className="flex justify-between items-center mb-2">
          <div>
            <p className="text-sm text-slate-500">2025: <span className="font-bold text-slate-800">{value2025 == null ? "—" : value2025.toFixed(2)}</span></p>
            <p className="text-sm text-slate-500">2026: <span className="font-bold text-slate-800">{value2026 == null ? "—" : value2026.toFixed(2)}</span></p>
          </div>
          <div className={`text-right ${parseFloat(change) >= 0 ? "text-green-600" : "text-red-600"}`}>
            <p className="text-sm font-bold">{parseFloat(change) >= 0 ? "+" : ""}{change}</p>
            <p className="text-xs">{parseFloat(change) >= 0 ? "+" : ""}{percent}%</p>
          </div>
        </div>
        <p className={`text-xs font-semibold ${isBalanced ? "text-green-600" : "text-orange-600"}`}>
          {isBalanced ? "✓ Balanced" : "⚠ Imbalanced"} (Norm: {normative})
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        {testTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-t-lg font-semibold text-sm whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? "text-white border-b-2"
                : "text-slate-600 hover:text-slate-800"
            }`}
            style={activeTab === tab.id ? { backgroundColor: tab.color, borderBottomColor: tab.color } : {}}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Joint ROM & Flexibility Tab */}
      {activeTab === "jointrom" && (
        <div className="space-y-6">
          {/* Hip rotation, extension and abduction chart */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Hip Rotation, Extension &amp; Abduction (Degrees)</h3>
            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={hipROMData} margin={{ top: 20, right: 30, left: 0, bottom: 70 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" angle={-25} textAnchor="end" height={95} tick={{ fontSize: 11 }} />
                <YAxis label={{ value: "°", angle: -90, position: "insideLeft" }} />
                <Tooltip contentStyle={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px" }} formatter={(value: any) => value == null ? "—" : value.toFixed(1)} />
                <Legend />
                <Bar dataKey="2025" fill="#6366f1" name="2025" radius={[8, 8, 0, 0]} />
                <Bar dataKey="2026" fill="#0ea5e9" name="2026" radius={[8, 8, 0, 0]} />
                <Bar dataKey="2027" fill="#eab308" name="2027" radius={[8, 8, 0, 0]} />
                <ReferenceLine y={NORMATIVE_VALUES.hipROM} stroke="#94a3b8" strokeDasharray="5 5" label={{ value: "Normative (90°)", position: "right", fill: "#64748b", fontSize: 11 }} />
                <ReferenceLine y={NORMATIVE_VALUES.hipExtension} stroke="#64748b" strokeDasharray="5 5" label={{ value: "Extension/Abduction >0°", position: "insideTopRight", fill: "#64748b", fontSize: 10 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Hip ROM Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {hipROMData.map((item, idx) => (
              <JointROMMetricCard key={idx} label={item.name} value2025={item["2025"]} value2026={item["2026"]} value2027={item["2027"]} unit="°" normative={item.normative} direction={item.direction} />
            ))}
          </div>

          {/* New 2027-only hamstring and knee-flexion charts */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-1">Hamstrings 90–90 &amp; Knee Flexion (2027)</h3>
            <p className="text-xs text-slate-500 mb-4">Separate scales make each 2027 measure easier to compare with its own normative threshold: hamstrings should be &lt;16°; knee flexion should be &gt;60°.</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-lg border border-red-100 bg-red-50/40 p-4">
                <h4 className="text-sm font-semibold text-red-800 mb-1">Hamstrings 90–90 — lower is better</h4>
                <p className="text-xs text-red-700 mb-2">Normative threshold: &lt;16°</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={kneeAndHamstringData.filter((item) => item.name.includes("Hamstrings"))} layout="vertical" margin={{ top: 10, right: 35, left: 10, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#fecaca" />
                    <XAxis type="number" domain={[0, "dataMax + 5"]} tick={{ fontSize: 10 }} label={{ value: "Degrees", position: "insideBottomRight", offset: -5 }} />
                    <YAxis type="category" dataKey="name" width={125} tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #fecaca", borderRadius: "8px" }} formatter={(value: any) => value == null ? "—" : `${value.toFixed(1)}°`} />
                    <Bar dataKey="2027" fill="#ef4444" name="2027" radius={[0, 8, 8, 0]} barSize={28} />
                    <ReferenceLine x={NORMATIVE_VALUES.hamstrings90_90} stroke="#991b1b" strokeDasharray="5 5" label={{ value: "16° norm", position: "top", fill: "#991b1b", fontSize: 10 }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-4">
                <h4 className="text-sm font-semibold text-emerald-800 mb-1">Knee Flexion — higher is better</h4>
                <p className="text-xs text-emerald-700 mb-2">Normative threshold: &gt;60°</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={kneeAndHamstringData.filter((item) => item.name.includes("Knee Flexion"))} layout="vertical" margin={{ top: 10, right: 35, left: 10, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#a7f3d0" />
                    <XAxis type="number" domain={[0, "dataMax + 10"]} tick={{ fontSize: 10 }} label={{ value: "Degrees", position: "insideBottomRight", offset: -5 }} />
                    <YAxis type="category" dataKey="name" width={125} tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #a7f3d0", borderRadius: "8px" }} formatter={(value: any) => value == null ? "—" : `${value.toFixed(1)}°`} />
                    <Bar dataKey="2027" fill="#10b981" name="2027" radius={[0, 8, 8, 0]} barSize={28} />
                    <ReferenceLine x={NORMATIVE_VALUES.kneeFlexion} stroke="#047857" strokeDasharray="5 5" label={{ value: "60° norm", position: "top", fill: "#047857", fontSize: 10 }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {kneeAndHamstringData.map((item, idx) => (
              <JointROMMetricCard key={idx} label={item.name} value2025={null} value2026={null} value2027={item["2027"]} unit="°" normative={item.normative} direction={item.direction} />
            ))}
          </div>

          {/* Forward Reach Chart */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Forward Reaching Test (cm)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={forwardReachData} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
                <YAxis label={{ value: "cm", angle: -90, position: "insideLeft" }} />
                <Tooltip contentStyle={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px" }} formatter={(value: any) => value == null ? "—" : value.toFixed(1)} />
                <Legend />
                <Bar dataKey="2025" fill="#f97316" name="2025" radius={[8, 8, 0, 0]} />
                <Bar dataKey="2026" fill="#ec4899" name="2026" radius={[8, 8, 0, 0]} />
                <Bar dataKey="2027" fill="#eab308" name="2027" radius={[8, 8, 0, 0]} />
                <ReferenceLine y={NORMATIVE_VALUES.forwardReach} stroke="#94a3b8" strokeDasharray="5 5" label={{ value: "Normative (29cm)", position: "right", fill: "#64748b", fontSize: 11 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Forward Reach Metric Card */}
          <div className="grid grid-cols-1 gap-4">
            {forwardReachData.map((item, idx) => (
              <JointROMMetricCard key={idx} label={item.name} value2025={item["2025"]} value2026={item["2026"]} value2027={item["2027"]} unit="cm" normative={item.normative} direction="min" />
            ))}
          </div>
        </div>
      )}

      {/* Isometric Strength Tab */}
      {activeTab === "isometric" && (
        <div className="space-y-6">
          {/* Main Strength Measurements */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Hip Strength Measurements (N)</h3>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={isometricData} margin={{ top: 20, right: 30, left: 0, bottom: 80 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 11 }} />
                <YAxis label={{ value: "N", angle: -90, position: "insideLeft" }} />
                <Tooltip contentStyle={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px" }} formatter={(value: any) => value.toFixed(1)} />
                <Legend />
                <Bar dataKey="2025" fill="#6366f1" name="2025" radius={[4, 4, 0, 0]} />
                <Bar dataKey="2026" fill="#0ea5e9" name="2026" radius={[4, 4, 0, 0]} />
                <Bar dataKey="2027" fill="#eab308" name="2027" radius={[4, 4, 0, 0]} />
                <ReferenceLine y={NORMATIVE_VALUES.hipFlexors} stroke="#6366f1" strokeDasharray="5 5" label={{ value: "Flexors >250N", position: "right", fill: "#6366f1", fontSize: 9 }} />
                <ReferenceLine y={NORMATIVE_VALUES.hipAdductors} stroke="#94a3b8" strokeDasharray="5 5" label={{ value: "Adductors/abductors >300N", position: "right", fill: "#64748b", fontSize: 9 }} />
                <ReferenceLine y={NORMATIVE_VALUES.hipExtensors} stroke="#f97316" strokeDasharray="5 5" label={{ value: "Extensors >400N", position: "right", fill: "#ea580c", fontSize: 9 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Metric Cards for Hip Strength */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {isometricData.map((item, idx) => (
              <MetricCard key={idx} label={item.name} value2025={item["2025"]} value2026={item["2026"]} value2027={item["2027"]} unit="N" normative={item.normative} />
            ))}
          </div>

          {/* Ankle Plantarflexors - Separate Chart */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Ankle Plantarflexors (N)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={ankleData} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} tick={{ fontSize: 11 }} />
                <YAxis label={{ value: "N", angle: -90, position: "insideLeft" }} />
                <Tooltip contentStyle={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px" }} formatter={(value: any) => value.toFixed(1)} />
                <Legend />
                <Bar dataKey="2025" fill="#10b981" name="2025" radius={[8, 8, 0, 0]} />
                <Bar dataKey="2026" fill="#f59e0b" name="2026" radius={[8, 8, 0, 0]} />
                <Bar dataKey="2027" fill="#eab308" name="2027" radius={[8, 8, 0, 0]} />
                <ReferenceLine y={NORMATIVE_VALUES.ankleStrength} stroke="#94a3b8" strokeDasharray="5 5" label={{ value: "Normative (>900N)", position: "right", fill: "#64748b", fontSize: 11 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Ankle Metric Cards */}
          <div className="grid grid-cols-2 gap-4">
            {ankleData.map((item, idx) => (
              <MetricCard key={idx} label={item.name} value2025={item["2025"]} value2026={item["2026"]} value2027={item["2027"]} unit="N" normative={item.normative} />
            ))}
          </div>

          {/* Add/Abd Ratios - Horizontal Dumbbell Scatter Chart */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Add/Abd Ratios - Left vs Right (2025–2027)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart margin={{ top: 20, right: 30, left: 80, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  type="number"
                  dataKey="ratio"
                  name="Ratio Value"
                  domain={[0.6, 1.4]}
                  label={{ value: "Ratio Value", position: "insideBottomRight", offset: -10 }}
                  tick={{ fontSize: 11 }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  name="Side"
                  width={70}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  cursor={{ strokeDasharray: "3 3" }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white p-2 rounded border border-slate-200 text-xs">
                          <p className="font-semibold">{data.name}</p>
                          <p className="text-slate-600">{data.year}: {data.ratio.toFixed(2)}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend />
                <ReferenceLine
                  x={1}
                  stroke="#ef4444"
                  strokeDasharray="5 5"
                  label={{ value: "Normative (1.0)", position: "top", fill: "#64748b", fontSize: 11 }}
                />
                {/* Left Hip 2025 */}
                <Scatter
                  name="LH 2025"
                  data={[{ name: "Left Hip", ratio: ratioData[0]["2025"], year: "2025" }]}
                  fill="#6366f1"
                  shape="circle"
                />
                {/* Left Hip 2026 */}
                <Scatter
                  name="LH 2026"
                  data={[{ name: "Left Hip", ratio: ratioData[0]["2026"], year: "2026" }]}
                  fill="#06b6d4"
                  shape="circle"
                />
                {/* Right Hip 2025 */}
                <Scatter
                  name="RH 2025"
                  data={[{ name: "Right Hip", ratio: ratioData[1]["2025"], year: "2025" }]}
                  fill="#f97316"
                  shape="circle"
                />
                {/* Right Hip 2026 */}
                <Scatter
                  name="RH 2026"
                  data={[{ name: "Right Hip", ratio: ratioData[1]["2026"], year: "2026" }]}
                  fill="#f59e0b"
                  shape="circle"
                />
                <Scatter
                  name="LH 2027"
                  data={[{ name: "Left Hip", ratio: ratioData[0]["2027"], year: "2027" }]}
                  fill="#eab308"
                  shape="circle"
                />
                <Scatter
                  name="RH 2027"
                  data={[{ name: "Right Hip", ratio: ratioData[1]["2027"], year: "2027" }]}
                  fill="#84cc16"
                  shape="circle"
                />
              </ScatterChart>
            </ResponsiveContainer>

            {/* Ratio Cards Below Chart */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {ratioData.map((item, idx) => {
                const { change, percent } = calculateChange(item["2025"], item["2026"]);
                const latestRatio = item["2027"] ?? item["2026"];
                const isBalanced = latestRatio != null && Math.abs(latestRatio - item.normative) < 0.2;
                return (
                  <div key={idx} className="bg-gradient-to-br from-slate-50 to-slate-100 p-4 rounded-lg border border-slate-200">
                    <p className="text-sm font-semibold text-slate-700 mb-2">{item.name}</p>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-600">2025:</span>
                        <span className="font-bold text-slate-800">{item["2025"] == null ? "—" : item["2025"].toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">2026:</span>
                        <span className="font-bold text-slate-800">{item["2026"] == null ? "—" : item["2026"].toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">2027:</span>
                        <span className="font-bold text-slate-800">{item["2027"] == null ? "—" : item["2027"].toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-slate-300">
                        <span className="text-slate-600">Change:</span>
                        <span className={`font-bold ${parseFloat(change) >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {parseFloat(change) >= 0 ? "+" : ""}{change} ({percent}%)
                        </span>
                      </div>
                      <p className={`text-xs font-semibold mt-2 ${isBalanced ? "text-green-600" : "text-orange-600"}`}>
                        {isBalanced ? "✓ Balanced" : "⚠ Imbalanced"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Functional Movement Tab */}
      {activeTab === "fms" && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-1">2027 Functional Movement Screen Profile</h3>
            <p className="text-xs text-slate-500 mb-4">Individual 2027 subscores across all seven FMS movement patterns; each score is out of 3.</p>
            <ResponsiveContainer width="100%" height={420}>
              <RadarChart data={fmsRadarData} cx="50%" cy="50%" outerRadius="72%">
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis angle={90} domain={[0, 3]} tickCount={4} />
                <Radar name="2027 score" dataKey="score" stroke="#16a34a" fill="#22c55e" fillOpacity={0.35} />
                <Tooltip formatter={(value: any) => [`${value}/3`, "Score"]} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Functional Movement Screen Total Score (out of 21)</h3>

            {/* FMS Gauge-like display using simple cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 2025 Score */}
              <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-300">
                <p className="text-sm font-semibold text-blue-700 mb-2">2025 Score</p>
                <div className="text-5xl font-bold text-blue-600 mb-2">{fmsScore}</div>
                <p className="text-sm text-blue-600">/21</p>
                <p className={`text-xs font-semibold mt-3 px-3 py-1 rounded-full ${fmsStatus(fmsScore).color === "#ef4444" ? "bg-red-100 text-red-700" : fmsStatus(fmsScore).color === "#eab308" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>
                  {fmsStatus(fmsScore).text}
                </p>
              </div>

              {/* 2026 Score */}
              <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg border-2 border-cyan-300">
                <p className="text-sm font-semibold text-cyan-700 mb-2">2026 Score</p>
                <div className="text-5xl font-bold text-cyan-600 mb-2">{fmsScore26}</div>
                <p className="text-sm text-cyan-600">/21</p>
                <p className={`text-xs font-semibold mt-3 px-3 py-1 rounded-full ${fmsStatus(fmsScore26).color === "#ef4444" ? "bg-red-100 text-red-700" : fmsStatus(fmsScore26).color === "#eab308" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>
                  {fmsStatus(fmsScore26).text}
                </p>
              </div>

              {/* 2027 Score */}
              <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border-2 border-green-300">
                <p className="text-sm font-semibold text-green-700 mb-2">2027 Score</p>
                <div className="text-5xl font-bold text-green-600 mb-2">{fmsScore27}</div>
                <p className="text-sm text-green-600">/21</p>
                <p className={`text-xs font-semibold mt-3 px-3 py-1 rounded-full ${fmsStatus(fmsScore27).color === "#ef4444" ? "bg-red-100 text-red-700" : fmsStatus(fmsScore27).color === "#eab308" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>
                  {fmsStatus(fmsScore27).text}
                </p>
              </div>
            </div>

            {/* Change indicator */}
            <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200 text-center">
              <p className="text-sm text-slate-600 mb-2">Year-over-Year Change (2026 → 2027)</p>
              <p className={`text-2xl font-bold ${fmsScore27 - fmsScore26 >= 0 ? "text-green-600" : "text-red-600"}`}>
                {fmsScore27 - fmsScore26 >= 0 ? "+" : ""}{fmsScore27 - fmsScore26}
              </p>
            </div>

            {/* Performance Zones */}
            <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm font-semibold text-slate-700 mb-3">Performance Zones</p>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded bg-red-500"></div>
                  <p className="text-sm text-slate-700">Poor: &lt; 14</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded bg-yellow-500"></div>
                  <p className="text-sm text-slate-700">Moderate: 14-17</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded bg-green-500"></div>
                  <p className="text-sm text-slate-700">Good: 18-21</p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">The radar shows all seven 2027 FMS subscores out of 3. Total-score cards compare 2025, 2026, and 2027; scores of 18–21 are classified as Good.</p>
          </div>
        </div>
      )}

      {/* Trunk Endurance Tab */}
      {activeTab === "trunk" && (
        <div className="space-y-6">
          {/* Horizontal Bar Chart */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Trunk Endurance Hold Times (seconds)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trunkData} layout="vertical" margin={{ top: 20, right: 30, left: 120, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" label={{ value: "sec", position: "insideBottomRight", offset: -10 }} />
                <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px" }} formatter={(value: any) => value.toFixed(1)} />
                <Legend />
                <Bar dataKey="2025" fill="#6366f1" name="2025" radius={[0, 8, 8, 0]} />
                <Bar dataKey="2026" fill="#0ea5e9" name="2026" radius={[0, 8, 8, 0]} />
                <Bar dataKey="2027" fill="#eab308" name="2027" radius={[0, 8, 8, 0]} />
                <ReferenceLine x={NORMATIVE_VALUES.trunkFlexors} stroke="#6366f1" strokeDasharray="5 5" label={{ value: "Flexors 224", position: "top", fill: "#6366f1", fontSize: 10 }} />
                <ReferenceLine x={NORMATIVE_VALUES.trunkExtensors} stroke="#10b981" strokeDasharray="5 5" label={{ value: "Extensors 163", position: "insideTop", fill: "#059669", fontSize: 10 }} />
                <ReferenceLine x={NORMATIVE_VALUES.trunkLeftLateral} stroke="#f59e0b" strokeDasharray="5 5" label={{ value: "L lateral 103", position: "insideBottom", fill: "#d97706", fontSize: 10 }} />
                <ReferenceLine x={NORMATIVE_VALUES.trunkRightLateral} stroke="#ec4899" strokeDasharray="5 5" label={{ value: "R lateral 104", position: "insideBottom", fill: "#db2777", fontSize: 10 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-2 gap-4">
            {trunkData.map((item, idx) => (
              <MetricCard key={idx} label={item.name} value2025={item["2025"]} value2026={item["2026"]} value2027={item["2027"]} unit="sec" normative={item.normative} />
            ))}
          </div>
          <p className="text-xs text-slate-500">Normative hold times: flexors 224 sec · extensors 163 sec · left lateral 103 sec · right lateral 104 sec. Cards show 2025–2027 values.</p>
        </div>
      )}

      {/* Y-Balance Test Tab */}
      {activeTab === "cmj" && (
        <div className="space-y-6">
          <div className="rounded-lg border border-yellow-200 bg-gradient-to-br from-yellow-50 via-white to-orange-50 p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-yellow-700">Explosive performance</p>
                <h3 className="mt-1 text-xl font-bold text-slate-800">Counter Movement Jump</h3>
                <p className="mt-1 max-w-2xl text-sm text-slate-500">
                  Display the new 2027 explosive-performance measurements without changing the established test graphs.
                </p>
              </div>
              <div className="rounded-xl bg-white/80 px-3 py-2 text-right text-xs text-slate-500 shadow-sm">
                <div className="font-semibold text-slate-700">2027 data</div>
                <div>New test module</div>
              </div>
            </div>
          </div>

          {cmjChartData.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { key: "jumpHeight" as const, title: "CMJ Jump Height", unit: "cm", color: "#eab308", maxMultiplier: 1.25 },
                  { key: "reactiveStrengthIndex" as const, title: "CMJ Reactive Strength Index", unit: "m/s", color: "#ec4899", maxMultiplier: 1.25 },
                ].map((metric) => {
                  const value = cmjValue(cmj2027, metric.key);
                  if (value === null) return null;
                  const maximum = Math.max(value * metric.maxMultiplier, 1);
                  return (
                    <div key={metric.key} className="rounded-lg border border-slate-100 bg-white p-6 shadow-sm">
                      <h3 className="mb-1 text-lg font-bold text-slate-800">{metric.title} (2027)</h3>
                      <p className="mb-2 text-xs text-slate-500">Separate scale for this metric: {value.toFixed(2)} {metric.unit}</p>
                      <ResponsiveContainer width="100%" height={280}>
                        <RadialBarChart innerRadius="55%" outerRadius="85%" startAngle={90} endAngle={-270} data={[{ name: metric.title, value }]}>
                          <PolarGrid gridType="circle" />
                          <PolarAngleAxis type="number" domain={[0, maximum]} tick={false} />
                          <RadialBar dataKey="value" fill={metric.color} background={{ fill: "#f1f5f9" }} cornerRadius={8} />
                          <Tooltip formatter={(entry: any) => [`${Number(entry).toFixed(2)} ${metric.unit}`, metric.title]} />
                          <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-slate-800 text-2xl font-bold">{value.toFixed(2)}</text>
                          <text x="50%" y="59%" textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 text-xs">{metric.unit}</text>
                        </RadialBarChart>
                      </ResponsiveContainer>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cmjMetrics.map((metric) => {
                  const value27 = cmjValue(cmj2027, metric.key);
                  if (value27 === null) return null;
                  return (
                    <div key={metric.key} className="rounded-lg border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: metric.color }} />
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-600">{metric.label}</p>
                      </div>
                      <div className="mt-3"><p className="text-[11px] text-slate-500">2027</p><p className="text-xl font-bold text-yellow-600">{value27.toFixed(1)} {metric.unit}</p></div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-dashed border-yellow-300 bg-yellow-50 p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-2xl text-yellow-700">⬆</div>
              <h3 className="mt-4 text-lg font-bold text-slate-800">CMJ data not imported yet</h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">
                The 2027 CMJ data is not available for this athlete in the imported workbook.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Y-Balance Test Tab */}
      {activeTab === "ybalance" && (
        <div className="space-y-6">
          <YBalanceTest athleteName={athlete.name} yBalanceData={athlete.data.yBalance} />
        </div>
      )}

      {/* Isokinetic Knee Test Tab */}
      {activeTab === "isokinetic" && (
        <div className="space-y-6">
          {/* Side by side charts for all three years */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <IsokineticsChart athlete={athlete} year="2025" />
            <IsokineticsChart athlete={athlete} year="2026" />
            <IsokineticsChart athlete={athlete} year="2027" />
          </div>

          {/* IKT Metrics Summary - historical normalized metrics */}
          <IKTMetricsSummary athlete={athlete} />
        </div>
      )}
    </div>
  );
}
