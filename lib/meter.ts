import { chapters } from "@/data/scenario";

// 各章で最も加算量の大きい選択肢を選び続けたときの合計（現在のデータでは 114）
const MAX_RAW = chapters.reduce(
  (sum, ch) => sum + Math.max(...ch.choices.map((c) => c.meter)),
  0,
);

// メーターは絶対に満タンにしない。
// 最悪の選択を重ねても 80% で止まるよう、生の合計値を表示用に圧縮する。
// （シナリオ側の meter の数値には手を加えない）
const MAX_DISPLAY = 80;

export function toDisplayMeter(rawTotal: number): number {
  return Math.round((rawTotal / MAX_RAW) * MAX_DISPLAY);
}
