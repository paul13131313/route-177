"use client";

import { useEffect, useState } from "react";
import TitleScreen from "@/components/TitleScreen";
import IntroNotice from "@/components/IntroNotice";
import PrologueScene from "@/components/PrologueScene";
import NovelScene from "@/components/NovelScene";
import ConsultLink from "@/components/ConsultLink";
import ReversalScreen from "@/components/ReversalScreen";
import ReplayScreen from "@/components/ReplayScreen";
import JudgmentScreen from "@/components/JudgmentScreen";
import LearnScreen from "@/components/LearnScreen";
import NormalEndScreen from "@/components/NormalEndScreen";
import { chapters, type Choice } from "@/data/scenario";
import { reportChoices } from "@/lib/useStats";

type Phase =
  | "title"
  | "notice"
  | "prologue"
  | "chapters"
  | "reversal"
  | "normalEnd"
  | "replay"
  | "judgment"
  | "learn";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("title");
  const [chapterIndex, setChapterIndex] = useState(0);
  const [history, setHistory] = useState<Choice[]>([]);

  const flags = [...new Set(history.flatMap((c) => c.flags))].sort(
    (a, b) => a - b,
  );

  const lastChoice = history[history.length - 1];
  const sentHome = Boolean(lastChoice?.endsStory);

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

  function finishPlay(choices: Choice[]) {
    // プレイ完了時に選択肢IDだけを集計へ送る（個人を識別する情報は送らない）
    reportChoices(choices.map((c) => c.id));

    const last = choices[choices.length - 1];
    // 安全な選択（フラグの立たない選択）で終わったときだけ、ふつうのエンドへ。
    // どちらのルートでも、このあと彼女視点のリプレイと解説に進む。
    setPhase(last && last.flags.length === 0 ? "normalEnd" : "reversal");
  }

  function handleNextChapter() {
    const last = history[history.length - 1];

    // 彼女と別れて物語が終わる選択（第三章のタクシー）は、以降の章に進まない
    if (last?.endsStory) {
      finishPlay(history);
      return;
    }

    if (chapterIndex < chapters.length - 1) {
      setChapterIndex((i) => i + 1);
      return;
    }

    finishPlay(history);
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
        <NovelScene
          key={chapters[chapterIndex].id}
          chapter={chapters[chapterIndex]}
          onChoice={handleChoice}
          onNext={handleNextChapter}
        />
      </div>
    );
  }

  if (phase === "normalEnd") {
    return (
      <NormalEndScreen sentHome={sentHome} onNext={() => setPhase("replay")} />
    );
  }

  if (phase === "reversal") {
    return (
      <ReversalScreen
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

  return <LearnScreen flags={flags} onRestart={handleRestart} />;
}
