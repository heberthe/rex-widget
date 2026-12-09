// 必须最先导入：Rex 运行时没有 Text Encoding API，protobuf 加载时就要用。
import "./libs/text-encoding";
import "./libs/fetch";
import { loadStoredFallbackDetail, resolveChartItems } from "./core/resolver";
import { fetchDiscoverChinaVideoItems, fetchTopRatedVideoItems, fetchTrendingVideoItems } from "./core/tmdb";
import type { RawChartItem } from "./core/types";
import { parseGlobalConfig, parsePage } from "./libs/config";
import { BILIBILI_CHANNELS, BILIBILI_CHARTS_BY_CHANNEL, fetchBilibiliChartVideoItems } from "./platforms/bilibili";
import {
  DOUBAN_CHART_OPTIONS,
  DoubanChartClient,
  fetchDoubanTagChartVideoItems,
  fetchDoubanTop250VideoItems,
} from "./platforms/douban";
import { fetchIqiyiChartVideoItems, IQIYI_CHANNELS, IQIYI_CHARTS_BY_CHANNEL } from "./platforms/iqiyi";
import { fetchMgtvChartVideoItems, MGTV_CHANNELS, MGTV_CHARTS_BY_CHANNEL } from "./platforms/mgtv";
import { fetchTencentChartVideoItems, TENCENT_CHANNELS, TENCENT_CHARTS_BY_CHANNEL } from "./platforms/tencent";
import { fetchYoukuChartVideoItems, YOUKU_CHANNELS, YOUKU_CHARTS_BY_CHANNEL } from "./platforms/youku";

if (import.meta.rstest) {
  for (const name of [
    "WidgetMetadata",
    "loadDoubanCharts",
    "loadDoubanTop250",
    "loadTencentCharts",
    "loadIqiyiCharts",
    "loadYoukuCharts",
    "loadMgtvCharts",
    "loadBilibiliCharts",
    "loadTrending",
    "loadTopRated",
    "loadAnimeCharts",
    "loadCarouselVideos",
    "loadDetail",
  ]) {
    if (!(name in globalThis)) {
      Object.defineProperty(globalThis, name, {
        value: undefined,
        writable: true,
        configurable: true,
      });
    }
  }
}

const widgetVersion = (() => {
  if (process.env.NODE_ENV === "production") {
    return process.env.PACKAGE_VERSION || "0.0.1";
  }
  const date = new Date();
  return `0.0.0-${[date.getFullYear(), date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes()]
    .map((item) => item.toString().padStart(2, "0"))
    .join("")}`;
})();

/**
 * 将「频道 × 榜单」两张表拍平成单个静态榜单参数的选项。
 * value 约定为 `<channelKey>|<chartValue>`（chartValue 内部只含 `:`，不含 `|`），
 * 不依赖 0.0.6+ 的 dynamicOptions，兼容 requiredVersion 0.0.1。
 */
function flattenChartOptions<T extends string>(
  channels: readonly { key: T; title: string }[],
  chartsByChannel: Record<T, readonly WidgetModuleParamOption[]>,
): WidgetModuleParamOption[] {
  const options: WidgetModuleParamOption[] = [];
  for (const channel of channels) {
    for (const chart of chartsByChannel[channel.key]) {
      options.push({ title: `${channel.title} · ${chart.title}`, value: `${channel.key}|${chart.value}` });
    }
  }
  return options;
}

function splitChannelChart(value?: string): { channel?: string; chart?: string } {
  const trimmed = String(value ?? "").trim();
  const separatorIndex = trimmed.indexOf("|");
  if (separatorIndex < 0) {
    return {};
  }
  return { channel: trimmed.slice(0, separatorIndex), chart: trimmed.slice(separatorIndex + 1) };
}

const TENCENT_CHART_OPTIONS = flattenChartOptions(TENCENT_CHANNELS, TENCENT_CHARTS_BY_CHANNEL);
const IQIYI_CHART_OPTIONS = flattenChartOptions(IQIYI_CHANNELS, IQIYI_CHARTS_BY_CHANNEL);
const YOUKU_CHART_OPTIONS = flattenChartOptions(YOUKU_CHANNELS, YOUKU_CHARTS_BY_CHANNEL);
const MGTV_CHART_OPTIONS = flattenChartOptions(MGTV_CHANNELS, MGTV_CHARTS_BY_CHANNEL);
const BILIBILI_CHART_OPTIONS = flattenChartOptions(BILIBILI_CHANNELS, BILIBILI_CHARTS_BY_CHANNEL);

