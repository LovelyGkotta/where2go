"use client";

import { localeLabels, type Locale } from "@/lib/i18n";
import { useI18n } from "@/components/i18n-provider";

export function LanguageToggle() {
  const { locale, setLocale, dictionary } = useI18n();

  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#161b22] p-1">
      <span className="pl-3 text-xs uppercase tracking-[0.24em] text-[#8b949e]">
        {dictionary.common.localeSwitchLabel}
      </span>
      {(["zh", "en"] as Locale[]).map((option) => {
        const isActive = option === locale;
        return (
          <button
            key={option}
            type="button"
            onClick={() => setLocale(option)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
              isActive ? "bg-[#1f6feb] text-white shadow-sm" : "text-[#8b949e] hover:bg-[#21262d] hover:text-[#c9d1d9]"
            }`}
          >
            {localeLabels[option]}
          </button>
        );
      })}
    </div>
  );
}
