"use client";

import { useEffect, useState } from "react";
import { helplines } from "@/data/scenario";
import ConsultLink from "./ConsultLink";
import JpText from "./JpText";

const WAIT_MS = 3000;

// 表に出す注意書き。作品のテーマ（＝仕掛け）には触れない。
const noticeLines = [
  "この作品はフィクションです。",
  "性的な描写はありません。",
  "この作品の内容は、法的な助言ではありません。",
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
            <JpText key={line} text={line} className="block" />
          ))}
        </div>

        {/* テーマを事前に知りたい人だけが開ける。開かなければ仕掛けは伏せたまま。 */}
        <details className="text-left">
          <summary className="cursor-pointer text-center text-xs text-foreground/45 underline underline-offset-4">
            この作品のテーマについて
          </summary>
          <div className="mt-4 space-y-3 rounded-2xl bg-white/70 px-5 py-4 text-xs leading-7 text-foreground/70">
            <JpText
              text="性的同意について考えるための、啓発を目的とした作品です。直接的な描写はありませんが、性暴力に関連するテーマを扱います。"
              className="block"
            />
            <JpText
              text="つらいと感じたら、途中でやめて構いません。いつでも下記に相談できます。"
              className="block"
            />
            <ul className="space-y-1">
              {helplines.map((line) => (
                <li key={line.tel}>
                  <a
                    href={`tel:${line.tel.replace("#", "%23")}`}
                    className="font-bold text-pink-deep underline"
                  >
                    {line.tel}
                  </a>
                  <span className="ml-2">{line.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </details>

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
