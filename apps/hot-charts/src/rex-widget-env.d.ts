/// <reference types='@rexnow/libs/env' />
declare namespace BaranwangChartsHot {
  interface GlobalParams {
    /** 语言 */
    language: string;
    /**
     * 跳过未匹配 TMDB 的条目
     * @description 开启后仅展示匹配到 TMDB 的影视条目；关闭后会以平台信息保留未匹配条目
     * @default 'true'
     */
    "global.tmdb.skipUnmatched": "true" | "false";
  }
}

//#region douban
/** Params of 豆瓣榜单 */
interface LoadDoubanChartsParams extends BaranwangChartsHot.GlobalParams, VideoListParams {
  /**
   * 榜单
   * @default 'movie:热门'
   */
  chart:
    | "movie:热门"
    | "movie:最新"
    | "movie:经典"
    | "movie:豆瓣高分"
    | "movie:冷门佳片"
    | "movie:华语"
    | "movie:欧美"
    | "movie:日本"
    | "movie:韩国"
    | "tv:热门"
    | "tv:国产剧"
    | "tv:美剧"
    | "tv:英剧"
    | "tv:日剧"
    | "tv:韩剧"
    | "tv:港剧"
    | "tv:日本动画"
    | "tv:综艺"
    | "tv:纪录片";
  /**
   * 页码
   * @default '1'
   */
  page: string;
}

/** Return Type of 豆瓣榜单 */
interface LoadDoubanChartsReturnType extends Array<VideoItem> {}

/**
 * 豆瓣榜单
 * @description 热门电影/剧集、高分经典与分类题材榜
 */
declare let loadDoubanCharts: (
  params: LoadDoubanChartsParams,
) => LoadDoubanChartsReturnType | Promise<LoadDoubanChartsReturnType>;
//#endregion douban

//#region douban-top250
/** Params of 豆瓣 Top250 */
interface LoadDoubanTop250Params extends BaranwangChartsHot.GlobalParams, VideoListParams {
  /**
   * 页码
   * @default '1'
   */
  page: string;
}

/** Return Type of 豆瓣 Top250 */
interface LoadDoubanTop250ReturnType extends Array<VideoItem> {}

/**
 * 豆瓣 Top250
 * @description 豆瓣电影 Top250 经典榜单
 */
declare let loadDoubanTop250: (
  params: LoadDoubanTop250Params,
) => LoadDoubanTop250ReturnType | Promise<LoadDoubanTop250ReturnType>;
//#endregion douban-top250

//#region tencent
/** Params of 腾讯视频 */
interface LoadTencentChartsParams extends BaranwangChartsHot.GlobalParams, VideoListParams {
  /**
   * 榜单
   * @default 'tv|hot_rank:HotPlay'
   */
  chart:
    | "all|hotsearch:0"
    | "tv|hot_rank:HotPlay"
    | "tv|hot_rank:Soar"
    | "tv|hot_rank:HotSearch"
    | "tv|hot_rank:WatchNtimes"
    | "tv|hot_rank:FemaleLike"
    | "tv|hot_rank:MaleLike"
    | "tv|tab:coming_soon"
    | "movie|hot_rank:HotPlay"
    | "movie|hotsearch:1"
    | "movie|tab:new_film"
    | "movie|tab:high_score"
    | "movie|tab:free_film"
    | "movie|tab:coming_soon"
    | "variety|hot_rank:HotPlay"
    | "variety|hot_rank:Soar"
    | "variety|hot_rank:HotSearch"
    | "variety|hot_rank:Game"
    | "variety|hot_rank:Emotion"
    | "variety|hot_rank:Music"
    | "variety|hot_rank:Comedy"
    | "variety|hot_rank:Talkshow"
    | "variety|tab:coming_soon"
    | "cartoon|hot_rank:HotPlay"
    | "cartoon|hotsearch:3"
    | "cartoon|tab:coming_soon"
    | "doco|hot_rank:HotPlay"
    | "doco|hotsearch:9"
    | "doco|tab:recent"
    | "doco|rec:豆瓣高分"
    | "doco|rec:腾讯出品"
    | "doco|rec:央视"
    | "doco|rec:BBC"
    | "doco|rec:国家地理"
    | "child|hot_rank:HotPlay"
    | "child|hotsearch:106";
  /**
   * 页码
   * @default '1'
   */
  page: string;
}

