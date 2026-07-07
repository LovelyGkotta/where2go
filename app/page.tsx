"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { LanguageToggle } from "@/components/language-toggle";

export default function Home() {
  const { dictionary } = useI18n();

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-8 lg:px-10">
      <div className="halo left-[-80px] top-[-20px] h-60 w-60 bg-[#1f6feb]/40" />
      <div className="halo right-0 top-24 h-72 w-72 bg-[#388bfd]/25" />

      <div className="mx-auto max-w-[1380px]">
        <header className="panel flex flex-wrap items-center justify-between gap-4 rounded-[24px] px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-[#8b949e]">{dictionary.brandName}</p>
            <h1 className="mt-1 text-lg font-semibold text-[#f0f6fc]">{dictionary.brandTagline}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-[#8b949e]">
            <LanguageToggle />
            <Link href="/onboarding" className="rounded-full px-4 py-2 transition hover:bg-[#21262d] hover:text-[#c9d1d9]">
              {dictionary.landing.navOnboarding}
            </Link>
            <Link href="/planner" className="rounded-full bg-[#238636] px-5 py-2.5 font-medium text-white transition hover:bg-[#2ea043]">
              {dictionary.landing.navDemo}
            </Link>
          </div>
        </header>

        <section className="relative flex min-h-[calc(100vh-140px)] items-center justify-center py-10">
          <div className="hero-glow" />
          <div className="hero-stars" />
          <div className="relative w-full max-w-5xl text-center">
            <p className="mt-8 text-xs uppercase tracking-[0.4em] text-[#8b949e]">{dictionary.landing.eyebrow}</p>
            <h2 className="mx-auto mt-4 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.05em] text-[#f0f6fc] lg:text-6xl">
              {dictionary.landing.heroTitle}
            </h2>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/planner"
                className="rounded-full bg-[#238636] px-8 py-4 text-base font-semibold text-white transition hover:bg-[#2ea043]"
              >
                {dictionary.landing.secondaryCta}
              </Link>
              <Link
                href="/onboarding"
                className="rounded-full border border-[#30363d] bg-[#161b22] px-8 py-4 text-base font-semibold text-[#c9d1d9] transition hover:bg-[#21262d]"
              >
                {dictionary.landing.primaryCta}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
