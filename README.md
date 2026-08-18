# ROUTE 177

性的同意について考えるための、啓発を目的とした恋愛リアリティゲーム。

職場の後輩と金曜の夜に飲みに行くだけの物語を、ふつうの選択肢で最後まで遊ぶ。
遊び終わったあとに、画面上部の「ドキドキ度」メーターが刑法176条1項の8類型の加算値だったことが明かされる。

- 性的な描写は一切ない（行為の直前で暗転して終わる）
- キャラクターイラストは1枚も使わない（全編一人称視点）
- 法的な断定はしない（「該当する可能性があります」表記）
- プレイヤーを罵倒・断罪しない
- 安全な選択を選び続けると「ふつうのエンド」に着く

## 開発

```bash
npm run dev
```

http://localhost:3023 で起動する。

## 構成

| パス | 役割 |
|---|---|
| `data/scenario.ts` | シナリオ全文・8類型・学びカード・相談窓口。CMSは使わない |
| `lib/meter.ts` | ドキドキ度の表示用の圧縮（最大80%で止める） |
| `lib/redis.ts` | Upstash Redis のクライアント生成 |
| `lib/useStats.ts` | 選択率の取得と送信 |
| `app/api/choice` | 選択肢IDを INCR する（POST） |
| `app/api/stats` | 全選択肢のカウントを MGET して章ごとの割合を返す（GET） |
| `app/help` | 相談窓口ページ（常設リンク先） |

プレイ中の進行は React state のみで保持し、保存しない。リロードで最初から。

## 選択率の集計について

選択肢IDのカウントのみを保存する。個人情報・IPアドレスは一切保存しない。

Vercel に以下の環境変数を設定すると集計が有効になる。

```
UPSTASH_REDIS_REST_URL
UPSTASH_REDIS_REST_TOKEN
```

未設定のあいだは API が 503 を返し、画面には `data/scenario.ts` の `mockRate`（参考値）が
「※ 集計に接続していないため、参考値を表示しています。」の注記つきで表示される。

## OGP

`public/og.png` に静的PNGを1枚置いている（1200x630）。ネタバレを避け、恋愛ゲーム風のまま。
作り直すときは HTML をヘッドレスChromeで1回レンダリングして書き出す（動的生成はしない）。

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --screenshot=public/og.png --virtual-time-budget=5000 \
  "file://$PWD/og-source.html"
```