/** Return Type of 腾讯视频 */
interface LoadTencentChartsReturnType extends Array<VideoItem> {}

/**
 * 腾讯视频
 * @description 热播榜、飙升榜、热搜榜与分类榜单
 */
declare let loadTencentCharts: (
  params: LoadTencentChartsParams,
) => LoadTencentChartsReturnType | Promise<LoadTencentChartsReturnType>;
//#endregion tencent

//#region iqiyi
/** Params of 爱奇艺 */
interface LoadIqiyiChartsParams extends BaranwangChartsHot.GlobalParams, VideoListParams {
  /**
   * 榜单
   * @default 'tv|0'
   */
  chart:
    | "all|0"
    | "all|-1"
    | "all|-10"
    | "all|-6"
    | "all|-18"
    | "all|-8"
    | "all|-21"
    | "tv|0"
    | "tv|-1"
    | "tv|-6"
    | "tv|-4"
    | "tv|-18"
    | "tv|-8"
    | "tv|-21"
    | "tv|8014138172289033"
    | "tv|5836257895783433"
    | "tv|4560012032092733"
    | "tv|4087536347797533"
    | "tv|2702998094667233"
    | "tv|3986463450987233"
    | "tv|2375714428805633"
    | "tv|7245663290192433"
    | "tv|3842875764248933"
    | "tv|2971723653646733"
    | "movie|0"
    | "movie|-1"
    | "movie|-10"
    | "movie|-6"
    | "movie|-4"
    | "movie|-18"
    | "movie|-22"
    | "movie|-23"
    | "movie|-16"
    | "movie|-21"
    | "movie|7086834452347833"
    | "movie|2771984357569433"
    | "movie|5836257895783433"
    | "movie|3842875764248933"
    | "movie|8035796650176933"
    | "movie|8201844980650933"
    | "movie|4705204050526533"
    | "movie|2375714428805633"
    | "movie|8902937931540733"
    | "movie|7128547076428333"
    | "variety|0"
    | "variety|-1"
    | "variety|-6"
    | "variety|-4"
    | "variety|7220796148913633"
    | "variety|4749323172149933"
    | "variety|1733179584798033"
    | "variety|5844279554260833"
    | "variety|2709415421448933"
    | "variety|4529529729880233"
    | "variety|1295197031954033"
    | "variety|1026471472974333"
    | "variety|7119723252103433"
    | "variety|8540358968380133"
    | "cartoon|0"
    | "cartoon|-1"
    | "cartoon|-10"
    | "cartoon|8052642132978633"
    | "cartoon|6234934322090433"
    | "cartoon|-6"
    | "cartoon|-4"
    | "cartoon|-18"
    | "cartoon|-8"
    | "cartoon|1521407801005233"
    | "cartoon|8035796650176933"
    | "cartoon|7086834452347833"
    | "cartoon|7174270529747233"
    | "cartoon|1843878471780633"
    | "cartoon|5354958387163433"
    | "cartoon|1708312443519433"
    | "cartoon|4022560914133933"
    | "cartoon|7226411309847633"
    | "cartoon|5139977939979833"
    | "doco|0"
    | "doco|-1"
    | "doco|-4"
    | "doco|7692469667361233"
    | "doco|3254086032037333"
    | "doco|5384638523528433"
    | "doco|5641331594792433"
    | "doco|8868444800089633"
    | "doco|5083826330640833"
    | "doco|4868043717609733"
    | "child|0"
    | "child|-1"
    | "child|-4"
    | "child|7418128947447833"
    | "child|4633009124233433"
    | "child|3822019452208733"
    | "child|2475985159768133"
    | "child|3087235535715533";
  /**
   * 页码
   * @default '1'
   */
  page: string;
}

/** Return Type of 爱奇艺 */
interface LoadIqiyiChartsReturnType extends Array<VideoItem> {}

/**
 * 爱奇艺
 * @description 热播榜、飙升榜、必看榜、高分榜与题材榜
 */
