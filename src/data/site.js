// Voidborn运营后台静态数据（与Voidborn现状同步于 2026-12-15，后续可接 GitHub API / skydata 接口实时拉取）
export const SITE = {
  name: "Voidborn",
  en: "voidborn",
  operator: "KIYA",
  version: "v234",
  appVersion: "2026.12.15.11",
  url: "https://hly-0601.github.io/voidborn/",
  repo: "https://github.com/HLY-0601/voidborn",
  adminRepo: "https://github.com/zhiyi799/voidborn-admin",
}

// 与Voidborn features/ 目录一一对应（46 个，2026-12-15 核对）
const MODULE_DESC = {
  "sky-strings": "游戏内文本查询（2026-12-14 新增，14 语言）",
  "tai-score": "乐谱（含远程曲库搜索，2026-12-14 新增）",
  "spirit-catalog": "先祖树管理（弹窗居中，2026-12-15）",
  "tai-revisit": "复刻 / 到访（到访显示修复，2026-12-14）",
  "wish-plan": "心愿计划（期限适配，2026-12-14）",
  shards: "落石（红石 +10 分钟，2026-12-14）",
  profile: "档案（含公开分享链接，2026-12-14）",
  "friendship-tree": "好友规划树（好感快捷累加、蜡烛库存抵扣、全解锁预览，2026-12-15）",
  "season-calc": "先祖计算器（skydata 原版，全部 240 位先祖带本地立绘与中文名，2026-12-15）",
}

export const MODULES = [
  "account","bingo","calendar","calendar-sub","changelog","cn-events","companion","coord-diary","creations","daily-check","daily-quest","data-transfer","emote","event-shop","friends","friendship-tree","friendship-tree-generator","height","in-game-shop","item","lab","map","music","outfit-catalog","planner","price-compare","profile","recap","season-calc","shards","share","shared","shop","sky-strings","spirit-catalog","star-candle","tai-card","tai-info","tai-nomacan","tai-nomacan-pro","tai-revisit","tai-score","timeline","titles","wings","wish-plan",
].map((id) => ({ id, path: "features/" + id, desc: MODULE_DESC[id] || "" }))

export const CHANGELOG = [
  { date: "2026-12-15", title: "2026.12.15.11 先祖中文名补齐", detail: "240/240 中文名，日文名作副标题；缓存 v234" },
  { date: "2026-12-15", title: "2026.12.15.10 全部先祖带图", detail: "常驻/长老/32 季节/活动/特殊共 240 位，本地立绘 240/240；缓存 v233" },
  { date: "2026-12-15", title: "2026.12.15.9 先祖计算器照抄 skydata", detail: "原封不动引入 skydata-lab/skydata 先祖计算器（MIT，保留 Huaji 来源注明）；缓存 v232" },
  { date: "2026-12-15", title: "2026.12.15.8 好友树好感累加", detail: "点火+1/送心+5/礼包+10、蜡烛库存抵扣、全解锁预览，先祖陪伴门槛提示；缓存 v231" },
  { date: "2026-12-15", title: "2026.12.15.7 改名 Voidborn", detail: "全站品牌改 Voidborn，仓名/网址/本地数据不变；缓存 v230" },
  { date: "2026-12-15", title: "2026.12.15.6 弹窗可见修复", detail: "入场动画后剥 inline transform，fixed 弹窗不再被捕获到页面中间" },
  { date: "2026-12-15", title: "2026.12.15.5 先祖树弹窗居中", detail: "打开即在屏幕正中间，顺带修弹窗被侧栏盖住；缓存 v228" },
  { date: "2026-12-15", title: "2026.12.15.4 先祖树弹窗滚动归零", detail: "每次打开从树顶开始，不再停在上次位置" },
  { date: "2026-12-15", title: "2026.12.15.3 动效闪烁修复", detail: "anime.js CDN 150ms 超时竞速，超时走本地降级，防二次入场闪烁" },
  { date: "2026-12-15", title: "2026.12.15.2 动效加强版", detail: "整页过渡、卡片 stagger 回弹、hover 上浮、按钮回弹、数字滚动" },
  { date: "2026-12-15", title: "2026.12.15 动效重构", detail: "anime.js 统一动效层，尊重 reduced-motion，CDN 失败降级" },
  { date: "2026-12-14", title: "到访 / 特别来访显示修复", detail: "补 Doublefive、修正结束日、加预测到访" },
  { date: "2026-12-14", title: "乐谱远程曲库搜索", detail: "可搜 Sky1984 约 16,090 首，按需导入，预置 30 首保留" },
  { date: "2026-12-14", title: "游戏内文本查询上线", detail: "14 种语言对照，按需拉取 SkyStrings 数据（国际服）" },
  { date: "2026-12-14", title: "公开档案分享", detail: "只读分享链接，不覆盖本地数据" },
  { date: "2026-12-14", title: "汇聚季季节爱心图标修复", detail: "换回自扣图标并居中，缓存 v220" },
  { date: "2026-12-14", title: "心愿计划期限适配", detail: "复刻 / Days / 来访先祖团三类期限，按游戏日计算" },
  { date: "2026-12-14", title: "红石时间 +10 分钟", detail: "跟随 sky-shards 上游修正" },
  { date: "2026-12-13", title: "宴会节 2026 档期", detail: "12/18 – 2027/1/7" },
]
