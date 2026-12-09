import { resolveChartItems } from "../../core/resolver";
import type { RawChartItem } from "../../core/types";
import { parseGlobalConfig } from "../../libs/config";
import { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";

export const DOUBAN_CHART_OPTIONS: WidgetModuleParamOption[] = DOUBAN_TAG_CHARTS.map((chart) => ({
  title: chart.title,
  value: `${chart.type}:${chart.tag}`,
}));

/**
 * 豆瓣分类标签榜：走 TMDB 匹配（命中的获得完整元数据与详情页），
 * 未命中的条目遵循全局 skipUnmatched 配置（默认丢弃，即仅展示匹配到 TMDB 的条目）。
 */
export async function fetchDoubanTagChartVideoItems(params: { chart?: string; page: number }): Promise<VideoItem[]> {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const chart = resolveDoubanTagChart(params.chart);
  const client = new DoubanChartClient();
  const subjects = await client.fetchTagChart(chart.type, chart.tag, params.page);

  const rawItems: RawChartItem[] = subjects.map((item) => ({
    platform: "douban",
    nativeId: item.id,
    title: item.title,
    subtitle: item.subtitle,
    description: item.description,
    mediaType: chart.type === "movie" ? "movie" : "tv",
    rating: item.rating,
    posterUrl: item.posterPath ?? item.coverUrl,
  }));

  return resolveChartItems(rawItems, config);
}

/**
 * 豆瓣 Top250：同上，仅展示匹配到 TMDB 的条目。
 */
export async function fetchDoubanTop250VideoItems(params: { page: number }): Promise<VideoItem[]> {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const client = new DoubanChartClient();
  const subjects = await client.fetchTop250(params.page);

  const rawItems: RawChartItem[] = subjects.map((item) => ({
    platform: "douban",
    nativeId: item.id,
    title: item.title,
    subtitle: item.subtitle,
    description: item.description,
    mediaType: "movie",
    rating: item.rating,
    posterUrl: item.posterPath ?? item.coverUrl,
  }));

  return resolveChartItems(rawItems, config);
}

export { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";
