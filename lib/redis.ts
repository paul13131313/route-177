import { Redis } from "@upstash/redis";

// 環境変数が未設定のときは null を返す。
// 呼び出し側はこれを見て「集計未接続」であることを画面に明示する（エラーは握りつぶさない）。
// Vercel の Upstash 連携は、作成時期によって KV_REST_API_* の名前で
// 環境変数が入ることがあるため、どちらの名前でも読めるようにしている。
export function getRedis(): Redis | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export const choiceKey = (choiceId: string) => `choice:${choiceId}`;
