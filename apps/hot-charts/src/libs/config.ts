import { z } from "./zod";

const globalConfigSchema = z
  .object({
    language: z.string().trim().catch("zh-CN"),
    "global.tmdb.skipUnmatched": z
      .enum(["true", "false"])
      .catch("true")
      .transform((value) => value === "true"),
  })
  .transform((value) => ({
    language: value.language || "zh-CN",
    skipUnmatched: value["global.tmdb.skipUnmatched"],
  }));

export type GlobalConfig = z.infer<typeof globalConfigSchema>;

export function parseGlobalConfig(params: Record<string, unknown>): GlobalConfig {
  return globalConfigSchema.parse(params);
}

export function parsePage(page?: string | number): number {
  const num = Number(page ?? 1);
  if (!Number.isSafeInteger(num) || num < 1) {
    return 1;
  }
  return num;
}
