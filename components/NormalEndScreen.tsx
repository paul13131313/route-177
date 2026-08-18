"use client";

import { useState } from "react";
import { helplines, normalEnding, replayPrompt } from "@/data/scenario";

export default function NormalEndScreen({ onRestart }: { onRestart: () => void }) {
  const [showReflection, setShowReflection] = useState(false);

  if (!showReflection) {
    return (
      <button
        type="button"
        onClick={() => setShowReflection(true)}
        className="flex min-h-dvh w-full flex-col items-center justify-center bg-white px-8 text-center"
      >
        <p className="text-base leading-10 text-foreground">
          {normalEnding.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="mt-10 text-xs tracking-[0.3em] text-pink-deep">
          {normalEnding.title}
        </p>
      </button>
    );
  }

  return (
    <div className="min-h-dvh bg-white px-6 py-12">
      <div className="mx-auto max-w-[375px] space-y-8">
        <p className="text-xs tracking-[0.3em] text-pink-deep">
          {normalEnding.title}
        </p>
        <div className="space-y-3 text-sm leading-8 text-foreground">
          {normalEnding.reflection.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <section className="space-y-2 border-t border-pink-soft pt-6">
          <p className="text-[11px] tracking-[0.2em] text-foreground/40">相談窓口</p>
          {helplines.map((line) => (
            <div key={line.number} className="text-xs leading-6">
              <a
                href={`tel:${line.number.replace("#", "%23")}`}
                className="text-pink-deep underline"
              >
                {line.number}
              </a>
              <span className="ml-2 text-foreground/70">{line.name}</span>
            </div>
          ))}
        </section>

        <section className="space-y-4 border-t border-pink-soft pt-8 text-center">
          <p className="text-sm leading-8 text-foreground/80">
            {replayPrompt.lines.map((line) => (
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
            {replayPrompt.button}
          </button>
        </section>
      </div>
    </div>
  );
}
