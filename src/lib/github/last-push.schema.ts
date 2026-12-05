import { z } from "zod";

export const lastPushResponseSchema = z.object({
  data: z.object({
    viewer: z.object({
      repositories: z.object({
        nodes: z.array(z.object({ name: z.string(), pushedAt: z.string() })),
      }),
    }),
  }),
});