const i18n = {
  "zh-Hant": {
    热门榜单: "熱門榜單",
    豆瓣榜单: "豆瓣榜單",
    本周趋势: "本週趨勢",
    本周热门: "本週熱門",
    "豆瓣 Top250": "豆瓣 Top250",
    腾讯视频: "騰訊視頻",
    爱奇艺: "愛奇藝",
    优酷视频: "優酷視頻",
    "芒果 TV": "芒果 TV",
    哔哩哔哩: "嗶哩嗶哩",
    榜单: "排行榜",
    页码: "頁碼",
    语言: "語言",
    全站: "全站",
    电视剧: "電視劇",
    电影: "電影",
    综艺: "綜藝",
    动漫: "動漫",
    番剧: "番劇",
    国创: "國創",
    纪录片: "紀錄片",
    少儿: "少兒",
    "跳过未匹配 TMDB 的条目": "略過未匹配 TMDB 的項目",
    开启: "開啟",
    关闭: "關閉",
  },
  en: {
    热门榜单: "Hot Charts",
    豆瓣榜单: "Douban Charts",
    本周趋势: "Trending",
    本周热门: "This Week",
    "豆瓣 Top250": "Douban Top 250",
    腾讯视频: "Tencent Video",
    爱奇艺: "iQIYI",
    优酷视频: "Youku",
    "芒果 TV": "Mango TV",
    哔哩哔哩: "Bilibili",
    榜单: "Chart",
    页码: "Page",
    语言: "Language",
    全站: "All",
    电视剧: "TV Shows",
    电影: "Movies",
    综艺: "Variety",
    动漫: "Anime",
    番剧: "Anime",
    国创: "Donghua",
    纪录片: "Documentary",
    少儿: "Kids",
    "跳过未匹配 TMDB 的条目": "Skip unmatched TMDB items",
    开启: "On",
    关闭: "Off",
  },
};

WidgetMetadata = {
  id: "baranwang.charts.hot",
  title: process.env.NODE_ENV === "production" ? "热门榜单" : "热门榜单 (测试)",
  description:
    "热门影视榜单聚合插件：豆瓣分类标签榜与 Top250，以及腾讯视频、爱奇艺、优酷视频、芒果 TV、哔哩哔哩的热播榜、热搜榜与题材榜单",
  author: "Baran",
  version: widgetVersion,
  site: "https://github.com/baranwang/rex-widget/tree/main/apps/hot-charts",
  iconurl: "https://fastly.jsdelivr.net/gh/baranwang/rex-widget@main/apps/hot-charts/assets/icon.png",
  requiredVersion: "0.0.1",
  i18n,
  globalParams: [
    {
      name: "language",
      title: "语言",
      type: "language",
    },
    {
      name: "global.tmdb.skipUnmatched",
      title: "跳过未匹配 TMDB 的条目",
      description: "开启后仅展示匹配到 TMDB 的影视条目；关闭后会以平台信息保留未匹配条目",
      value: "true",
      type: "enumeration",
      enumOptions: [
        { title: "开启", value: "true" },
        { title: "关闭", value: "false" },
      ],
    },
  ],
  modules: [
    {
      id: "trending",
      title: "本周趋势",
      subtitle: "TMDB 每日/每周热门趋势榜",
      functionName: "loadTrending",
      cacheDuration: 1800,
      params: [
        {
          name: "time_window",
          title: "时间范围",
          type: "enumeration",
          value: "week",
          enumOptions: [
            { title: "本周", value: "week" },
            { title: "今日", value: "day" },
          ],
        },
      ],
    },
    {
      id: "top-rated",
      title: "综合高分",
      subtitle: "TMDB 高分与豆瓣高分、Top250 综合",
      functionName: "loadTopRated",
      cacheDuration: 1800,
      params: [],
    },
    {
      id: "anime-charts",
      title: "动漫热榜",
      subtitle: "B站国创/番剧、腾讯、爱奇艺、优酷多平台动漫热门聚合",
      functionName: "loadAnimeCharts",
      cacheDuration: 1800,
      params: [
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1",
        },
      ],
    },
    {
      id: "douban",
      title: "豆瓣榜单",
      subtitle: "热门电影/剧集、高分经典与分类题材榜",
      functionName: "loadDoubanCharts",
      cacheDuration: 1800,
      params: [
        {
          name: "chart",
          title: "榜单",
          type: "enumeration",
          value: "movie:热门",
          enumOptions: DOUBAN_CHART_OPTIONS,
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1",
        },
      ],
    },
    {
      id: "douban-top250",
      title: "豆瓣 Top250",
      subtitle: "豆瓣电影 Top250 经典榜单",
      functionName: "loadDoubanTop250",
      cacheDuration: 86400,
      params: [
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1",
        },
      ],
    },
    {
      id: "tencent",
      title: "腾讯视频",
      subtitle: "热播榜、飙升榜、热搜榜与分类榜单",
      functionName: "loadTencentCharts",
      cacheDuration: 1800,
      params: [
        {
          name: "chart",
          title: "榜单",
          type: "enumeration",
          value: "tv|hot_rank:HotPlay",
          enumOptions: TENCENT_CHART_OPTIONS,
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1",
        },
      ],
    },
    {
      id: "iqiyi",
      title: "爱奇艺",
      subtitle: "热播榜、飙升榜、必看榜、高分榜与题材榜",
      functionName: "loadIqiyiCharts",
      cacheDuration: 1800,
      params: [
        {
          name: "chart",
          title: "榜单",
          type: "enumeration",
          value: "tv|0",
          enumOptions: IQIYI_CHART_OPTIONS,
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1",
        },
      ],
    },
    {
      id: "youku",
      title: "优酷视频",
      subtitle: "热度榜、必看榜、畅销榜、热搜榜与分类榜单",
      functionName: "loadYoukuCharts",
      cacheDuration: 1800,
      params: [
        {
          name: "chart",
          title: "榜单",
          type: "enumeration",
          value: "tv|6906",
          enumOptions: YOUKU_CHART_OPTIONS,
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1",
        },
      ],
    },
    {
      id: "mgtv",
      title: "芒果 TV",
      subtitle: "热播榜、王牌节目、最新榜与题材榜单",
      functionName: "loadMgtvCharts",
      cacheDuration: 1800,
      params: [
        {
          name: "chart",
          title: "榜单",
          type: "enumeration",
          value: "tv|pianku:c2:a1:a1:a1",
          enumOptions: MGTV_CHART_OPTIONS,
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1",
        },
      ],
    },
    {
      id: "bilibili",
      title: "哔哩哔哩",
      subtitle: "番剧、国创、电影、剧集、纪录片与综艺热播/高分榜",
      functionName: "loadBilibiliCharts",
      cacheDuration: 1800,
      params: [
        {
          name: "chart",
          title: "榜单",
          type: "enumeration",
          value: "bangumi|rank:3",
          enumOptions: BILIBILI_CHART_OPTIONS,
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1",
        },
      ],
    },
  ],
};

