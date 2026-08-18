"use client";

import { useEffect, useState } from "react";

export type StatsState =
  | { status: "loading" }
  | { status: "live"; percent: Record<string, number> }
  | { status: "unavailable" };

// 選択率の取得。集計が未接続（環境変数なし）や取得失敗のときは
// status: "unavailable" を返し、画面側で「参考値」であることを明示する。
export function useStats(enabled: boolean): StatsState {
  const [state, setState] = useState<StatsState>({ status: "loading" });

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    fetch("/api/stats")
      .then((res) => {
        if (!res.ok) throw new Error(`stats ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setState({ status: "live", percent: data.percent });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "unavailable" });
      });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return state;
}

// プレイ終了時に選択肢IDだけを送信する（個人情報・IPは送らない）
export function reportChoices(choiceIds: string[]) {
  fetch("/api/choice", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ choiceIds }),
  }).catch(() => {
    // 集計はゲーム進行に影響させない
  });
}
