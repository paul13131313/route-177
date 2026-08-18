"use client";

import { useState } from "react";
import { revealTexts, type Choice } from "@/data/scenario";
import JpText from "./JpText";

export default function ReplayScreen({
  history,
  onNext,
}: {
  history: Choice[];
  onNext: () => void;
}) {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);

  if (!started) {
    return (
      <button
        type="button"
        onClick={() => setStarted(true)}
        className="flex min-h-dvh w-full flex-col items-center justify-center bg-mono-bg px-8 text-center font-[var(--font-serif-jp)]"
      >
        <span className="block space-y-2 text-sm leading-9 text-mono-fg/80">
          {revealTexts.lead.map((line, i) =>
            line === "" ? (
              <span key={`sp-${i}`} className="block h-4" />
            ) : (
              <span key={line} className="jp-wrap block">
                {line}
              </span>
            ),
          )}
        </span>
      </button>
    );
  }

  const shown = history.slice(0, index + 1);
  const isLast = index >= history.length - 1;

  return (
    <div className="min-h-dvh bg-mono-bg px-6 py-12 font-[var(--font-serif-jp)] text-mono-fg">
      <div className="mx-auto max-w-[375px] space-y-10">
        {shown.map((choice) => (
          <div key={choice.id} className="space-y-4">
            <div className="space-y-1">
              <p className="text-[11px] tracking-[0.2em] text-mono-fg/40">
                {revealTexts.columnA}
              </p>
              <p className="jp-wrap text-xs leading-6 text-mono-fg/50">
                {choice.text}
              </p>
              <JpText
                text={choice.result}
                className="block text-xs leading-6 text-mono-fg/50"
              />
            </div>
            <div className="space-y-1">
              <p className="text-[11px] tracking-[0.2em] text-mono-fg/40">
                {revealTexts.columnB}
              </p>
              <JpText
                text={choice.truth}
                className="block text-base leading-9 text-mono-fg"
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => (isLast ? onNext() : setIndex((i) => i + 1))}
          className="w-full rounded-full border border-mono-line px-8 py-3 text-sm text-mono-fg/80 transition hover:bg-white/10"
        >
          {isLast ? "すすむ ▸" : "つづける ▸"}
        </button>
      </div>
    </div>
  );
}
