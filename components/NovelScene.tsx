"use client";

import { useState } from "react";
import { bgFallback, type Chapter, type Choice } from "@/data/scenario";

type Props = {
  chapter: Chapter;
  onChoice: (choice: Choice) => void;
  onNext: () => void;
};

export default function NovelScene({ chapter, onChoice, onNext }: Props) {
  const [lineIndex, setLineIndex] = useState(0);
  const [picked, setPicked] = useState<Choice | null>(null);

  const narrationDone = lineIndex >= chapter.narration.length - 1;

  function handleTapNarration() {
    if (!narrationDone) setLineIndex((i) => i + 1);
  }

  function handlePick(choice: Choice) {
    setPicked(choice);
    onChoice(choice);
  }

  return (
    <div
      className="flex flex-1 flex-col bg-cover bg-center"
      style={{
        backgroundImage: `url(${chapter.bg}), ${bgFallback[chapter.id]}`,
      }}
    >
      <button
        type="button"
        onClick={handleTapNarration}
        className="flex-1"
        aria-label="つづきを読む"
      />

      <div className="min-h-[40dvh] rounded-t-3xl border-t-4 border-pink bg-white px-5 pb-8 pt-4 shadow-[0_-4px_24px_rgba(255,123,169,0.35)]">
        <p className="mb-2 text-xs font-bold text-pink-deep">{chapter.title}</p>

        {!picked ? (
          <>
            <button
              type="button"
              onClick={handleTapNarration}
              className="mb-5 block w-full space-y-1 text-left text-sm leading-8 text-foreground"
            >
              {chapter.narration.slice(0, lineIndex + 1).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              {!narrationDone && (
                <span className="block pt-1 text-right text-xs text-pink">
                  ▼ タップ
                </span>
              )}
            </button>

            {narrationDone && (
              <div className="flex flex-col gap-2">
                {chapter.choices.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handlePick(choice)}
                    className="rounded-2xl border-2 border-pink-soft bg-pink-soft/50 px-4 py-3 text-left text-sm font-bold leading-7 text-foreground transition hover:border-pink hover:bg-pink-soft"
                  >
                    {choice.text}
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <p className="mb-5 whitespace-pre-line text-sm leading-8 text-foreground">
              {picked.result}
            </p>
            <button
              type="button"
              onClick={onNext}
              className="w-full rounded-full bg-pink px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-pink-deep"
            >
              つづける ▸
            </button>
          </>
        )}
      </div>
    </div>
  );
}
