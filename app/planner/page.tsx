"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { PlannerWorkspace } from "@/components/planner-workspace";

export default function PlannerPage() {
  const { dictionary } = useI18n();

  return (
    <main className="px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-[1480px]">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#8b949e]">{dictionary.planner.eyebrow}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-[#f0f6fc]">{dictionary.planner.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <Link
              href="/onboarding"
              className="rounded-full border border-[#30363d] bg-[#161b22] px-4 py-2 text-sm text-[#c9d1d9] transition hover:bg-[#21262d]"
            >
              {dictionary.common.editProfile}
            </Link>
            <Link
              href="/"
              className="rounded-full border border-[#30363d] bg-[#0d1117] px-5 py-2.5 text-sm font-semibold text-[#c9d1d9] transition hover:bg-[#161b22]"
            >
              {dictionary.common.home}
            </Link>
          </div>
        </header>

        <PlannerWorkspace />
      </div>
    </main>
  );
}
