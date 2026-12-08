import { WidgetAdaptor } from "@rexnow/libs/widget-adaptor";
import { rs } from "@rstest/core";

rs.stubGlobal("Widget", WidgetAdaptor);
for (const name of [
  "WidgetMetadata",
  "loadDoubanCharts",
  "loadDoubanTop250",
  "loadTencentCharts",
  "loadIqiyiCharts",
  "loadYoukuCharts",
  "loadMgtvCharts",
  "loadBilibiliCharts",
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
