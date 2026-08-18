"use client";

import { useEffect, useState } from "react";
import ConsultLink from "./ConsultLink";

const WAIT_MS = 3000;

const noticeLines = [
  "このゲームには性的な描写はありません。",
  "性的同意について考えるための、啓発を目的とした作品です。",
  "このゲームの内容は、法的な助言ではありません。",
];

export default function IntroNotice({ onStart }: { onStart: () => void }) {
  const [canProceed, setCanProceed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setCanProceed(true), WAIT_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-pink-soft px-8 text-center">
      <ConsultLink />
      <div className="w-full max-w-[375px] space-y-8">
        <div className="space-y-4 text-sm leading-8 text-foreground/80">
          {noticeLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <button
          type="button"
          disabled={!canProceed}
          onClick={onStart}
          className="w-full rounded-full bg-pink px-8 py-3 text-sm font-bold text-white shadow-md transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          すすむ
        </button>
      </div>
    </div>
  );
}
