import { resolveChartItems } from "../../core/resolver";
import type { RawChartItem } from "../../core/types";
import { parseGlobalConfig } from "../../libs/config";
import { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";

export const DOUBAN_CHART_OPTIONS: WidgetModuleParamOption[] = DOUBAN_TAG_CHARTS.map((chart) => ({
  title: chart.title,
  value: `${chart.type}:${chart.tag}`,
}));

export async function fetchDoubanTagChartVideoItems(params: { chart?: string; page: number }): Promise<VideoItem[]> {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const chart = resolveDoubanTagChart(params.chart);
  const client = new DoubanChartClient();
  const rawItems = await client.fetchTagChart(chart.type, chart.tag, params.page);

  const rawChartItems: RawChartItem[] = rawItems.map((item) => ({
    platform: "douban",
    nativeId: item.id,
    title: item.title,
    subtitle: item.subtitle,
    mediaType: chart.type === "movie" ? "movie" : "tv",
    posterUrl: item.posterPath ?? item.coverUrl,
    rating: item.rating,
  }));

  return resolveChartItems(rawChartItems, config);
}

export async function fetchDoubanTop250VideoItems(params: { page: number }): Promise<VideoItem[]> {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const client = new DoubanChartClient();
  const rawItems = await client.fetchTop250(params.page);

  const rawChartItems: RawChartItem[] = rawItems.map((item) => ({
    platform: "douban",
    nativeId: item.id,
    title: item.title,
    subtitle: item.subtitle,
    description: item.description,
    mediaType: "movie",
    posterUrl: item.posterPath ?? item.coverUrl,
    rating: item.rating,
  }));

  return resolveChartItems(rawChartItems, config);
}

export { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";