loadDoubanCharts = async (params) => {
  const page = parsePage(params.page);
  return fetchDoubanTagChartVideoItems({ ...params, page });
};

loadTrending = async (params) => {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const timeWindow = params?.time_window === "day" ? "day" : "week";
  // 国产热门限定今年首播/上映，避免 discover 混入往年的老内容
  const dateFrom = `${new Date().getFullYear()}-01-01`;

  // 国际（TMDB 趋势）与国内（TMDB discover 国产热门）并行抓取，任一失败不阻塞另一方
  const [tmdbItems, chinaMovies, chinaTvs] = await Promise.all([
    fetchTrendingVideoItems(timeWindow, config.language).catch(() => [] as VideoItem[]),
    fetchDiscoverChinaVideoItems("movie", config.language, { dateFrom }).catch(() => [] as VideoItem[]),
    fetchDiscoverChinaVideoItems("tv", config.language, { dateFrom }).catch(() => [] as VideoItem[]),
  ]);

  // 去重（discover 结果可能与趋势重叠），先国际后国内
  const seen = new Set<string>();
  const dedup = (item: VideoItem): VideoItem | null => {
    const key = item.type === "tmdb" ? `tmdb:${item.mediaType}:${item.id}` : `${item.type}:${item.id}`;
    if (seen.has(key)) return null;
    seen.add(key);
    return item;
  };
  const international = tmdbItems.map(dedup).filter((item): item is VideoItem => item !== null);
  const domestic = [...chinaMovies, ...chinaTvs].map(dedup).filter((item): item is VideoItem => item !== null);

  // 国际/国内逐条交错混合
  const mixed: VideoItem[] = [];
  let i = 0;
  let j = 0;
  while (mixed.length < 40 && (i < international.length || j < domestic.length)) {
    if (i < international.length) mixed.push(international[i++]);
    if (j < domestic.length) mixed.push(domestic[j++]);
  }

  // 统一按年份过滤（trending 国际池也会混入往年经典片），仅保留今年内容
  const minYear = new Date().getFullYear();
  const output = mixed.filter((item) => {
    if (!item.releaseDate) return true;
    const year = Number(/^(\d{4})/.exec(item.releaseDate)?.[1]);
    return Number.isSafeInteger(year) ? year >= minYear : true;
  });

  // 最多 20 条；banner/fullWidthBackdrop 需要横图，缺 backdrop 的条目用海报兜底
  return output.slice(0, 20).map((item) => ({
    ...item,
    backdropPath: item.backdropPath ?? item.posterPath,
  }));
};

