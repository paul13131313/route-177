"use client";

import { useState } from "react";
import { normalEnding, normalEndingSentHome } from "@/data/scenario";
import JpText from "./JpText";

// 安全な選択で終わった場合のエンド。
// ここで終わりにせず、このあと必ず彼女視点のリプレイと解説に進む。
export default function NormalEndScreen({
  sentHome,
  onNext,
}: {
  sentHome: boolean;
  onNext: () => void;
}) {
  const ending = sentHome ? normalEndingSentHome : normalEnding;
  const [showNote, setShowNote] = useState(false);

  if (!showNote) {
    return (
      <button
        type="button"
        onClick={() => setShowNote(true)}
        className="flex min-h-dvh w-full flex-col items-center justify-center bg-white px-8 text-center"
      >
        <span className="block space-y-1 text-sm leading-9 text-foreground">
          {ending.lines.map((line, i) =>
            line === "" ? (
              <span key={`sp-${i}`} className="block h-4" />
            ) : (
              <span key={line} className="jp-wrap block">
                {line}
              </span>
            ),
          )}
        </span>
        <span className="mt-10 block text-xs tracking-[0.3em] text-pink-deep">
          {ending.title}
        </span>
      </button>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-white px-8">
      <div className="w-full max-w-[375px] space-y-8 text-center">
        <p className="text-xs tracking-[0.3em] text-pink-deep">
          {ending.title}
        </p>
        <JpText
          text={ending.note}
          className="block text-sm leading-8 text-foreground"
        />
        <button
          type="button"
          onClick={onNext}
          className="w-full rounded-full bg-pink px-8 py-3 text-sm font-bold text-white shadow-md transition hover:bg-pink-deep"
        >
          この夜を、彼女の側から見る ▸
        </button>
      </div>
    </div>
  );
}
