"use client";

import { useEffect, useState } from "react";
import TitleScreen from "@/components/TitleScreen";
import IntroNotice from "@/components/IntroNotice";
import PrologueScene from "@/components/PrologueScene";
import NovelScene from "@/components/NovelScene";
import MeterBar from "@/components/MeterBar";
import ConsultLink from "@/components/ConsultLink";
import ReversalScreen from "@/components/ReversalScreen";
import ReplayScreen from "@/components/ReplayScreen";
import JudgmentScreen from "@/components/JudgmentScreen";
import LearnScreen from "@/components/LearnScreen";
import NormalEndScreen from "@/components/NormalEndScreen";
import { chapters, type Choice } from "@/data/scenario";
import { toDisplayMeter } from "@/lib/meter";
import { reportChoices } from "@/lib/useStats";

type Phase =
  | "title"
  | "notice"
  | "prologue"
  | "chapters"
  | "reversal"
  | "replay"
  | "judgment"
  | "learn"
  | "normalEnd";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("title");
  const [chapterIndex, setChapterIndex] = useState(0);
  const [history, setHistory] = useState<Choice[]>([]);

  const meter = toDisplayMeter(history.reduce((s, c) => s + c.meter, 0));
  const flags = [...new Set(history.flatMap((c) => c.flags))].sort(
    (a, b) => a - b,
  );

  const reversed =
    phase === "reversal" ||
    phase === "replay" ||
    phase === "judgment" ||
    phase === "learn";

  useEffect(() => {
    document.body.classList.toggle("reversed", reversed);
  }, [reversed]);

  function handleChoice(choice: Choice) {
    setHistory((h) => [...h, choice]);
  }

  function handleNextChapter() {
    if (chapterIndex < chapters.length - 1) {
      setChapterIndex((i) => i + 1);
      return;
    }
    // プレイ完了時に選択肢IDだけを集計へ送る（個人を識別する情報は送らない）
    reportChoices(history.map((c) => c.id));

    // 第四章で安全な選択肢（フラグの立たない選択）を選んだ場合のみ、ふつうのエンドへ
    const lastChoice = history[history.length - 1];
    setPhase(lastChoice && lastChoice.flags.length === 0 ? "normalEnd" : "reversal");
  }

  function handleRestart() {
    setPhase("title");
    setChapterIndex(0);
    setHistory([]);
  }

  if (phase === "title") {
    return <TitleScreen onStart={() => setPhase("notice")} />;
  }

  if (phase === "notice") {
    return <IntroNotice onStart={() => setPhase("prologue")} />;
  }

  if (phase === "prologue") {
    return <PrologueScene onNext={() => setPhase("chapters")} />;
  }

  if (phase === "chapters") {
    return (
      <div className="flex min-h-dvh flex-col bg-white">
        <ConsultLink />
        <MeterBar value={meter} />
        <NovelScene
          key={chapters[chapterIndex].id}
          chapter={chapters[chapterIndex]}
          onChoice={handleChoice}
          onNext={handleNextChapter}
        />
      </div>
    );
  }

  if (phase === "reversal") {
    return (
      <ReversalScreen
        meter={meter}
        flagCount={flags.length}
        onNext={() => setPhase("replay")}
      />
    );
  }

  if (phase === "replay") {
    return <ReplayScreen history={history} onNext={() => setPhase("judgment")} />;
  }

  if (phase === "judgment") {
    return (
      <JudgmentScreen
        flags={flags}
        history={history}
        onNext={() => setPhase("learn")}
      />
    );
  }

  if (phase === "learn") {
    return <LearnScreen flags={flags} onRestart={handleRestart} />;
  }

  return <NormalEndScreen flags={flags} onRestart={handleRestart} />;
}