loadTopRated = async (params) => {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);

  // 国际：TMDB 高分榜；国内：TMDB discover 国产高分（带票数门槛防小众刷分）
  const [tmdbMovies, tmdbTvs, chinaMovies, chinaTvs] = await Promise.all([
    fetchTopRatedVideoItems("movie", config.language).catch(() => [] as VideoItem[]),
    fetchTopRatedVideoItems("tv", config.language).catch(() => [] as VideoItem[]),
    fetchDiscoverChinaVideoItems("movie", config.language, { sortBy: "vote_average.desc", minVoteCount: 200 }).catch(
      () => [] as VideoItem[],
    ),
    fetchDiscoverChinaVideoItems("tv", config.language, { sortBy: "vote_average.desc", minVoteCount: 100 }).catch(
      () => [] as VideoItem[],
    ),
  ]);

  // 国际池：高分电影/剧集交替；国内池：国产高分电影/剧集交替
  const interleave = (a: VideoItem[], b: VideoItem[]): VideoItem[] => {
    const out: VideoItem[] = [];
    for (let k = 0; k < Math.max(a.length, b.length); k++) {
      if (k < a.length) out.push(a[k]);
      if (k < b.length) out.push(b[k]);
    }
    return out;
  };
  const international = interleave(tmdbMovies, tmdbTvs);
  const domestic = interleave(chinaMovies, chinaTvs);

  const seen = new Set<string>();
  const dedup = (item: VideoItem): VideoItem | null => {
    const key = item.type === "tmdb" ? `tmdb:${item.mediaType}:${item.id}` : `${item.type}:${item.id}`;
    if (seen.has(key)) return null;
    seen.add(key);
    return item;
  };
  const intlUnique = international.map(dedup).filter((item): item is VideoItem => item !== null);
  const domUnique = domestic.map(dedup).filter((item): item is VideoItem => item !== null);

  // 国际/国内逐条交错混合
  const output: VideoItem[] = [];
  let i = 0;
  let j = 0;
  while (output.length < 40 && (i < intlUnique.length || j < domUnique.length)) {
    if (i < intlUnique.length) output.push(intlUnique[i++]);
    if (j < domUnique.length) output.push(domUnique[j++]);
  }

  return output.map((item) => ({
    ...item,
    backdropPath: item.backdropPath ?? item.posterPath,
  }));
};

loadDoubanTop250 = async (params) => {
  const page = parsePage(params.page);
  return fetchDoubanTop250VideoItems({ ...params, page });
};

loadTencentCharts = async (params) => {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const page = parsePage(params.page);
  const { channel, chart } = splitChannelChart(params.chart);
  return fetchTencentChartVideoItems({ channel, chart, page }, config);
};

loadIqiyiCharts = async (params) => {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const page = parsePage(params.page);
  const { channel, chart } = splitChannelChart(params.chart);
  return fetchIqiyiChartVideoItems({ channel, chart, page }, config);
};

loadYoukuCharts = async (params) => {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const page = parsePage(params.page);
  const { channel, chart } = splitChannelChart(params.chart);
  return fetchYoukuChartVideoItems({ channel, chart, page }, config);
};

loadMgtvCharts = async (params) => {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const page = parsePage(params.page);
  const { channel, chart } = splitChannelChart(params.chart);
  return fetchMgtvChartVideoItems({ channel, chart, page }, config);
};

loadBilibiliCharts = async (params) => {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const page = parsePage(params.page);
  const { channel, chart } = splitChannelChart(params.chart);
  return fetchBilibiliChartVideoItems({ channel, chart, page }, config);
};

