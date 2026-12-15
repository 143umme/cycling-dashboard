// ============================================================
// CYCLING TEAM PRESEASON DASHBOARD — Real Athlete Data
// Loaded from Excel file
// ============================================================

import realAthleteDataJson from './realAthleteData.json';

export type Gender = "Male" | "Female";
export type Category = "Sprint" | "Endurance";
export type YearKey = "2025" | "2026" | "2027";
export type GroupType = "SD" | "LD";

// Joint ROM & Flexibility
export interface JointROMData {
  hipTotalRomL: number | null;
  hipTotalRomR: number | null;
  forwardReachingTest: number | null;
  hamstrings90_90L?: number | null;
  hamstrings90_90R?: number | null;
  hipExtensionL?: number | null;
  hipExtensionR?: number | null;
  hipAbductionL?: number | null;
  hipAbductionR?: number | null;
  kneeFlexionL?: number | null;
  kneeFlexionR?: number | null;
}

// Isometric Strength (12 measurements)
export interface IsometricStrengthData {
  lhFlexors: number | null;
  rhFlexors: number | null;
  lhExtensors: number | null;
  rhExtensors: number | null;
  lhAdductors: number | null;
  rhAdductors: number | null;
  lhAbductors: number | null;
  rhAbductors: number | null;
  laPlantarflexors: number | null;
  raPlantarflexors: number | null;
  lhAddAbdRatio: number | null;
  rhAddAbdRatio: number | null;
}

// Functional Movement Screen
export interface FunctionalMovementData {
  totalScore: number | null;
  deepSquat?: number | null;
  singleLegSquat?: number | null;
  pelvicTilting?: number | null;
  scapularControl?: number | null;
  lumbopelvicControl?: number | null;
  trunkStability?: number | null;
  rotatoryStability?: number | null;
}

// Trunk Muscle Endurance
export interface TrunkEnduranceData {
  flexors: number | null;
  extensors: number | null;
  leftLateral: number | null;
  rightLateral: number | null;
}

// Y-Balance Test
export interface YBalanceTestData {
  anterior?: number | null;
  medial?: number | null;
  lateral?: number | null;
  leftComposite?: number | null;
  rightAnterior?: number | null;
  rightMedial?: number | null;
  rightLateral?: number | null;
  rightComposite?: number | null;
  anteriorDisbalance?: number | null;
  medialDisbalance?: number | null;
  lateralDisbalance?: number | null;
  compositeDisbalance?: number | null;
}

export interface YBalanceData {
  [key: string]: any;
}

// Isokinetic Knee Test
export interface IsokineticsSpeedData {
  lExtensors: number;
  rExtensors: number;
  lFlexors: number;
  rFlexors: number;
  lHQRatio?: number;
  rHQRatio?: number;
  lExtensor?: number;
  rExtensor?: number;
  lFlexor?: number;
  rFlexor?: number;
  extensorAsymmetry?: number;
  flexorAsymmetry?: number;
}

export interface IsokineticsYearData {
  speed60: IsokineticsSpeedData;
  speed180: IsokineticsSpeedData;
  speed240: IsokineticsSpeedData;
  summary60?: {
    nvL_Extensors: number;
    nvR_Extensors: number;
    nvL_Flexor: number;
    nvR_Flexor: number;
    extensorAssymetry: number;
    flexorAssymetry: number;
  };
}

export interface IsokineticsData {
  '2025': IsokineticsYearData;
  '2026': IsokineticsYearData;
  '2027': IsokineticsYearData;
}

// Counter Movement Jump — optional until the CMJ dataset is imported
export interface CounterMovementJumpData {
  jumpHeight?: number | null;
  peakPower?: number | null;
  relativePeakPower?: number | null;
  flightTime?: number | null;
  contactTime?: number | null;
  reactiveStrengthIndex?: number | null;
}

// Complete year data
export interface AthleteYear {
  jointROM: JointROMData;
  isometricStrength: IsometricStrengthData;
  functionalMovement: FunctionalMovementData;
  trunkEndurance: TrunkEnduranceData;
  counterMovementJump?: CounterMovementJumpData;
}

