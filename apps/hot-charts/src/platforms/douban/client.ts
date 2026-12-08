import { Fetch } from "../../libs/fetch";
import { storage, TTL_30_MINUTES } from "../../libs/storage";
import { z } from "../../libs/zod";

const SEARCH_SUBJECTS_URL = "https://movie.douban.com/j/search_subjects";
const TOP250_URL = "https://movie.douban.com/top250";

const DEFAULT_HEADERS = {
  Accept: "application/json, text/plain, */*",
  "Accept-Language": "zh-CN,zh;q=0.9",
  Referer: "https://movie.douban.com/",
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
};

const TAG_PAGE_SIZE = 20;
const TOP250_PAGE_SIZE = 25;
const TOP250_TOTAL_PAGES = 10;

export type DoubanChartType = "movie" | "tv";

export interface DoubanTagConfig {
  type: DoubanChartType;
  tag: string;
  title: string;
}

/** 豆瓣分类标签榜（movie.douban.com 探索页数据源）。 */
export const DOUBAN_TAG_CHARTS: readonly DoubanTagConfig[] = [
  { type: "movie", tag: "热门", title: "热门电影" },
  { type: "movie", tag: "最新", title: "最新电影" },
  { type: "movie", tag: "经典", title: "经典电影" },
  { type: "movie", tag: "豆瓣高分", title: "高分电影" },
  { type: "movie", tag: "冷门佳片", title: "冷门佳片" },
  { type: "movie", tag: "华语", title: "华语电影" },
  { type: "movie", tag: "欧美", title: "欧美电影" },
  { type: "movie", tag: "日本", title: "日本电影" },
  { type: "movie", tag: "韩国", title: "韩国电影" },
  { type: "tv", tag: "热门", title: "热门剧集" },
  { type: "tv", tag: "国产剧", title: "国产剧" },
  { type: "tv", tag: "美剧", title: "美剧" },
  { type: "tv", tag: "英剧", title: "英剧" },
  { type: "tv", tag: "日剧", title: "日剧" },
  { type: "tv", tag: "韩剧", title: "韩剧" },
  { type: "tv", tag: "港剧", title: "港剧" },
  { type: "tv", tag: "日本动画", title: "日本动画" },
  { type: "tv", tag: "综艺", title: "综艺" },
  { type: "tv", tag: "纪录片", title: "纪录片" },
] as const;

const DOUBAN_TAG_MAP = new Map<string, DoubanTagConfig>(
  DOUBAN_TAG_CHARTS.map((chart) => [`${chart.type}:${chart.tag}`, chart]),
);

export function resolveDoubanTagChart(value?: string): DoubanTagConfig {
  return DOUBAN_TAG_MAP.get(String(value ?? "").trim()) ?? DOUBAN_TAG_CHARTS[0];
}

const searchSubjectsResponseSchema = z.object({
  subjects: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        rate: z.string().catch(""),
        url: z.string().catch(""),
        cover: z.string().catch(""),
        episodes_info: z.string().catch(""),
      }),
    )
    .default([]),
});

function subjectToVideoItem(
  subject: z.infer<typeof searchSubjectsResponseSchema>["subjects"][number],
  type: DoubanChartType,
  rank: number,
): VideoItem | null {
  const nativeId = subject.id.trim();
  const title = subject.title.trim();
  if (!nativeId || !title) return null;

  const rating = Number(subject.rate);
  const episodes = subject.episodes_info.trim();

  return {
    id: nativeId,
    type: "douban",
    mediaType: type === "movie" ? "movie" : "tv",
    title,
    ...(episodes ? { subtitle: episodes } : rank > 0 ? { subtitle: `No.${rank}` } : {}),
    ...(subject.cover ? { posterPath: subject.cover, coverUrl: subject.cover } : {}),
    ...(Number.isFinite(rating) && rating > 0 ? { rating: Number(rating.toFixed(1)) } : {}),
  };
}

export class DoubanChartClient {
  private readonly fetch = new Fetch({ headers: DEFAULT_HEADERS });

  /** 抓取豆瓣分类标签榜（search_subjects 接口，每页 20 条）。 */
  async fetchTagChart(type: DoubanChartType, tag: string, page: number): Promise<VideoItem[]> {
    const response = await this.fetch.get(
      SEARCH_SUBJECTS_URL,
      {
        params: {
          type,
          tag,
          sort: "recommend",
          page_limit: TAG_PAGE_SIZE,
          page_start: (page - 1) * TAG_PAGE_SIZE,
        },
      },
      {
        schema: searchSubjectsResponseSchema,
        successStatus: [200],
        cache: {
          cacheKey: `charts:douban:tag:${type}:${tag}:${page}`,
          ttl: TTL_30_MINUTES,
        },
      },
    );

    return (response.data?.subjects ?? [])
      .map((subject, index) => subjectToVideoItem(subject, type, (page - 1) * TAG_PAGE_SIZE + index + 1))
      .filter((item): item is VideoItem => item !== null);
  }

  /** 抓取豆瓣 Top250 榜单（HTML 页面解析，每页 25 条，共 10 页）。 */
  async fetchTop250(page: number): Promise<VideoItem[]> {
    if (page < 1 || page > TOP250_TOTAL_PAGES) return [];

    const start = (page - 1) * TOP250_PAGE_SIZE;
    const cacheKey = `charts:douban:top250:${page}`;
    const cached = await storage.getJson<VideoItem[]>(cacheKey);
    if (cached) return cached;

    const response = await Widget.http.get(`${TOP250_URL}?start=${start}`, {
      headers: DEFAULT_HEADERS,
    });

    const html = typeof response.data === "string" ? response.data : "";
    const $ = Widget.html.load(html);
    const items: VideoItem[] = [];

    $("ol.grid_view > li").each((index, element) => {
      const item = $(element);
      const link = item.find("a").attr("href") ?? "";
      const nativeId = /subject\/(\d+)/.exec(link)?.[1] ?? "";
      const title = item.find(".title").first().text().trim();
      if (!nativeId || !title) return;

      const cover = item.find("img").attr("src")?.trim() ?? "";
      const rating = Number(item.find(".rating_num").text().trim());
      const info = item.find(".bd p").first().text();
      const year = /(\d{4})/.exec(info)?.[1] ?? "";
      const quote = item.find(".inq").text().trim();

      items.push({
        id: nativeId,
        type: "douban",
        mediaType: "movie",
        title,
        subtitle: `No.${start + index + 1}${year ? ` · ${year}` : ""}`,
        ...(cover ? { posterPath: cover, coverUrl: cover } : {}),
        ...(Number.isFinite(rating) && rating > 0 ? { rating } : {}),
        ...(quote ? { description: quote } : {}),
      });
    });

    storage.setJson(cacheKey, items, { ttl: TTL_30_MINUTES });
    return items;
  }
}