declare let loadIqiyiCharts: (
  params: LoadIqiyiChartsParams,
) => LoadIqiyiChartsReturnType | Promise<LoadIqiyiChartsReturnType>;
//#endregion iqiyi

//#region youku
/** Params of 优酷视频 */
interface LoadYoukuChartsParams extends BaranwangChartsHot.GlobalParams, VideoListParams {
  /**
   * 榜单
   * @default 'tv|6906'
   */
  chart:
    | "all|6912"
    | "all|10469"
    | "tv|6906"
    | "tv|10390"
    | "tv|10423"
    | "tv|10422"
    | "tv|10470"
    | "tv|9806"
    | "tv|6983"
    | "tv|9053"
    | "tv|6992"
    | "tv|792"
    | "movie|6905"
    | "movie|10389"
    | "movie|10419"
    | "movie|10472"
    | "variety|6929"
    | "variety|10471"
    | "variety|10055"
    | "variety|9057"
    | "variety|350"
    | "variety|6933"
    | "variety|7637"
    | "variety|7636"
    | "variety|7638"
    | "variety|10379"
    | "cartoon|6938"
    | "cartoon|10468"
    | "cartoon|10460"
    | "cartoon|10473"
    | "cartoon|6943"
    | "cartoon|6942"
    | "cartoon|6941"
    | "cartoon|375"
    | "doco|6899"
    | "doco|6920"
    | "child|6900"
    | "child|10393"
    | "child|10474";
  /**
   * 页码
   * @default '1'
   */
  page: string;
}

/** Return Type of 优酷视频 */
interface LoadYoukuChartsReturnType extends Array<VideoItem> {}

/**
 * 优酷视频
 * @description 热度榜、必看榜、畅销榜、热搜榜与分类榜单
 */
declare let loadYoukuCharts: (
  params: LoadYoukuChartsParams,
) => LoadYoukuChartsReturnType | Promise<LoadYoukuChartsReturnType>;
//#endregion youku

//#region mgtv
/** Params of 芒果 TV */
interface LoadMgtvChartsParams extends BaranwangChartsHot.GlobalParams, VideoListParams {
  /**
   * 榜单
   * @default 'tv|pianku:c2:a1:a1:a1'
   */
  chart:
    | "tv|pianku:c2:a1:a1:a1"
    | "tv|dc:4:热播剧集"
    | "tv|pianku:c1:a1:a1:a1"
    | "tv|pianku:c2:a1:b1:a1"
    | "tv|pianku:c2:3094:a1:a1"
    | "tv|pianku:c2:3093:a1:a1"
    | "tv|pianku:c2:148:a1:a1"
    | "tv|pianku:c2:3002:a1:a1"
    | "tv|pianku:c2:3003:a1:a1"
    | "tv|pianku:c2:3092:a1:a1"
    | "tv|pianku:c2:3007:a1:a1"
    | "tv|pianku:c2:3090:a1:a1"
    | "variety|pianku:c2:a1:a1:a1"
    | "variety|dc:6:王牌节目"
    | "variety|pianku:c1:a1:a1:a1"
    | "variety|pianku:c2:a1:b1:a1"
    | "variety|pianku:c2:3075:a1:a1"
    | "variety|pianku:c2:8:a1:a1"
    | "variety|pianku:c2:9:a1:a1"
    | "variety|pianku:c2:7:a1:a1"
    | "variety|pianku:c2:170:a1:a1"
    | "variety|pianku:c2:3143:a1:a1"
    | "movie|pianku:c2:a1:a1:a1"
    | "movie|pianku:c1:a1:a1:a1"
    | "movie|pianku:c2:a1:a1:182"
    | "movie|pianku:c2:a1:a1:183"
    | "movie|pianku:c2:a1:b1:a1"
    | "movie|pianku:c2:175:a1:a1"
    | "movie|pianku:c2:176:a1:a1"
    | "movie|pianku:c2:3028:a1:a1"
    | "movie|pianku:c2:178:a1:a1"
    | "movie|pianku:c2:3027:a1:a1"
    | "movie|pianku:c2:39:a1:a1"
    | "cartoon|pianku:c2:a1:a1:a1"
    | "cartoon|pianku:c1:a1:a1:a1"
    | "cartoon|pianku:c2:a1:a1:57"
    | "cartoon|pianku:c2:a1:a1:165"
    | "cartoon|pianku:c2:84:a1:a1"
    | "cartoon|pianku:c2:87:a1:a1"
    | "cartoon|pianku:c2:3150:a1:a1"
    | "cartoon|pianku:c2:62:a1:a1"
    | "cartoon|pianku:c2:64:a1:a1"
    | "cartoon|pianku:c2:195:a1:a1"
    | "doco|pianku:c2:a1:a1:a1"
    | "doco|pianku:c1:a1:a1:a1"
    | "doco|pianku:c2:98:a1:a1"
    | "doco|pianku:c2:100:a1:a1"
    | "doco|pianku:c2:97:a1:a1"
    | "doco|pianku:c2:99:a1:a1"
    | "doco|pianku:c2:3147:a1:a1"
    | "doco|pianku:c2:3148:a1:a1"
    | "child|pianku:c2:a1:a1:a1"
    | "child|pianku:c1:a1:a1:a1"
    | "child|pianku:c2:87:a1:a1"
    | "child|pianku:c2:83:a1:a1"
    | "child|pianku:c2:3103:a1:a1"
    | "child|pianku:c2:3104:a1:a1"
    | "child|pianku:c2:184:a1:a1"
    | "child|pianku:c2:95:a1:a1";
  /**
   * 页码
   * @default '1'
   */
  page: string;
}

