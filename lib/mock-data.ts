export type PassportKey = "china" | "singapore" | "united_states" | "united_kingdom" | "australia";
export type VisaKey = "japan" | "schengen" | "united_states" | "united_kingdom" | "canada";
export type ResidenceKey = "shanghai" | "beijing" | "singapore" | "london";

export type PlannerDestination = {
  code: string;
  summary?: string;
  regionLabel?: string | null;
  safety: "high" | "medium" | "unknown";
};

export type PlannerProfile = {
  residenceKey: ResidenceKey;
  passportKeys: PassportKey[];
  visaKeys: VisaKey[];
  departureStyle: string;
  preferenceNote: string;
};

export const defaultProfile: PlannerProfile = {
  residenceKey: "shanghai",
  passportKeys: ["china"],
  visaKeys: ["japan", "schengen"],
  departureStyle: "周末和长假混合",
  preferenceNote: "偏好安全感高、公共交通便利、适合独自出行的目的地。",
};
