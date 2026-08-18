"use client";

import { prologue } from "@/data/scenario";
import ConsultLink from "./ConsultLink";

export default function TitleScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-b from-pink-soft to-white px-8 text-center">
      <ConsultLink />
      <h1 className="text-6xl font-extrabold tracking-widest text-pink-deep">
        {prologue.title}
      </h1>
      <p className="mt-4 text-xs tracking-[0.3em] text-foreground/50">
        恋愛リアリティゲーム
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-16 rounded-full bg-pink px-12 py-3 text-sm font-bold text-white shadow-md transition hover:bg-pink-deep"
      >
        はじめる
      </button>
    </div>
  );
}
