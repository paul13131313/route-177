"use client";

import { useEffect, useState } from "react";
import { revealTexts, routeEnding } from "@/data/scenario";
import JpText from "./JpText";

type Stage = "lines" | "blackout" | "counter" | "title";

export default function ReversalScreen({
  flagCount,
  onNext,
}: {
  flagCount: number;
  onNext: () => void;
}) {
  const [lineIndex, setLineIndex] = useState(0);
  const [stage, setStage] = useState<Stage>("lines");

  useEffect(() => {
    // counter は読み終えるタイミングが人によって違うため自動送りにしない（タップで進む）
    const durations: Partial<Record<Stage, [Stage, number]>> = {
      blackout: ["counter", 3000],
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
            <span key={line} className="jp-wrap block">
              {line}
            </span>
          ))}
        </span>
      </button>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-black px-8 text-center">
      {stage === "counter" && (
        <button
          type="button"
          onClick={() => setStage("title")}
          className="fade-in-slow flex w-full max-w-[300px] flex-col items-center gap-5 font-[var(--font-serif-jp)] text-mono-fg"
        >
          <JpText
            text={revealTexts.counterLead}
            className="block text-xs leading-7 text-mono-fg/70"
          />
          <p className="text-5xl">
            {flagCount}
            <span className="ml-2 text-2xl text-mono-fg/60">/ 8</span>
          </p>
          <JpText
            text={revealTexts.counterCaption}
            className="block text-xs leading-7 text-mono-fg/70"
          />
          <span className="pt-4 text-xs text-mono-fg/40">▼ タップ</span>
        </button>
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
