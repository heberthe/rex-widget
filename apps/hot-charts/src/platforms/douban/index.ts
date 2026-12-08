import { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";

export const DOUBAN_CHART_OPTIONS: WidgetModuleParamOption[] = DOUBAN_TAG_CHARTS.map((chart) => ({
  title: chart.title,
  value: `${chart.type}:${chart.tag}`,
}));

export async function fetchDoubanTagChartVideoItems(params: { chart?: string; page: number }): Promise<VideoItem[]> {
  const chart = resolveDoubanTagChart(params.chart);
  const client = new DoubanChartClient();
  return client.fetchTagChart(chart.type, chart.tag, params.page);
}

export async function fetchDoubanTop250VideoItems(params: { page: number }): Promise<VideoItem[]> {
  const client = new DoubanChartClient();
  return client.fetchTop250(params.page);
}

export { DOUBAN_TAG_CHARTS, DoubanChartClient, resolveDoubanTagChart } from "./client";
