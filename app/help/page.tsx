import Link from "next/link";
import type { Metadata } from "next";
import { allEightTypes, closingNotes, helplines } from "@/data/scenario";
import JpText from "@/components/JpText";

export const metadata: Metadata = {
  title: "相談窓口 — ROUTE 177",
  description:
    "性暴力被害の相談窓口と、不同意性交等罪（刑法177条）についての基本的な情報。",
};

export default function HelpPage() {
  return (
    <div className="min-h-dvh bg-white px-6 py-12">
      <div className="mx-auto max-w-[420px] space-y-10">
        <header className="space-y-2">
          <h1 className="text-lg font-bold text-foreground">相談窓口</h1>
          <p className="text-xs leading-6 text-foreground/60">
            ひとりで抱えなくて大丈夫です。誰でも、いつでも相談できます。
          </p>
        </header>

        <section className="space-y-4">
          {helplines.map((line) => (
            <div
              key={line.tel}
              className="rounded-2xl border-2 border-pink-soft px-5 py-4"
            >
              <a
                href={`tel:${line.tel.replace("#", "%23")}`}
                className="text-2xl font-bold text-pink-deep"
              >
                {line.tel}
              </a>
              <p className="mt-1 text-xs leading-6 text-foreground/70">
                {line.name}
              </p>
            </div>
          ))}
          <JpText
            text="#8891 は最寄りのワンストップ支援センターにつながります（24時間365日、年齢・性別を問わず無料）。#9110 は警察への相談専用電話です（受付時間は都道府県により異なります）。緊急のときは 110 番へ。"
            className="block text-xs leading-6 text-foreground/50"
          />
        </section>

        <section className="space-y-3 border-t border-pink-soft pt-8">
          <h2 className="text-sm font-bold text-foreground">
            不同意性交等罪（刑法177条）について
          </h2>
          <JpText
            text="相手が「同意しない」という気持ちを持つこと・口に出すこと・最後まで通すことを難しくする事情を、刑法は下記の8つ挙げています。この状態でされた性交等が、不同意性交等罪にあたります。"
            className="block text-xs leading-7 text-foreground/70"
          />
          <ul className="space-y-2 text-xs leading-6 text-foreground/70">
            {allEightTypes.map((type) => (
              <li key={type} className="jp-wrap">
                {type}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 border-t border-pink-soft pt-8 text-xs leading-7 text-foreground/70">
          {closingNotes.map((note) => (
            <p key={note} className="jp-wrap">
              {note}
            </p>
          ))}
          <p className="jp-wrap text-foreground/50">
            ※ このページは啓発を目的とした情報であり、法的な助言ではありません。
          </p>
        </section>

        <Link
          href="/"
          className="block rounded-full bg-pink px-8 py-3 text-center text-sm font-bold text-white"
        >
          ゲームにもどる
        </Link>
      </div>
    </div>
  );
}
