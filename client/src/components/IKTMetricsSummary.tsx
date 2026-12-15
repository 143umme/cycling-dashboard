import type { Athlete } from "@/lib/athleteData";
import { iktDataMap } from "@/lib/iktDataLoader";

interface IKTMetricsSummaryProps {
  athlete: Athlete;
}

type MetricsYear = "2025" | "2026" | "2027";

type Metrics = {
  nvL_Ext: number | undefined;
  nvR_Ext: number | undefined;
  nvL_Flx: number | undefined;
  nvR_Flx: number | undefined;
  asymExt: number | undefined;
  asymFlx: number | undefined;
  hqL: number | undefined;
  hqR: number | undefined;
};

export default function IKTMetricsSummary({ athlete }: IKTMetricsSummaryProps) {
  const iktData = iktDataMap.get(athlete.name);
  const currentIkt = athlete.isokinetic;

  if (!iktData && !currentIkt?.["2027"]?.summary60) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100">
        <p className="text-center text-slate-600">IKT data not available for this athlete</p>
      </div>
    );
  }

  const isMale = athlete.gender === "Male";
  const extensorThreshold = isMale ? 2.9 : 2.1;
  const flexorThreshold = isMale ? 1.6 : 1.2;

  const getColor = (value: number | undefined, threshold: number, isRatio = false): string => {
    if (value === undefined || Number.isNaN(value)) return "bg-gray-100";
    if (isRatio) return value > 50 ? "bg-green-200" : "bg-red-200";
    if (threshold === 10) return value < 10 ? "bg-green-200" : "bg-red-200";
    return value >= threshold ? "bg-green-200" : "bg-red-200";
  };

  const metricsFor = (year: MetricsYear): Metrics => {
    if (year === "2027") {
      const summary = currentIkt?.["2027"]?.summary60;
      const speed = currentIkt?.["2027"]?.speed60;
      return {
        nvL_Ext: summary?.nvL_Extensors,
        nvR_Ext: summary?.nvR_Extensors,
        nvL_Flx: summary?.nvL_Flexor,
        nvR_Flx: summary?.nvR_Flexor,
        asymExt: summary?.extensorAssymetry,
        asymFlx: summary?.flexorAssymetry,
        hqL: speed?.lHQRatio,
        hqR: speed?.rHQRatio,
      };
    }

    if (!iktData) {
      return { nvL_Ext: undefined, nvR_Ext: undefined, nvL_Flx: undefined, nvR_Flx: undefined, asymExt: undefined, asymFlx: undefined, hqL: undefined, hqR: undefined };
    }

    const suffix = year === "2026" ? "26" : "25";
    return {
      nvL_Ext: iktData[`nvL_Extensors_${suffix}` as "nvL_Extensors_25" | "nvL_Extensors_26"],
      nvR_Ext: iktData[`nvR_Extensors_${suffix}` as "nvR_Extensors_25" | "nvR_Extensors_26"],
      nvL_Flx: iktData[`nvL_Flexor_${suffix}` as "nvL_Flexor_25" | "nvL_Flexor_26"],
      nvR_Flx: iktData[`nvR_Flexor_${suffix}` as "nvR_Flexor_25" | "nvR_Flexor_26"],
      asymExt: iktData[`extensor60Assy_${suffix}` as "extensor60Assy_25" | "extensor60Assy_26"],
      asymFlx: iktData[`flexor60Assy_${suffix}` as "flexor60Assy_25" | "flexor60Assy_26"],
      hqL: iktData[`hqL60_${suffix}` as "hqL60_25" | "hqL60_26"],
      hqR: iktData[`hqR60_${suffix}` as "hqR60_25" | "hqR60_26"],
    };
  };

  const renderMetricsRow = (year: MetricsYear) => {
    const { nvL_Ext, nvR_Ext, nvL_Flx, nvR_Flx, asymExt, asymFlx, hqL, hqR } = metricsFor(year);
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-100" key={year}>
        <h3 className="text-lg font-bold text-slate-800 mb-6 text-center">{year} Isokinetic Metrics (60°/s)</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="border-2 border-slate-300 rounded-lg p-4 bg-slate-50">
            <h4 className="text-center font-bold text-slate-700 mb-4 text-sm">Peak Torque (Normalized, N·m/kg)</h4>
            <div className="mb-4">
              <p className="text-center text-xs font-semibold text-slate-600 mb-2">Extensor</p>
              <div className="flex justify-between gap-2">
                {[['L', nvL_Ext], ['R', nvR_Ext]].map(([side, value]) => (
                  <div className="flex-1" key={side as string}>
                    <p className="text-xs text-slate-500 text-center mb-1">{side}</p>
                    <div className={`${getColor(value as number | undefined, extensorThreshold)} rounded-lg p-3 text-center font-bold text-sm border border-slate-300`}>
                      {(value as number | undefined)?.toFixed(2) || "N/A"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-center text-xs font-semibold text-slate-600 mb-2">Flexor</p>
              <div className="flex justify-between gap-2">
                {[['L', nvL_Flx], ['R', nvR_Flx]].map(([side, value]) => (
                  <div className="flex-1" key={side as string}>
                    <p className="text-xs text-slate-500 text-center mb-1">{side}</p>
                    <div className={`${getColor(value as number | undefined, flexorThreshold)} rounded-lg p-3 text-center font-bold text-sm border border-slate-300`}>
                      {(value as number | undefined)?.toFixed(2) || "N/A"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-2 border-slate-300 rounded-lg p-4 bg-slate-50">
            <h4 className="text-center font-bold text-slate-700 mb-4 text-sm">Leg Asymmetry (%)</h4>
            <div className="mb-4">
              <p className="text-center text-xs font-semibold text-slate-600 mb-3">Extensor</p>
              <div className={`${getColor(asymExt, 10)} rounded-lg p-4 text-center font-bold text-xl border border-slate-300`}>{asymExt?.toFixed(1) || "N/A"}%</div>
            </div>
            <div>
              <p className="text-center text-xs font-semibold text-slate-600 mb-3">Flexor</p>
              <div className={`${getColor(asymFlx, 10)} rounded-lg p-4 text-center font-bold text-xl border border-slate-300`}>{asymFlx?.toFixed(1) || "N/A"}%</div>
            </div>
          </div>

          <div className="border-2 border-slate-300 rounded-lg p-4 bg-slate-50">
            <h4 className="text-center font-bold text-slate-700 mb-4 text-sm">H/Q Ratio (%)</h4>
            <div className="mb-4">
              <p className="text-center text-xs font-semibold text-slate-600 mb-3">Left</p>
              <div className={`${getColor(hqL, 50, true)} rounded-lg p-4 text-center font-bold text-xl border border-slate-300`}>{hqL?.toFixed(1) || "N/A"}</div>
            </div>
            <div>
              <p className="text-center text-xs font-semibold text-slate-600 mb-3">Right</p>
              <div className={`${getColor(hqR, 50, true)} rounded-lg p-4 text-center font-bold text-xl border border-slate-300`}>{hqR?.toFixed(1) || "N/A"}</div>
            </div>
          </div>
        </div>
        <div className="mt-4 p-3 bg-slate-100 rounded-lg text-xs text-slate-600">
          <p className="font-semibold mb-2">Color Legend:</p>
          <div className="flex gap-4">
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-green-200 border border-slate-300 rounded" /><span>Good (Above Threshold)</span></div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-red-200 border border-slate-300 rounded" /><span>Below Threshold</span></div>
          </div>
        </div>
      </div>
    );
  };

  return <div className="space-y-6">{(["2026", "2025", "2027"] as MetricsYear[]).map(renderMetricsRow)}</div>;
}
