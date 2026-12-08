import { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";

export const DOUBAN_CHART_OPTIONS: WidgetModuleParamOption[] = DOUBAN_TAG_CHARTS.map((chart) => ({
  title: chart.title,
  value: `${chart.type}:${chart.tag}`,
}));

/**
 * 豆瓣分类标签榜：直接从 doubanio.com 返回 VideoItem，保留原图 URL，
 * 不经过 TMDB 匹配（TMDB 精确标题匹配太严格，会导致大量豆瓣条目丢失海报）。
 */
export async function fetchDoubanTagChartVideoItems(params: { chart?: string; page: number }): Promise<VideoItem[]> {
  const chart = resolveDoubanTagChart(params.chart);
  const client = new DoubanChartClient();
  return client.fetchTagChart(chart.type, chart.tag, params.page);
}

/**
 * 豆瓣 Top250：直接从 doubanio.com 返回 VideoItem，保留原图 URL。
 */
export async function fetchDoubanTop250VideoItems(params: { page: number }): Promise<VideoItem[]> {
  const client = new DoubanChartClient();
  return client.fetchTop250(params.page);
}

export { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";
