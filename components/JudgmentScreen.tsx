"use client";

import type { Choice, FlagId } from "@/data/scenario";
import { learnCards, revealTexts } from "@/data/scenario";

export default function JudgmentScreen({
  flags,
  history,
  onNext,
}: {
  flags: FlagId[];
  history: Choice[];
  onNext: () => void;
}) {
  const lastChoice = history[history.length - 1];

  return (
    <div className="min-h-dvh bg-mono-bg px-6 py-12 font-[var(--font-serif-jp)] text-mono-fg">
      <div className="mx-auto max-w-[375px] space-y-10">
        <section className="space-y-4">
          <h1 className="text-xs tracking-[0.3em] text-mono-fg/50">
            このプレイで該当した可能性のある類型
          </h1>
          <ul className="space-y-3">
            {flags.map((id) => {
              const card = learnCards[id];
              return (
                <li key={id} className="border-b border-mono-line pb-3">
                  <div className="mb-1 flex items-baseline justify-between gap-3">
                    <span className="text-sm">
                      {card.label} {card.title}
                    </span>
                    <span className="shrink-0 text-[11px] text-mono-fg/50">
                      該当
                    </span>
                  </div>
                  <p className="text-xs leading-6 text-mono-fg/60">
                    {card.plain}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="space-y-3 text-xs leading-7 text-mono-fg/70">
          <p>{revealTexts.afterReplay}</p>
          <p>{revealTexts.law}</p>
          <p className="text-mono-fg/50">{revealTexts.disclaimer}</p>
        </section>

        {lastChoice && (
          <section className="border-t border-mono-line pt-6">
            <p className="text-xs leading-7 text-mono-fg/60">
              第4章で「{lastChoice.text}」を選んだ人：{" "}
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
