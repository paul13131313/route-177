"use client";

import { useState } from "react";
import { chapterBg, prologue } from "@/data/scenario";

export default function PrologueScene({ onNext }: { onNext: () => void }) {
  const [lineIndex, setLineIndex] = useState(0);
  const isLast = lineIndex >= prologue.lines.length - 1;

  return (
    <button
      type="button"
      onClick={() => (isLast ? onNext() : setLineIndex((i) => i + 1))}
      className="flex min-h-dvh w-full flex-col"
      style={{ background: chapterBg.ch1 }}
    >
      <span className="flex-1" />
      <span className="min-h-[40dvh] rounded-t-3xl border-t-4 border-pink bg-white px-5 pb-8 pt-6 text-left shadow-[0_-4px_24px_rgba(255,123,169,0.35)]">
        <span className="block space-y-1 text-sm leading-8 text-foreground">
          {prologue.lines.slice(0, lineIndex + 1).map((line) => (
            <span key={line} className="jp-wrap block">
              {line}
            </span>
          ))}
        </span>
        <span className="mt-2 block text-right text-xs text-pink">▼ タップ</span>
      </span>
    </button>
  );
}
