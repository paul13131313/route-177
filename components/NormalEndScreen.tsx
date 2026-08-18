"use client";

import { useState } from "react";
import {
  helplines,
  learnCards,
  normalEnding,
  revealTexts,
} from "@/data/scenario";

export default function NormalEndScreen({
  flags,
  onRestart,
}: {
  flags: number[];
  onRestart: () => void;
}) {
  const [showAfter, setShowAfter] = useState(false);

  if (!showAfter) {
    return (
      <button
        type="button"
        onClick={() => setShowAfter(true)}
        className="flex min-h-dvh w-full flex-col items-center justify-center bg-white px-8 text-center"
      >
        <span className="block space-y-1 text-sm leading-9 text-foreground">
          {normalEnding.lines.map((line, i) =>
            line === "" ? (
              <span key={`sp-${i}`} className="block h-4" />
            ) : (
              <span key={line} className="block">
                {line}
              </span>
            ),
          )}
        </span>
        <span className="mt-10 block text-xs tracking-[0.3em] text-pink-deep">
          {normalEnding.title}
        </span>
      </button>
    );
  }

  return (
    <div className="min-h-dvh bg-white px-6 py-12">
      <div className="mx-auto max-w-[375px] space-y-8">
        <p className="text-xs tracking-[0.3em] text-pink-deep">
          {normalEnding.title}
        </p>

        <p className="whitespace-pre-line text-sm leading-8 text-foreground">
          {normalEnding.note}
        </p>

        {flags.length > 0 && (
          <section className="space-y-4 border-t border-pink-soft pt-6">
            <h2 className="text-xs tracking-[0.2em] text-foreground/50">
              ここまでの選択について
            </h2>
            {flags.map((no) => {
              const card = learnCards[no];
              if (!card) return null;
              return (
                <div key={no} className="space-y-1">
                  <p className="text-sm leading-7 text-foreground">{card.law}</p>
                  <p className="text-xs leading-6 text-foreground/60">
                    {card.how}
                  </p>
                </div>
              );
            })}
          </section>
        )}

        <section className="space-y-2 border-t border-pink-soft pt-6">
          <p className="text-[11px] tracking-[0.2em] text-foreground/40">
            相談窓口
          </p>
          {helplines.map((line) => (
            <div key={line.tel} className="text-xs leading-6">
              <a
                href={`tel:${line.tel.replace("#", "%23")}`}
                className="text-pink-deep underline"
              >
                {line.tel}
              </a>
              <span className="ml-2 text-foreground/70">{line.name}</span>
            </div>
          ))}
        </section>

        <section className="space-y-4 border-t border-pink-soft pt-8 text-center">
          <p className="text-sm leading-8 text-foreground/80">
            {revealTexts.replayCTA.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <button
            type="button"
            onClick={onRestart}
            className="rounded-full bg-pink px-8 py-3 text-sm font-bold text-white shadow-md transition hover:bg-pink-deep"
          >
            もう一度あそぶ
          </button>
        </section>
      </div>
    </div>
  );
}
