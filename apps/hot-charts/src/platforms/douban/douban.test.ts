import { describe, expect, rs, test } from "@rstest/core";
import { initializeFetchAdapter } from "../../libs/fetch";
import { DoubanChartClient, resolveDoubanTagChart } from "./client";
import { DOUBAN_CHART_OPTIONS } from "./index";

const makeSubjectsResponse = (subjects: Array<Record<string, string>>) => ({
  data: { subjects },
  statusCode: 200,
  headers: {},
});

describe("豆瓣榜单", () => {
  test("标签榜选项与默认值", () => {
    expect(DOUBAN_CHART_OPTIONS.length).toBeGreaterThan(0);
    const first = resolveDoubanTagChart(DOUBAN_CHART_OPTIONS[0].value);
    expect(first.type).toBe("movie");
    expect(first.tag.length).toBeGreaterThan(0);
    // 未知值回退到第一项
    expect(resolveDoubanTagChart("movie:不存在")).toBe(resolveDoubanTagChart(DOUBAN_CHART_OPTIONS[0].value));
  });

  test("分类标签榜解析为 douban 卡片", async () => {
    const get = rs.fn().mockResolvedValue(
      makeSubjectsResponse([
        {
          id: "37168181",
          title: "峡湾",
          rate: "8.0",
          cover: "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2935830446.jpg",
          episodes_info: "",
        },
        { id: "36847425", title: "可能的爱", rate: "", cover: "", episodes_info: "12集" },
        { id: "", title: "缺 ID 的条目", rate: "", cover: "", episodes_info: "" },
      ]),
    );
    initializeFetchAdapter({ get, post: rs.fn() });

    const client = new DoubanChartClient();
    const items = await client.fetchTagChart("movie", "热门", 1);

    expect(get).toHaveBeenCalledOnce();
    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({
      id: "37168181",
      type: "douban",
      mediaType: "movie",
      title: "峡湾",
      rating: 8,
      subtitle: "No.1",
    });
    expect(items[1]).toMatchObject({ id: "36847425", type: "douban", subtitle: "12集" });
    expect(items[1].rating).toBeUndefined();
  });

  test("Top250 页码越界返回空数组", async () => {
    const client = new DoubanChartClient();
    expect(await client.fetchTop250(0)).toEqual([]);
    expect(await client.fetchTop250(11)).toEqual([]);
  });
});
