import { regions as worldMapRegions } from "react-svg-worldmap";

const supportedCountryCodes = new Set(worldMapRegions.map((item) => item.code.toUpperCase()));

export function getCountryDisplayName(code: string, locale: "zh" | "en"): string {
  const normalizedCode = code.toUpperCase();
  const localeTag = locale === "zh" ? "zh-CN" : "en";

  try {
    const formatter = new Intl.DisplayNames([localeTag], { type: "region" });
    return formatter.of(normalizedCode) ?? normalizedCode;
  } catch {
    return normalizedCode;
  }
}

export function isSupportedCountryCode(code: string): boolean {
  return supportedCountryCodes.has(code.toUpperCase());
}

export function getSupportedCountryCodes(): string[] {
  return [...supportedCountryCodes];
}
