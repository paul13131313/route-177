import { chapters } from "@/data/scenario";
import { choiceKey, getRedis } from "@/lib/redis";

// 章ごとに「その章の選択肢の中で何%が選ばれたか」を返す
export async function GET() {
  const redis = getRedis();
  if (!redis) {
    return Response.json({ error: "redis_not_configured" }, { status: 503 });
  }

  const allIds = chapters.flatMap((ch) => ch.choices.map((c) => c.id));
  const raw = await redis.mget<(number | null)[]>(...allIds.map(choiceKey));

  const counts: Record<string, number> = {};
  allIds.forEach((id, i) => {
    counts[id] = Number(raw[i] ?? 0);
  });

  const percent: Record<string, number> = {};
  for (const chapter of chapters) {
    const total = chapter.choices.reduce((s, c) => s + counts[c.id], 0);
    for (const choice of chapter.choices) {
      percent[choice.id] =
        total === 0 ? 0 : Math.round((counts[choice.id] / total) * 100);
    }
  }

  return Response.json({ percent, total: Object.values(counts).reduce((a, b) => a + b, 0) });
}
