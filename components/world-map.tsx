"use client";

import { type CSSProperties } from "react";
import WorldMapSvg, { type CountryContext, type DataItem, type ISOCode } from "react-svg-worldmap";
import type { Locale } from "@/lib/i18n";
import { getCountryDisplayName } from "@/lib/country-metadata";
import type { PlannerDestination } from "@/lib/mock-data";

type WorldMapProps = {
  highlighted: PlannerDestination[];
  activeCode?: string;
  locale: Locale;
  mapEyebrow: string;
  mapTitle: string;
  mapSubtitle: string;
  selectedCountriesLabel: string;
  shortlistLabel: string;
};

export function WorldMap({
  highlighted,
  activeCode,
  locale,
  mapEyebrow,
  mapTitle,
  mapSubtitle,
  selectedCountriesLabel,
  shortlistLabel,
}: WorldMapProps) {
  const highlightedCodes = new Set(highlighted.map((destination) => destination.code.toUpperCase()));
  const data: DataItem<number>[] = highlighted.map((destination, index) => ({
    country: destination.code.toUpperCase() as ISOCode,
    value: highlighted.length - index,
  }));

  function styleFunction(context: CountryContext<number>): CSSProperties {
    const code = context.countryCode.toUpperCase();
    const isHighlighted = highlightedCodes.has(code);
    const isActive = activeCode === code;

    return {
      fill: isActive ? "#a5d6ff" : isHighlighted ? "#58a6ff" : "#161b22",
      stroke: isActive ? "#f0f6fc" : isHighlighted ? "#1f6feb" : "#30363d",
      strokeWidth: isActive ? 1.9 : 1.05,
      cursor: isHighlighted ? "pointer" : "default",
      vectorEffect: "non-scaling-stroke",
      transition: "fill 160ms ease, stroke 160ms ease",
    };
  }

  function tooltipTextFunction(context: CountryContext<number>) {
    const code = context.countryCode.toUpperCase();
    const destination = highlighted.find((item) => item.code.toUpperCase() === code);
    const defaultName = context.countryName;

    if (!destination) {
      return defaultName;
    }

    const countryName = getCountryDisplayName(destination.code, locale);
    return locale === "zh" ? `${countryName} · 候选目的地` : `${countryName} · Candidate`;
  }

  return (
    <div className="panel relative overflow-hidden rounded-[32px] p-5">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,17,23,0.96),rgba(13,17,23,0.9)),radial-gradient(circle_at_top,rgba(31,111,235,0.1),transparent_22%)]" />

      <div className="relative flex flex-wrap items-start justify-between gap-4 px-1">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-[#8b949e]">{mapEyebrow}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#f0f6fc]">{mapTitle}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#8b949e]">{mapSubtitle}</p>
        </div>
        <div className="rounded-full border border-[#30363d] bg-[#0d1117] px-4 py-2 text-sm text-[#c9d1d9]">
          {highlighted.length} {selectedCountriesLabel}
        </div>
      </div>

      <div className="relative mt-6 overflow-hidden rounded-[28px] border border-[#30363d] bg-[#0d1117] p-4">
        <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(139,148,158,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(139,148,158,0.06)_1px,transparent_1px)] [background-size:52px_52px]" />
        <div className="relative">
          <div className="mb-3 text-xs tracking-[0.2em] text-[#8b949e]">
            {locale === "zh" ? "标准平面世界地图" : "STANDARD FLAT WORLD MAP"}
          </div>
          <WorldMapSvg
            data={data}
            size="responsive"
            backgroundColor="#0d1117"
            color="#58a6ff"
            borderColor="#30363d"
            frameColor="#30363d"
            strokeOpacity={1}
            title={mapTitle}
            richInteraction
            frame
            styleFunction={styleFunction}
            tooltipBgColor="#161b22"
            tooltipTextColor="#f0f6fc"
            tooltipTextFunction={tooltipTextFunction}
            containerClassName="[&>div]:!max-w-none [&_svg]:!h-[420px] [&_svg]:!w-full"
          />
        </div>
      </div>

      <div className="relative mt-5 flex flex-wrap items-center gap-3 px-1">
        <span className="text-xs uppercase tracking-[0.28em] text-[#8b949e]">{shortlistLabel}</span>
        {highlighted.map((destination) => {
          const isActive = activeCode === destination.code.toUpperCase();
          return (
            <span
              key={destination.code}
              className={`rounded-full border px-4 py-2 text-sm ${
                isActive
                  ? "border-[#58a6ff] bg-[#58a6ff]/14 text-[#a5d6ff]"
                  : "border-[#30363d] bg-[#0d1117] text-[#c9d1d9]"
              }`}
            >
              {getCountryDisplayName(destination.code, locale)}
            </span>
          );
        })}
      </div>
    </div>
  );
}
