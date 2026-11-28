import { z } from "zod";

export const feedResponseSchema = z.object({
  data: z
    .object({
      viewer: z.object({
        login: z.string(),
        contributionsCollection: z.object({
          contributionCalendar: z.object({
            totalContributions: z.number().int().nonnegative(),
            weeks: z.array(
              z.object({
                contributionDays: z.array(
                  z.object({
                    date: z.string(),
                    contributionCount: z.number().int().nonnegative(),
                    color: z.string(),
                  }),
                ),
              }),
            ),
          }),
        }),
      }),
    })
    .nullish(),
  errors: z.array(z.object({ message: z.string() })).optional(),
});
