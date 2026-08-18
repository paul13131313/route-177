"use client";

import {
  allEightTypes,
  closingNotes,
  helplines,
  learnCards,
  revealTexts,
} from "@/data/scenario";
import JpText from "./JpText";

export default function LearnScreen({
  flags,
  onRestart,
}: {
  flags: number[];
  onRestart: () => void;
}) {
  return (
    <div className="min-h-dvh bg-mono-bg px-6 py-12 font-[var(--font-serif-jp)] text-mono-fg">
      <div className="mx-auto max-w-[375px] space-y-10">
        {flags.length === 0 && (
          <section className="space-y-4 rounded-lg border border-mono-line px-5 py-6">
            <h2 className="text-sm leading-7">踏まなかった8つ</h2>
            <JpText
              text={
                "下の8つは、相手が「いやだ」と言えない状態をつくる事情として、刑法が挙げているものです。\n今回のプレイでは、ひとつも当てはまりませんでした。\nどんな場面で立ち上がるものなのか、目を通しておいてください。"
              }
              className="block text-xs leading-7 text-mono-fg/80"
            />
          </section>
        )}

        {flags.map((no) => {
          const card = learnCards[no];
          if (!card) return null;
          return (
            <section
              key={no}
              className="space-y-4 rounded-lg border border-mono-line px-5 py-6"
            >
              <h2 className="jp-wrap text-sm leading-7">{card.law}</h2>
              <div className="space-y-1">
                <p className="text-[11px] tracking-[0.2em] text-mono-fg/40">
                  なぜ同意が成り立たなくなるのか
                </p>
                <JpText
                  text={card.why}
                  className="block text-xs leading-7 text-mono-fg/80"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] tracking-[0.2em] text-mono-fg/40">
                  あの場面でできたこと
                </p>
                <JpText
                  text={card.how}
                  className="block text-xs leading-7 text-mono-fg"
                />
              </div>
            </section>
          );
        })}

        <details open={flags.length === 0} className="border-t border-mono-line pt-6">
          <summary className="cursor-pointer text-xs tracking-[0.2em] text-mono-fg/60">
            8つの事情の全リストを見る
          </summary>
          <ul className="mt-4 space-y-3 text-xs leading-6 text-mono-fg/70">
            {allEightTypes.map((type) => (
              <li key={type} className="jp-wrap">
                {type}
              </li>
            ))}
          </ul>
        </details>

        <section className="space-y-3 border-t border-mono-line pt-6 text-xs leading-7 text-mono-fg/70">
          {closingNotes.map((note) => (
            <p key={note} className="jp-wrap">
              {note}
            </p>
          ))}
        </section>

        <section className="space-y-3 border-t border-mono-line pt-6">
          <p className="text-[11px] tracking-[0.2em] text-mono-fg/40">相談窓口</p>
          {helplines.map((line) => (
            <div key={line.tel} className="text-xs leading-6">
              <a
                href={`tel:${line.tel.replace("#", "%23")}`}
                className="underline"
              >
                {line.tel}
              </a>
              <span className="ml-2 text-mono-fg/70">{line.name}</span>
            </div>
          ))}
        </section>

        <section className="space-y-4 border-t border-mono-line pt-8 text-center">
          <p className="text-sm leading-8 text-mono-fg/80">
            {revealTexts.replayCTA.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <button
            type="button"
            onClick={onRestart}
            className="rounded-full border border-mono-line px-8 py-3 text-sm text-mono-fg transition hover:bg-white/10"
          >
            もう一度あそぶ
          </button>
        </section>
      </div>
    </div>
  );
}
