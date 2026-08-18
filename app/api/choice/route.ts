import { chapters } from "@/data/scenario";
import { choiceKey, getRedis } from "@/lib/redis";

const validChoiceIds = new Set(
  chapters.flatMap((ch) => ch.choices.map((c) => c.id)),
);

// 選択肢IDのカウントを増やすだけ。個人を識別する情報は一切保存しない。
export async function POST(request: Request) {
  const redis = getRedis();
  if (!redis) {
    return Response.json({ error: "redis_not_configured" }, { status: 503 });
  }

  const body = await request.json();
  const ids: unknown = body?.choiceIds;
  if (!Array.isArray(ids)) {
    return Response.json({ error: "choiceIds_required" }, { status: 400 });
  }

  const targets = ids.filter(
    (id): id is string => typeof id === "string" && validChoiceIds.has(id),
  );
  if (targets.length === 0) {
    return Response.json({ error: "no_valid_choice_ids" }, { status: 400 });
  }

  const pipeline = redis.pipeline();
  targets.forEach((id) => pipeline.incr(choiceKey(id)));
  await pipeline.exec();

  return Response.json({ counted: targets.length });
}
