import { isSupportedCountryCode } from "@/lib/country-metadata";
import { defaultProfile, type PlannerDestination, type PlannerProfile } from "@/lib/mock-data";

export type ParsedIntent = {
  rawQuery: string;
  tripLengthDays: number | null;
  visaPreference: "visa_free" | "easy_visa" | "any" | "unknown";
  safetyPreference: "high" | "any" | "unknown";
  regionPreference: string | null;
};

export type PlannerResultSource = "llm" | "unavailable";

export type PlannerResult = {
  intent: ParsedIntent;
  destinations: PlannerDestination[];
  reasoning: string[];
  profile: PlannerProfile;
  source: PlannerResultSource;
  warning?: string;
};

export type LlmPlannerPayload = {
  recommendedCountryCodes?: string[];
  tripLengthDays?: number | null;
  visaPreference?: ParsedIntent["visaPreference"];
  safetyPreference?: ParsedIntent["safetyPreference"];
  regionPreference?: string | null;
  reasoning?: string[];
  destinationNotes?: Array<{
    code: string;
    summary?: string;
    regionLabel?: string | null;
    safety?: PlannerDestination["safety"];
  }>;
};

function createDefaultIntent(rawQuery: string): ParsedIntent {
  return {
    rawQuery,
    tripLengthDays: null,
    visaPreference: "unknown",
    safetyPreference: "unknown",
    regionPreference: null,
  };
}

function normalizeVisaPreference(value?: string | null): ParsedIntent["visaPreference"] {
  return value === "visa_free" || value === "easy_visa" || value === "any" ? value : "unknown";
}

function normalizeSafetyPreference(value?: string | null): ParsedIntent["safetyPreference"] {
  return value === "high" || value === "any" ? value : "unknown";
}

function normalizeDestinationSafety(value?: string | null): PlannerDestination["safety"] {
  return value === "high" || value === "medium" ? value : "unknown";
}

export function createEmptyPlannerResult(
  rawQuery: string,
  profile: PlannerProfile = defaultProfile,
  warning?: string,
): PlannerResult {
  return {
    intent: createDefaultIntent(rawQuery),
    destinations: [],
    reasoning: [],
    profile,
    source: "unavailable",
    warning,
  };
}

export function buildPlannerResultFromLlm(
  rawQuery: string,
  profile: PlannerProfile,
  payload: LlmPlannerPayload,
): PlannerResult {
  const notesByCode = new Map(
    (payload.destinationNotes ?? [])
      .filter((item) => Boolean(item.code))
      .map((item) => [item.code.toUpperCase(), item] as const),
  );

  const destinations = [...new Set((payload.recommendedCountryCodes ?? []).map((code) => code.toUpperCase()))]
    .filter((code) => isSupportedCountryCode(code))
    .slice(0, 8)
    .map(
      (code): PlannerDestination => ({
        code,
        summary: notesByCode.get(code)?.summary,
        regionLabel: notesByCode.get(code)?.regionLabel ?? payload.regionPreference ?? null,
        safety: normalizeDestinationSafety(notesByCode.get(code)?.safety),
      }),
    );

  return {
    intent: {
      rawQuery,
      tripLengthDays: typeof payload.tripLengthDays === "number" ? payload.tripLengthDays : null,
      visaPreference: normalizeVisaPreference(payload.visaPreference),
      safetyPreference: normalizeSafetyPreference(payload.safetyPreference),
      regionPreference: payload.regionPreference ?? null,
    },
    destinations,
    reasoning: (payload.reasoning ?? []).filter((item): item is string => Boolean(item?.trim())).slice(0, 6),
    profile,
    source: "llm",
  };
}