// Athlete profile
export interface Athlete {
  id: number;
  name: string;
  gender: Gender;
  category: Category;
  group: GroupType;
  data: {
    "2025": AthleteYear;
    "2026": AthleteYear;
    "2027": AthleteYear;
    yBalance?: YBalanceData;
  };
  isokinetic?: IsokineticsData;
}

// Load real data from JSON
export const athletes: Athlete[] = (realAthleteDataJson as any[]).map((a) => ({
  id: a.id,
  name: a.name,
  gender: a.gender as Gender,
  category: a.category as Category,
  group: a.group as GroupType,
  data: {
      "2025": a.data["2025"],
  "2026": a.data["2026"],
  "2027": a.data["2027"],
    yBalance: a.yBalance as any,
  },
  isokinetic: a.isokinetic as IsokineticsData | undefined,
}));

export const TEAM_SIZE = athletes.length;

// Get group label
export function getGroupLabel(group: GroupType): string {
  return group === "SD" ? "Short Distance (Sprint)" : "Long Distance (Endurance)";
}

// Get group color
export function getGroupColor(group: GroupType): string {
  return group === "SD" ? "#f97316" : "#16a34a";
}

// Compute team averages
export function getTeamAverages(year: YearKey, filtered?: Athlete[]): AthleteYear {
  const pool = filtered ?? athletes;
  const n = pool.length;
  if (n === 0) return pool[0]?.data[year] ?? athletes[0].data[year];

  function avg(fn: (a: AthleteYear) => number): number {
    const values = pool.map(a => fn(a.data[year])).filter(Number.isFinite);
    return values.length ? parseFloat((values.reduce((s, value) => s + value, 0) / values.length).toFixed(1)) : 0;
  }

  return {
    jointROM: {
      hipTotalRomL: avg(a => a.jointROM.hipTotalRomL ?? 0),
      hipTotalRomR: avg(a => a.jointROM.hipTotalRomR ?? 0),
      forwardReachingTest: avg(a => a.jointROM.forwardReachingTest ?? 0),
    },
    isometricStrength: {
      lhFlexors: avg(a => a.isometricStrength.lhFlexors ?? 0),
      rhFlexors: avg(a => a.isometricStrength.rhFlexors ?? 0),
      lhExtensors: avg(a => a.isometricStrength.lhExtensors ?? 0),
      rhExtensors: avg(a => a.isometricStrength.rhExtensors ?? 0),
      lhAdductors: avg(a => a.isometricStrength.lhAdductors ?? 0),
      rhAdductors: avg(a => a.isometricStrength.rhAdductors ?? 0),
      lhAbductors: avg(a => a.isometricStrength.lhAbductors ?? 0),
      rhAbductors: avg(a => a.isometricStrength.rhAbductors ?? 0),
      laPlantarflexors: avg(a => a.isometricStrength.laPlantarflexors ?? 0),
      raPlantarflexors: avg(a => a.isometricStrength.raPlantarflexors ?? 0),
      lhAddAbdRatio: avg(a => a.isometricStrength.lhAddAbdRatio ?? 0),
      rhAddAbdRatio: avg(a => a.isometricStrength.rhAddAbdRatio ?? 0),
    },
    functionalMovement: {
      totalScore: Math.round(avg(a => a.functionalMovement.totalScore ?? 0)),
    },
    trunkEndurance: {
      flexors: avg(a => a.trunkEndurance.flexors ?? 0),
      extensors: avg(a => a.trunkEndurance.extensors ?? 0),
      leftLateral: avg(a => a.trunkEndurance.leftLateral ?? 0),
      rightLateral: avg(a => a.trunkEndurance.rightLateral ?? 0),
    },
  };
}

// Get group statistics
export function getGroupStats(group: GroupType, gender: Gender, year: YearKey) {
  const filtered = athletes.filter(a => a.group === group && a.gender === gender);
  return {
    count: filtered.length,
    average: getTeamAverages(year, filtered),
  };
}

// Get all groups
export function getAllGroups() {
  return [
    { group: "SD" as GroupType, gender: "Male" as Gender, label: "Short Distance - Male" },
    { group: "SD" as GroupType, gender: "Female" as Gender, label: "Short Distance - Female" },
    { group: "LD" as GroupType, gender: "Male" as Gender, label: "Long Distance - Male" },
    { group: "LD" as GroupType, gender: "Female" as Gender, label: "Long Distance - Female" },
  ];
}
