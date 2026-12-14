// 枯昼运营后台静态数据（占位，后续可接 GitHub API / skydata 接口实时拉取）
export const SITE = {
  name: "枯昼",
  en: "shiguang-box",
  operator: "KIYA",
  version: "v220",
  url: "https://hly-0601.github.io/shiguang-box/",
  repo: "https://github.com/HLY-0601/shiguang-box",
}

export const MODULES = [
  "account","bingo","calendar","calendar-sub","changelog","cn-events","companion","coord-diary","creations","daily-check","daily-quest","data-transfer","emote","event-shop","friends","friendship-tree","friendship-tree-generator","height","in-game-shop","item","lab","map","music","outfit-catalog","planner","price-compare","profile","recap","season-calc","shards","share","shared","shop","spirit-catalog","star-candle","tai-card","tai-info","tai-nomacan","tai-nomacan-pro","tai-revisit","tai-score","timeline","titles","wings","wish-plan","sky-strings",
].map((id) => ({ id, path: "features/" + id }))

export const CHANGELOG = [
  { date: "2026-12-14", title: "游戏内文本查询上线", detail: "14 种语言对照，按需拉取 SkyStrings 数据" },
  { date: "2026-12-14", title: "汇聚季季节爱心图标修复", detail: "换回自扣图标并居中，缓存 v220" },
  { date: "2026-12-14", title: "心愿计划期限适配", detail: "复刻 / Days / 来访先祖团三类期限，按游戏日计算" },
  { date: "2026-12-14", title: "红石时间 +10 分钟", detail: "跟随 sky-shards 上游修正" },
  { date: "2026-12-13", title: "宴会节 2026 档期", detail: "12/18 – 2027/1/7" },
]
