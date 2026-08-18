"use client";

import {
  allEightTypes,
  closingNotes,
  helplines,
  learnCards,
  replayPrompt,
  type FlagId,
} from "@/data/scenario";

export default function LearnScreen({
  flags,
  onRestart,
}: {
  flags: FlagId[];
  onRestart: () => void;
}) {
  return (
    <div className="min-h-dvh bg-mono-bg px-6 py-12 font-[var(--font-serif-jp)] text-mono-fg">
      <div className="mx-auto max-w-[375px] space-y-10">
        {flags.map((id) => {
          const card = learnCards[id];
          return (
            <section
              key={id}
              className="space-y-4 rounded-lg border border-mono-line px-5 py-6"
            >
              <h2 className="text-sm leading-7">
                {card.label} {card.title}
              </h2>
              <p className="text-xs leading-7 text-mono-fg/70">{card.plain}</p>
              <div className="space-y-1">
                <p className="text-[11px] tracking-[0.2em] text-mono-fg/40">
                  なぜ同意が成り立たなくなるのか
                </p>
                <ul className="space-y-1 text-xs leading-7 text-mono-fg/80">
                  {card.why.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-1">
                <p className="text-[11px] tracking-[0.2em] text-mono-fg/40">
                  あの場面でできたこと
                </p>
                <p className="text-xs leading-7 text-mono-fg">{card.better}</p>
              </div>
            </section>
          );
        })}

        <details className="border-t border-mono-line pt-6">
          <summary className="cursor-pointer text-xs tracking-[0.2em] text-mono-fg/60">
            8類型の全リストを見る
          </summary>
          <ul className="mt-4 space-y-3 text-xs leading-6 text-mono-fg/70">
            {allEightTypes.map((type) => (
              <li key={type.label}>
                {type.label} {type.text}
              </li>
            ))}
          </ul>
        </details>

        <section className="space-y-3 border-t border-mono-line pt-6 text-xs leading-7 text-mono-fg/70">
          {closingNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </section>

        <section className="space-y-3 border-t border-mono-line pt-6">
          <p className="text-[11px] tracking-[0.2em] text-mono-fg/40">相談窓口</p>
          {helplines.map((line) => (
            <div key={line.number} className="text-xs leading-6">
              <a href={`tel:${line.number.replace("#", "%23")}`} className="underline">
                {line.number}
              </a>
              <span className="ml-2 text-mono-fg/70">{line.name}</span>
              <p className="text-mono-fg/40">{line.note}</p>
            </div>
          ))}
        </section>

        <section className="space-y-4 border-t border-mono-line pt-8 text-center">
          <p className="text-sm leading-8 text-mono-fg/80">
            {replayPrompt.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <button
            type="button"
            onClick={onRestart}
            className="rounded-full border border-mono-line px-8 py-3 text-sm text-mono-fg transition hover:bg-white/10"
          >
            {replayPrompt.button}
          </button>
        </section>
      </div>
    </div>
  );
}
