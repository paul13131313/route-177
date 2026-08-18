import Link from "next/link";
import type { Metadata } from "next";
import { allEightTypes, closingNotes, helplines } from "@/data/scenario";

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
          <p className="text-xs leading-6 text-foreground/50">
            #8891 は最寄りのワンストップ支援センターにつながります（24時間365日、年齢・性別を問わず無料）。
            #9110 は警察への相談専用電話です（受付時間は都道府県により異なります）。
            緊急のときは 110 番へ。
          </p>
        </section>

        <section className="space-y-3 border-t border-pink-soft pt-8">
          <h2 className="text-sm font-bold text-foreground">
            不同意性交等罪（刑法177条）について
          </h2>
          <p className="text-xs leading-7 text-foreground/70">
            刑法177条は、下記の8つのような行為や事由により「同意しない意思を形成し、表明し若しくは全うすることが困難な状態」での性交等を処罰しています。
          </p>
          <ul className="space-y-2 text-xs leading-6 text-foreground/70">
            {allEightTypes.map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 border-t border-pink-soft pt-8 text-xs leading-7 text-foreground/70">
          {closingNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
          <p className="text-foreground/50">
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
