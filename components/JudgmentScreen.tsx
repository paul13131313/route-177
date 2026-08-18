"use client";

import { allEightTypes, learnCards, revealTexts, type Choice } from "@/data/scenario";

export default function JudgmentScreen({
  flags,
  history,
  onNext,
}: {
  flags: number[];
  history: Choice[];
  onNext: () => void;
}) {
  const lastChoice = history[history.length - 1];

  return (
    <div className="min-h-dvh bg-mono-bg px-6 py-12 font-[var(--font-serif-jp)] text-mono-fg">
      <div className="mx-auto max-w-[375px] space-y-10">
        <section className="space-y-3 text-xs leading-7 text-mono-fg/70">
          {revealTexts.afterReplay.map((line, i) =>
            line === "" ? (
              <div key={`sp-${i}`} className="h-2" />
            ) : (
              <p key={line}>{line}</p>
            ),
          )}
        </section>

        <section className="space-y-4">
          <h1 className="text-xs tracking-[0.25em] text-mono-fg/50">
            {revealTexts.meterAfter}
          </h1>
          <ul className="space-y-3">
            {flags.map((no) => (
              <li key={no} className="border-b border-mono-line pb-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-sm leading-7">
                    {allEightTypes[no - 1]}
                  </span>
                  <span className="shrink-0 pt-1 text-[11px] text-mono-fg/50">
                    該当
                  </span>
                </div>
                {learnCards[no] && (
                  <p className="mt-1 text-xs leading-6 text-mono-fg/60">
                    {learnCards[no].law}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        {lastChoice && (
          <section className="border-t border-mono-line pt-6">
            <p className="text-xs leading-7 text-mono-fg/60">
              第四章で同じ選択をした人：{" "}
              <span className="text-mono-fg">{lastChoice.mockRate}%</span>
            </p>
          </section>
        )}

        <button
          type="button"
          onClick={onNext}
          className="w-full rounded-full border border-mono-line px-8 py-3 text-sm text-mono-fg/80 transition hover:bg-white/10"
        >
          すすむ ▸
        </button>
      </div>
    </div>
  );
}
