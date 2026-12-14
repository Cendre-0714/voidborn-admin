// 枯昼运营后台静态数据（占位，后续可接 GitHub API / skydata 接口实时拉取）
export const SITE = {
  name: "枯昼",
  en: "shiguang-box",
  operator: "KIYA",
  version: "v220",
  url: "https://hly-0601.github.io/shiguang-box/",
  repo: "https://github.com/HLY-0601/shiguang-box",
}

export const UPSTREAMS = [
  { name: "SkyGame-Data", repo: "Silverfeelin/SkyGame-Data", role: "核心数据（先祖/物品/季节）", status: "待同步", detail: "上游 1.5.9 已出，枯昼宴会节档期已跟进，1.5.8 三件小修正待定", tone: "warning" },
  { name: "tai-hub", repo: "taipak5000/tai-hub", role: "tai-* 模块来源", status: "已适配", detail: "诺马蜡烛计算器 Pro、心愿计划期限逻辑已适配", tone: "success" },
  { name: "sky-shards", repo: "PlutoyDev/sky-shards", role: "国际服落石规则", status: "已适配", detail: "红石四场 +10 分钟补丁已交付", tone: "success" },
  { name: "skydata", repo: "VoidCipher3/skydata", role: "每日任务 / 商店价格优先源", status: "已接入", detail: "每日任务页优先读 data.json，失败回退 yingling3", tone: "success" },
  { name: "skyevent", repo: "VoidCipher3/skyevent", role: "活动排期（30 分钟刷新）", status: "已接入", detail: "活动日历实时数据读 schedule.json", tone: "success" },
]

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
