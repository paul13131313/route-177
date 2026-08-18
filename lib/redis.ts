import { Redis } from "@upstash/redis";

// 環境変数が未設定のときは null を返す。
// 呼び出し側はこれを見て「集計未接続」であることを画面に明示する（エラーは握りつぶさない）。
export function getRedis(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export const choiceKey = (choiceId: string) => `choice:${choiceId}`;
