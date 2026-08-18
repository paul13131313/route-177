"use client";

import { useEffect, useState } from "react";
import { routeEnding } from "@/data/scenario";

type Stage =
  | "lines"
  | "blackout"
  | "meter"
  | "shatter"
  | "counter"
  | "title";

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

  useEffect(() => {
    if (stage === "blackout") {
      const t = setTimeout(() => setStage("meter"), 2000);
      return () => clearTimeout(t);
    }
    if (stage === "meter") {
      const t = setTimeout(() => setStage("shatter"), 1400);
      return () => clearTimeout(t);
    }
    if (stage === "shatter") {
      const t = setTimeout(() => setStage("counter"), 1100);
      return () => clearTimeout(t);
    }
    if (stage === "counter") {
      const t = setTimeout(() => setStage("title"), 2600);
      return () => clearTimeout(t);
    }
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
        <p className="text-base leading-10 text-white/90">
          {routeEnding.lines.slice(0, lineIndex + 1).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </button>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-black px-8 text-center">
      {stage === "meter" && (
        <div className="fade-in-slow w-full max-w-[280px]">
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-pink">
            <span>♡ ドキドキ度</span>
            <span>{meter}%</span>
          </div>
          <div className="h-4 w-full overflow-hidden rounded-full bg-pink-soft/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink to-pink-deep"
              style={{ width: `${meter}%` }}
            />
          </div>
        </div>
      )}

      {stage === "shatter" && (
        <div className="w-full max-w-[280px]">
          <div className="meter-shatter">
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-pink">
              <span>♡ ドキドキ度</span>
              <span>{meter}%</span>
            </div>
            <div className="h-4 w-full overflow-hidden rounded-full bg-pink-soft/20">
              <div
                className="h-full rounded-full bg-gradient-to-r from-pink to-pink-deep"
                style={{ width: `${meter}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {stage === "counter" && (
        <div className="fade-in-slow w-full max-w-[280px] font-[var(--font-serif-jp)] text-mono-fg">
          <p className="mb-3 text-xs tracking-[0.3em] text-mono-fg/60">
            該当する可能性のある類型
          </p>
          <p className="text-5xl">
            {flagCount}
            <span className="ml-2 text-2xl text-mono-fg/60">/ 8</span>
          </p>
        </div>
      )}

      {stage === "title" && (
        <div className="fade-in-slow flex flex-col items-center gap-10 font-[var(--font-serif-jp)] text-mono-fg">
          <p className="text-4xl tracking-[0.2em]">ROUTE 177</p>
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