/** Return Type of 芒果 TV */
interface LoadMgtvChartsReturnType extends Array<VideoItem> {}

/**
 * 芒果 TV
 * @description 热播榜、王牌节目、最新榜与题材榜单
 */
declare let loadMgtvCharts: (
  params: LoadMgtvChartsParams,
) => LoadMgtvChartsReturnType | Promise<LoadMgtvChartsReturnType>;
//#endregion mgtv

//#region bilibili
/** Params of 哔哩哔哩 */
interface LoadBilibiliChartsParams extends BaranwangChartsHot.GlobalParams, VideoListParams {
  /**
   * 榜单
   * @default 'bangumi|rank:3'
   */
  chart:
    | "bangumi|rank:3"
    | "bangumi|rank:7"
    | "bangumi|index:3"
    | "bangumi|index:2"
    | "bangumi|index:4"
    | "bangumi|index:1"
    | "bangumi|index:5"
    | "bangumi|index:0"
    | "guochuang|rank:3"
    | "guochuang|rank:7"
    | "guochuang|index:3"
    | "guochuang|index:2"
    | "guochuang|index:4"
    | "guochuang|index:1"
    | "guochuang|index:5"
    | "guochuang|index:0"
    | "movie|rank:3"
    | "movie|rank:7"
    | "movie|index:2"
    | "movie|index:4"
    | "movie|index:1"
    | "movie|index:6"
    | "movie|index:3"
    | "tv|rank:3"
    | "tv|rank:7"
    | "tv|index:3"
    | "tv|index:2"
    | "tv|index:4"
    | "tv|index:1"
    | "tv|index:6"
    | "tv|index:0"
    | "doco|rank:3"
    | "doco|rank:7"
    | "doco|index:2"
    | "doco|index:3"
    | "doco|index:4"
    | "doco|index:1"
    | "doco|index:6"
    | "doco|index:0"
    | "variety|rank:3"
    | "variety|rank:7"
    | "variety|index:2"
    | "variety|index:3"
    | "variety|index:4"
    | "variety|index:1"
    | "variety|index:0";
  /**
   * 页码
   * @default '1'
   */
  page: string;
}

/** Return Type of 哔哩哔哩 */
interface LoadBilibiliChartsReturnType extends Array<VideoItem> {}

/**
 * 哔哩哔哩
 * @description 番剧、国创、电影、剧集、纪录片与综艺热播/高分榜
 */
declare let loadBilibiliCharts: (
  params: LoadBilibiliChartsParams,
) => LoadBilibiliChartsReturnType | Promise<LoadBilibiliChartsReturnType>;
//#endregion bilibili
