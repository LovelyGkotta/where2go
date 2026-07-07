import { getSupportedCountryCodes } from "@/lib/country-metadata";
import type { PlannerProfile } from "@/lib/mock-data";

export type LlmConfig = {
  apiUrl: string;
  apiKey: string;
  model: string;
};

export function resolveChatCompletionsUrl(apiUrl: string): string {
  const normalizedUrl = apiUrl.trim().replace(/\/+$/, "");
  return normalizedUrl.endsWith("/chat/completions") ? normalizedUrl : `${normalizedUrl}/chat/completions`;
}

export function getLlmConfig(): LlmConfig | null {
  const apiUrl = process.env.LLM_API_URL;
  const apiKey = process.env.LLM_API_KEY;
  const model = process.env.LLM_MODEL;

  if (!apiUrl || !apiKey || !model) {
    return null;
  }

  return {
    apiUrl,
    apiKey,
    model,
  };
}

export function buildPlannerMessages(query: string, profile: PlannerProfile, locale: "zh" | "en") {
  return [
    {
      role: "system",
      content:
        "You are a travel-planning assistant. " +
        "There is no hand-authored destination shortlist, keyword table, or rule-based ranking layer. " +
        "You must rely on your own travel knowledge and your retrieval capability if your backend supports it. " +
        "Infer the most relevant countries from the user's request and traveler profile. " +
        "Each request must be handled independently from the current input only. Do not carry over countries from earlier requests. " +
        "If the query references a concrete landmark, ecosystem, city, or cultural site, identify its actual country first. " +
        "Return ISO 3166-1 alpha-2 country codes only, and only use codes from supportedCountryCodes. " +
        "If you are uncertain, return fewer countries rather than speculative ones. " +
        "Return strict JSON only with this shape: " +
        '{"recommendedCountryCodes":["NO","IS"],"tripLengthDays":5,"visaPreference":"any","safetyPreference":"unknown","regionPreference":"Northern Europe","reasoning":["short reason"],"destinationNotes":[{"code":"NO","summary":"short note","regionLabel":"Northern Europe","safety":"high"}]}. ' +
        "Do not include markdown fences or extra explanation.",
    },
    {
      role: "user",
      content: JSON.stringify({
        locale,
        userQuery: query,
        travelerProfile: profile,
        supportedCountryCodes: getSupportedCountryCodes(),
      }),
    },
  ];
}
