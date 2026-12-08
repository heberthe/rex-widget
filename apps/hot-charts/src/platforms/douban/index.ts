import { resolveChartItems } from "../../core/resolver";
import type { RawChartItem } from "../../core/types";
import { parseGlobalConfig } from "../../libs/config";
import { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";

export const DOUBAN_CHART_OPTIONS: WidgetModuleParamOption[] = DOUBAN_TAG_CHARTS.map((chart) => ({
  title: chart.title,
  value: `${chart.type}:${chart.tag}`,
}));

/**
 * 豆瓣分类标签榜：先尝试 TMDB 匹配（命中后获得完整元数据与详情页），
 * 未命中的条目强制保留为豆瓣卡片（type: url + doubanio 海报），不再被 skipUnmatched 丢弃。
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

  return resolveChartItems(rawItems, { ...config, skipUnmatched: false });
}

/**
 * 豆瓣 Top250：同上，TMDB 命中获得完整元数据，未命中保留豆瓣卡片与海报。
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

  return resolveChartItems(rawItems, { ...config, skipUnmatched: false });
}

export { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";
