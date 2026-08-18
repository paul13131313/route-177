"use client";

import { useEffect, useState } from "react";
import { revealTexts, routeEnding } from "@/data/scenario";

type Stage = "lines" | "blackout" | "meter" | "shatter" | "counter" | "title";

export default function ReversalScreen({
  meter,
  flagCount,
  onNext,
}: {
  meter: number;
  flagCount: number;
  onNext: () => void;
}) {
  const [lineIndex, setLineIndex] = useState(0);
  const [stage, setStage] = useState<Stage>("lines");
  const shown = Math.min(meter, 100);

  useEffect(() => {
    const durations: Partial<Record<Stage, [Stage, number]>> = {
      blackout: ["meter", 3000],
      meter: ["shatter", 1600],
      shatter: ["counter", 1100],
      counter: ["title", 2600],
    };
    const next = durations[stage];
    if (!next) return;
    const timer = setTimeout(() => setStage(next[0]), next[1]);
    return () => clearTimeout(timer);
  }, [stage]);

  if (stage === "lines") {
    return (
      <button
        type="button"
        onClick={() =>
          lineIndex < routeEnding.lines.length - 1
            ? setLineIndex((i) => i + 1)
            : setStage("blackout")
        }
        className="flex min-h-dvh w-full flex-col items-center justify-center bg-black px-8 text-center"
      >
        <span className="block text-base leading-10 text-white/90">
          {routeEnding.lines.slice(0, lineIndex + 1).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </span>
      </button>
    );
  }

  const meterBlock = (
    <div className="w-full max-w-[280px]">
      <div className="mb-2 flex items-center justify-between text-xs font-bold text-pink">
        <span>♡ {revealTexts.meterBreak}</span>
        <span>{shown}%</span>
      </div>
      <div className="h-4 w-full overflow-hidden rounded-full bg-pink-soft/20">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink to-pink-deep"
          style={{ width: `${shown}%` }}
        />
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-black px-8 text-center">
      {stage === "meter" && <div className="fade-in-slow">{meterBlock}</div>}

      {stage === "shatter" && <div className="meter-shatter">{meterBlock}</div>}

      {stage === "counter" && (
        <div className="fade-in-slow w-full max-w-[280px] font-[var(--font-serif-jp)] text-mono-fg">
          <p className="mb-3 text-xs tracking-[0.25em] text-mono-fg/60">
            {revealTexts.meterAfter}
          </p>
          <p className="text-5xl">
            {flagCount}
            <span className="ml-2 text-2xl text-mono-fg/60">/ 8</span>
          </p>
        </div>
      )}

      {stage === "title" && (
        <div className="fade-in-slow flex flex-col items-center gap-10 font-[var(--font-serif-jp)] text-mono-fg">
          <p className="text-4xl tracking-[0.2em]">{revealTexts.title}</p>
          <button
            type="button"
            onClick={onNext}
            className="rounded-full border border-mono-line px-8 py-3 text-sm text-mono-fg/80 transition hover:bg-white/10"
          >
            すすむ ▸
          </button>
        </div>
      )}
    </div>
  );
}
