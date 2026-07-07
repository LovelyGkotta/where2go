"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/components/i18n-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { savePlannerProfile } from "@/lib/profile-storage";

const passportKeys = ["china", "singapore", "united_states", "united_kingdom", "australia"] as const;
const visaKeys = ["japan", "schengen", "united_states", "united_kingdom", "canada"] as const;
const locationKeys = ["shanghai", "beijing", "singapore", "london"] as const;

export default function OnboardingPage() {
  const { dictionary } = useI18n();
  const router = useRouter();
  const [selectedLocation, setSelectedLocation] = useState<(typeof locationKeys)[number]>("shanghai");
  const [selectedDepartureStyle, setSelectedDepartureStyle] = useState<string>(dictionary.onboarding.departureStyles[0]);
  const [selectedPassports, setSelectedPassports] = useState<(typeof passportKeys)[number][]>(["china"]);
  const [selectedVisas, setSelectedVisas] = useState<(typeof visaKeys)[number][]>(["japan", "schengen"]);
  const [preferenceNote, setPreferenceNote] = useState<string>(dictionary.onboarding.travelPreferenceDefault);

  function togglePassport(passportKey: (typeof passportKeys)[number]) {
    setSelectedPassports((current) =>
      current.includes(passportKey) ? current.filter((item) => item !== passportKey) : [...current, passportKey],
    );
  }

  function toggleVisa(visaKey: (typeof visaKeys)[number]) {
    setSelectedVisas((current) =>
      current.includes(visaKey) ? current.filter((item) => item !== visaKey) : [...current, visaKey],
    );
  }

  function handleSaveProfile() {
    savePlannerProfile({
      residenceKey: selectedLocation,
      passportKeys: selectedPassports,
      visaKeys: selectedVisas,
      departureStyle: selectedDepartureStyle,
      preferenceNote,
    });
    router.push("/planner");
  }

  return (
    <main className="px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#8b949e]">{dictionary.onboarding.step}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-[#f0f6fc]">{dictionary.onboarding.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <Link
              href="/"
              className="rounded-full border border-[#30363d] bg-[#161b22] px-4 py-2 text-sm text-[#c9d1d9] transition hover:bg-[#21262d]"
            >
              {dictionary.common.back}
            </Link>
          </div>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-[#8b949e]">{dictionary.onboarding.whyEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold text-[#f0f6fc]">{dictionary.onboarding.whyTitle}</h2>
            <p className="mt-5 text-sm leading-7 text-[#8b949e]">{dictionary.onboarding.whyBody}</p>

            <div className="mt-8 space-y-4">
              {dictionary.onboarding.highlights.map((item) => (
                <div key={item} className="rounded-[22px] border border-[#30363d] bg-[#0d1117] px-4 py-4 text-sm leading-6 text-[#8b949e]">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="panel rounded-[32px] p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-[#c9d1d9]">{dictionary.onboarding.currentLocation}</span>
                <select
                  value={selectedLocation}
                  onChange={(event) => setSelectedLocation(event.target.value as (typeof locationKeys)[number])}
                  className="mt-2 w-full rounded-[20px] border border-[#30363d] bg-[#0d1117] px-4 py-3 text-[#c9d1d9] outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#1f6feb]/20"
                >
                  {locationKeys.map((locationKey) => (
                    <option key={locationKey} value={locationKey}>
                      {dictionary.data.locations[locationKey]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-[#c9d1d9]">{dictionary.onboarding.departureStyle}</span>
                <select
                  value={selectedDepartureStyle}
                  onChange={(event) => setSelectedDepartureStyle(event.target.value)}
                  className="mt-2 w-full rounded-[20px] border border-[#30363d] bg-[#0d1117] px-4 py-3 text-[#c9d1d9] outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#1f6feb]/20"
                >
                  {dictionary.onboarding.departureStyles.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-6">
              <span className="text-sm font-medium text-[#c9d1d9]">{dictionary.onboarding.passportsHeld}</span>
              <div className="mt-3 flex flex-wrap gap-3">
                {passportKeys.map((passportKey) => {
                  const isSelected = selectedPassports.includes(passportKey);
                  return (
                    <button
                      key={passportKey}
                      type="button"
                      onClick={() => togglePassport(passportKey)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        isSelected
                          ? "border-[#1f6feb]/35 bg-[#1f6feb]/12 text-[#58a6ff]"
                          : "border-[#30363d] bg-[#0d1117] text-[#8b949e] hover:bg-[#161b22] hover:text-[#c9d1d9]"
                      }`}
                    >
                      {dictionary.data.passports[passportKey]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <span className="text-sm font-medium text-[#c9d1d9]">{dictionary.onboarding.existingVisas}</span>
              <div className="mt-3 flex flex-wrap gap-3">
                {visaKeys.map((visaKey) => {
                  const isSelected = selectedVisas.includes(visaKey);
                  return (
                    <button
                      key={visaKey}
                      type="button"
                      onClick={() => toggleVisa(visaKey)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        isSelected
                          ? "border-[#238636]/35 bg-[#238636]/12 text-[#3fb950]"
                          : "border-[#30363d] bg-[#0d1117] text-[#8b949e] hover:bg-[#161b22] hover:text-[#c9d1d9]"
                      }`}
                    >
                      {dictionary.data.visas[visaKey]}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="mt-6 block">
              <span className="text-sm font-medium text-[#c9d1d9]">{dictionary.onboarding.travelPreferences}</span>
              <textarea
                value={preferenceNote}
                onChange={(event) => setPreferenceNote(event.target.value)}
                className="mt-2 h-28 w-full rounded-[20px] border border-[#30363d] bg-[#0d1117] px-4 py-3 text-[#c9d1d9] outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#1f6feb]/20"
              />
            </label>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSaveProfile}
                className="rounded-full bg-[#238636] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2ea043]"
              >
                {dictionary.common.saveAndOpenPlanner}
              </button>
              <Link
                href="/"
                className="rounded-full border border-[#30363d] bg-[#0d1117] px-6 py-3 text-sm font-semibold text-[#c9d1d9] transition hover:bg-[#161b22]"
              >
                {dictionary.onboarding.returnHome}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
