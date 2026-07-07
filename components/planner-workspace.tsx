"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/components/i18n-provider";
import { WorldMap } from "@/components/world-map";
import { dictionaries } from "@/lib/i18n";
import { getCountryDisplayName } from "@/lib/country-metadata";
import { loadPlannerProfile } from "@/lib/profile-storage";
import { createEmptyPlannerResult, type PlannerResult } from "@/lib/planner";
import { defaultProfile } from "@/lib/mock-data";

export function PlannerWorkspace() {
  const { locale, dictionary } = useI18n();
  const starterQueries: readonly string[] = dictionary.data.starterQueries;
  const zhStarterQueries: readonly string[] = dictionaries.zh.data.starterQueries;
  const enStarterQueries: readonly string[] = dictionaries.en.data.starterQueries;
  const [query, setQuery] = useState<string>(starterQueries[0]);
  const [activeCode, setActiveCode] = useState<string>();
  const [profile, setProfile] = useState(defaultProfile);
  const [result, setResult] = useState<PlannerResult>(() => createEmptyPlannerResult(starterQueries[0], defaultProfile));
  const [isPlanning, setIsPlanning] = useState(false);
  const [warning, setWarning] = useState<string>();

  useEffect(() => {
    const savedProfile = loadPlannerProfile();
    setProfile(savedProfile);
  }, []);

  useEffect(() => {
    setQuery((previousQuery) => {
      const zhIndex = zhStarterQueries.indexOf(previousQuery);
      if (zhIndex >= 0) {
        return dictionary.data.starterQueries[zhIndex];
      }

      const enIndex = enStarterQueries.indexOf(previousQuery);
      if (enIndex >= 0) {
        return dictionary.data.starterQueries[enIndex];
      }

      return previousQuery;
    });
  }, [dictionary.data.starterQueries, enStarterQueries, zhStarterQueries]);

  async function handlePlan() {
    setIsPlanning(true);
    setWarning(undefined);

    try {
      const response = await fetch("/api/planner", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          profile,
          locale,
        }),
      });

      const payload = (await response.json()) as PlannerResult & { warning?: string };

      if (!response.ok) {
        throw new Error("Planner API request failed");
      }

      setResult(payload);
      setWarning(payload.warning);
    } catch {
      const unavailableResult = createEmptyPlannerResult(
        query,
        profile,
        locale === "zh" ? "LLM 请求失败，当前无法规划。" : "LLM request failed, so planning is unavailable.",
      );
      setResult(unavailableResult);
      setWarning(unavailableResult.warning);
    } finally {
      setIsPlanning(false);
    }
  }

  const planningButtonLabel = isPlanning
    ? locale === "zh"
      ? "规划中..."
      : "Planning..."
    : locale === "zh"
      ? "开始规划"
      : "Run planner";
  const sourceLabel =
    result.source === "llm"
      ? locale === "zh"
        ? "结果来源：LLM API"
        : "Source: LLM API"
      : locale === "zh"
        ? "结果来源：模型不可用"
        : "Source: unavailable";

  return (
    <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)_340px]">
      <section className="panel rounded-[32px] p-6">
        <p className="text-xs uppercase tracking-[0.28em] text-[#8b949e]">{dictionary.planner.queryEyebrow}</p>
        <h2 className="mt-2 text-2xl font-semibold text-[#f0f6fc]">{dictionary.planner.queryTitle}</h2>
        <p className="mt-3 text-sm leading-6 text-[#8b949e]">{dictionary.planner.queryBody}</p>

        <label className="mt-6 block text-sm font-medium text-[#c9d1d9]">{dictionary.planner.queryLabel}</label>
        <textarea
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="mt-2 h-36 w-full rounded-[22px] border border-[#30363d] bg-[#0d1117] px-4 py-4 text-sm text-[#c9d1d9] outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#1f6feb]/20"
        />

        <div className="mt-4 flex flex-wrap gap-2">
          {starterQueries.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setQuery(item)}
              className="rounded-full border border-[#30363d] bg-[#0d1117] px-4 py-2 text-left text-xs text-[#8b949e] transition hover:border-[#58a6ff]/50 hover:bg-[#161b22] hover:text-[#c9d1d9]"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={handlePlan}
            disabled={isPlanning}
            className="rounded-full bg-[#238636] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2ea043] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {planningButtonLabel}
          </button>
          <span className="text-xs text-[#8b949e]">{sourceLabel}</span>
        </div>

        {warning ? (
          <div className="mt-4 rounded-[18px] border border-[#f0883e]/25 bg-[#f0883e]/10 px-4 py-3 text-sm text-[#f2cc60]">
            {warning}
          </div>
        ) : null}

        <div className="mt-6 rounded-[24px] border border-[#30363d] bg-[#0d1117] px-5 py-4 text-[#f0f6fc]">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b949e]">{dictionary.planner.parsedIntent}</p>
          <div className="mt-4 grid gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#8b949e]">{dictionary.planner.tripLength}</span>
              <strong>
                {typeof result.intent.tripLengthDays === "number"
                  ? `${result.intent.tripLengthDays} ${locale === "zh" ? "天" : "days"}`
                  : "-"}
              </strong>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#8b949e]">{dictionary.planner.visaPreference}</span>
              <strong className="text-right">{dictionary.data.visaPreference[result.intent.visaPreference]}</strong>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#8b949e]">{dictionary.planner.safety}</span>
              <strong className="text-right">{dictionary.data.safetyLevels[result.intent.safetyPreference]}</strong>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#8b949e]">{dictionary.planner.region}</span>
              <strong className="text-right">{result.intent.regionPreference || dictionary.common.global}</strong>
            </div>
          </div>
        </div>
      </section>

      <WorldMap
        highlighted={result.destinations}
        activeCode={activeCode}
        locale={locale}
        mapEyebrow={dictionary.planner.mapEyebrow}
        mapTitle={dictionary.planner.mapTitle}
        mapSubtitle={dictionary.planner.mapSubtitle}
        selectedCountriesLabel={dictionary.common.selectedCountries}
        shortlistLabel={dictionary.planner.shortlist}
      />

      <section className="space-y-4">
        <div className="panel rounded-[32px] p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b949e]">{dictionary.planner.profileEyebrow}</p>
          <h2 className="mt-2 text-2xl font-semibold text-[#f0f6fc]">{dictionary.planner.profileTitle}</h2>
          <div className="mt-5 grid gap-3 rounded-[22px] border border-[#30363d] bg-[#0d1117] p-4 text-sm text-[#c9d1d9]">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#8b949e]">{dictionary.planner.residence}</span>
              <strong>{dictionary.data.locations[profile.residenceKey]}</strong>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#8b949e]">{dictionary.planner.passport}</span>
              <strong>{profile.passportKeys.map((item) => dictionary.data.passports[item]).join(", ")}</strong>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#8b949e]">{dictionary.planner.existingVisas}</span>
              <strong>{profile.visaKeys.map((item) => dictionary.data.visas[item]).join(", ")}</strong>
            </div>
          </div>
        </div>

        <div className="panel rounded-[32px] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#8b949e]">{dictionary.planner.recommendationsEyebrow}</p>
              <h2 className="mt-2 text-2xl font-semibold text-[#f0f6fc]">{dictionary.planner.recommendationsTitle}</h2>
            </div>
            <span className="rounded-full border border-[#1f6feb]/30 bg-[#1f6feb]/10 px-3 py-1 text-xs font-semibold text-[#58a6ff]">
              {result.destinations.length} {dictionary.common.matches}
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {result.destinations.map((destination) => (
              <button
                key={destination.code}
                type="button"
                onMouseEnter={() => setActiveCode(destination.code.toUpperCase())}
                onMouseLeave={() => setActiveCode(undefined)}
                onFocus={() => setActiveCode(destination.code.toUpperCase())}
                className="w-full rounded-[22px] border border-[#30363d] bg-[#0d1117] p-4 text-left transition hover:-translate-y-0.5 hover:border-[#58a6ff]/40 hover:bg-[#161b22]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#f0f6fc]">{getCountryDisplayName(destination.code, locale)}</h3>
                    <p className="mt-1 text-sm text-[#8b949e]">{destination.regionLabel || dictionary.common.global}</p>
                  </div>
                  <span className="rounded-full border border-[#238636]/30 bg-[#238636]/10 px-3 py-1 text-xs font-semibold text-[#3fb950]">
                    {dictionary.data.safetyLevels[destination.safety]}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#8b949e]">
                  {destination.summary ||
                    (locale === "zh"
                      ? "该目的地由模型基于当前输入直接生成。"
                      : "This destination was generated directly by the model from the current request.")}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="panel rounded-[32px] p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b949e]">{dictionary.planner.whyEyebrow}</p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-[#8b949e]">
            {(result.reasoning.length > 0
              ? result.reasoning
              : [locale === "zh" ? "当前没有可展示的模型解释。" : "No model reasoning is available for this result."]).map((reason) => (
              <li key={reason} className="rounded-[18px] border border-[#30363d] bg-[#0d1117] px-4 py-3">
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
