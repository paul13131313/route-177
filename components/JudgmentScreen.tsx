"use client";

import {
  allEightTypes,
  chapters,
  learnCards,
  revealTexts,
  type Choice,
} from "@/data/scenario";
import { useStats } from "@/lib/useStats";
import JpText from "./JpText";

export default function JudgmentScreen({
  flags,
  history,
  onNext,
}: {
  flags: number[];
  history: Choice[];
  onNext: () => void;
}) {
  const stats = useStats(true);

  const rateOf = (choice: Choice) =>
    stats.status === "live" ? stats.percent[choice.id] : choice.mockRate;

  const isLive = stats.status === "live";
  const mostCommon = history.some((c) => rateOf(c) >= 50);

  return (
    <div className="min-h-dvh bg-mono-bg px-6 py-12 font-[var(--font-serif-jp)] text-mono-fg">
      <div className="mx-auto max-w-[375px] space-y-10">
        <section className="space-y-3">
          <JpText
            text={revealTexts.judgmentIntro}
            className="block text-xs leading-7 text-mono-fg/70"
          />
          <p className="text-[11px] leading-6 text-mono-fg/40">
            ※ これは法的な判断ではありません。
          </p>
        </section>

        <section className="space-y-4">
          <h1 className="text-xs tracking-[0.25em] text-mono-fg/50">
            {revealTexts.judgmentHeading}
          </h1>
          {flags.length === 0 && (
            <div className="space-y-3 text-sm leading-8">
              <p className="jp-wrap">あてはまるものはありませんでした。</p>
              <JpText
                text="彼女は最後まで、断れる状態のまま自分で選んでいました。聞いたことで、失ったものは何もありません。"
                className="block text-xs leading-7 text-mono-fg/70"
              />
            </div>
          )}
          <ul className="space-y-3">
            {flags.map((no) => (
              <li key={no} className="border-b border-mono-line pb-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="jp-wrap text-sm leading-7">
                    {allEightTypes[no - 1]}
                  </span>
                  <span className="shrink-0 pt-1 text-[11px] text-mono-fg/50">
                    該当
                  </span>
                </div>
                {learnCards[no] && (
                  <p className="jp-wrap mt-1 text-xs leading-6 text-mono-fg/60">
                    {learnCards[no].law}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 border-t border-mono-line pt-6">
          <h2 className="text-xs tracking-[0.25em] text-mono-fg/50">
            みんなの選択
          </h2>
          <ul className="space-y-3">
            {history.map((choice, i) => (
              <li key={choice.id} className="space-y-1">
                <p className="text-[11px] tracking-[0.2em] text-mono-fg/40">
                  {chapters[i]?.title.trim()}
                </p>
                <p className="jp-wrap text-xs leading-6 text-mono-fg/60">
                  {choice.text}
                </p>
                <p className="text-sm text-mono-fg">
                  <span className="text-mono-fg/60">これを選んだ人</span>
                  <span className="ml-2 text-base">{rateOf(choice)}%</span>
                </p>
              </li>
            ))}
          </ul>
          {mostCommon && (
            <p className="text-xs leading-7 text-mono-fg/70">
              あなたと同じ選択をした人がほとんどです。
            </p>
          )}
          {!isLive && (
            <p className="text-[11px] leading-6 text-mono-fg/40">
              ※ 集計に接続していないため、参考値を表示しています。
            </p>
          )}
        </section>

        <button
          type="button"
          onClick={onNext}
          className="w-full rounded-full border border-mono-line px-8 py-3 text-sm text-mono-fg/80 transition hover:bg-white/10"
        >
          すすむ ▸
        </button>
      </div>
    </div>
  );
}
