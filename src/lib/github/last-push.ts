import { LAST_PUSH_CONFIG as config } from "./last-push.config";
import { lastPushResponseSchema } from "./last-push.schema";
import type { LastPush } from "./last-push.types";

/** Most recent push to one of the user's public repos, or null if unknown. */
export async function getLastPush(now: Date = new Date()): Promise<LastPush | null> {
  const token = process.env[config.tokenEnvVar]?.trim();
  if (!token) {
    if (process.env.NODE_ENV !== config.mockNodeEnv) return null;
    return {
      repo: config.mock.name,
      pushedAt: new Date(
        now.getTime() - config.mock.hoursAgo * config.msPerHour,
      ).toISOString(),
    };
  }

  try {
    const response = await fetch(config.endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: config.query }),
      next: { revalidate: config.revalidateSeconds },
    });
    if (!response.ok) {
      console.error(config.logPrefix, `HTTP ${response.status}`);
      return null;
    }
    const parsed = lastPushResponseSchema.safeParse(await response.json());
    if (!parsed.success) {
      console.error(config.logPrefix, "unexpected response shape");
      return null;
    }
    const node = parsed.data.data.viewer.repositories.nodes[0];
    return node ? { repo: node.name, pushedAt: node.pushedAt } : null;
  } catch (error) {
    console.error(config.logPrefix, error);
    return null;
  }
}