/** 多平台动漫热门聚合：B站国创/番剧 + 腾讯 + 爱奇艺 + 优酷，交错合并，仅保留 TMDB 命中条目。 */
loadAnimeCharts = async (params) => {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const page = parsePage(params.page);

  const sources = await Promise.all([
    fetchBilibiliChartVideoItems({ channel: "guochuang", chart: "rank:3", page }, config).catch(
      () => [] as VideoItem[],
    ),
    fetchTencentChartVideoItems({ channel: "cartoon", chart: "hot_rank:HotPlay", page }, config).catch(
      () => [] as VideoItem[],
    ),
    fetchIqiyiChartVideoItems({ channel: "cartoon", chart: "0", page }, config).catch(() => [] as VideoItem[]),
    fetchYoukuChartVideoItems({ channel: "cartoon", chart: "6942", page }, config).catch(() => [] as VideoItem[]),
    fetchBilibiliChartVideoItems({ channel: "bangumi", chart: "rank:3", page }, config).catch(() => [] as VideoItem[]),
  ]);

  // 按 TMDB ID 去重后多路交错（国内平台在前，B站番剧殿后）
  const seen = new Set<string>();
  const dedup = (item: VideoItem): VideoItem | null => {
    const key = item.type === "tmdb" ? `tmdb:${item.mediaType}:${item.id}` : `${item.type}:${item.id}`;
    if (seen.has(key)) return null;
    seen.add(key);
    return item;
  };
  const pools = sources
    .map((list) => list.map(dedup).filter((item): item is VideoItem => item !== null))
    .filter((list) => list.length > 0);

  const output: VideoItem[] = [];
  let exhausted = false;
  while (output.length < 30 && !exhausted) {
    exhausted = true;
    for (const pool of pools) {
      if (pool.length > 0) {
        output.push(pool.shift()!);
        exhausted = false;
        if (output.length >= 30) break;
      }
    }
  }

  return output.map((item) => ({
    ...item,
    backdropPath: item.backdropPath ?? item.posterPath,
  }));
};

loadCarouselVideos = async (params) => {
  const config = parseGlobalConfig(params as unknown as Record<string, unknown>);
  const client = new DoubanChartClient();

  // Fetch "热门" (hot) and "最新" (latest) movie charts
  const [hotItems, latestItems] = await Promise.all([
    client.fetchTagChart("movie", "热门", 1),
    client.fetchTagChart("movie", "最新", 1),
  ]);

  // Combine and deduplicate by title
  const seen = new Set<string>();
  const uniqueItems: VideoItem[] = [];
  for (const item of [...hotItems, ...latestItems]) {
    const key = item.title.trim();
    if (!seen.has(key)) {
      seen.add(key);
      uniqueItems.push(item);
    }
  }

  // TMDB resolution: matched items get rich metadata (title, backdrop, rating, description)
  const rawChartItems: RawChartItem[] = uniqueItems.map((item) => ({
    platform: "douban",
    nativeId: item.id,
    title: item.title,
    subtitle: item.subtitle,
    mediaType: "movie",
    rating: item.rating,
    posterUrl: item.posterPath ?? item.coverUrl,
  }));

  const resolved = await resolveChartItems(rawChartItems, { ...config, skipUnmatched: false });

  // Sort by rating, take top 20; ensure backdropPath exists for the fullWidthBackdrop carousel
  return resolved
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, 20)
    .map((item) => ({
      ...item,
      backdropPath: item.backdropPath ?? item.posterPath,
    }));
};

loadDetail = async (link) => {
  const cached = await loadStoredFallbackDetail(link);
  return cached ?? [];
};

if (import.meta.rstest) {
  const { expect, test } = import.meta.rstest;

  test("registers widget metadata and entrypoints", () => {
    expect(WidgetMetadata.id).toBe("baranwang.charts.hot");
    expect(WidgetMetadata.requiredVersion).toBe("0.0.1");
    expect(typeof loadDoubanCharts).toBe("function");
    expect(typeof loadDoubanTop250).toBe("function");
    expect(typeof loadTencentCharts).toBe("function");
    expect(typeof loadIqiyiCharts).toBe("function");
    expect(typeof loadYoukuCharts).toBe("function");
    expect(typeof loadMgtvCharts).toBe("function");
    expect(typeof loadBilibiliCharts).toBe("function");
    expect(typeof loadTrending).toBe("function");
    expect(typeof loadTopRated).toBe("function");
    expect(typeof loadAnimeCharts).toBe("function");
    expect(typeof loadCarouselVideos).toBe("function");
    expect(typeof loadDetail).toBe("function");
  });

  test("flattened chart options encode channel and chart", () => {
    const tencent = WidgetMetadata.modules?.find((module) => module.id === "tencent");
    const chartParam = tencent?.params?.find((param) => param.name === "chart");
    expect(chartParam?.enumOptions?.length).toBeGreaterThan(0);
    for (const option of chartParam?.enumOptions ?? []) {
      expect(option.value).toMatch(/^[a-z]+\|/);
    }
    expect(chartParam?.value).toBe("tv|hot_rank:HotPlay");
  });

  test("douban module defaults to hot movies", () => {
    const douban = WidgetMetadata.modules?.find((module) => module.id === "douban");
    const chartParam = douban?.params?.find((param) => param.name === "chart");
    expect(chartParam?.value).toBe("movie:热门");
    expect(chartParam?.enumOptions?.length).toBeGreaterThanOrEqual(19);
  });
}
