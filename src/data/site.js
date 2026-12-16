// Voidborn运营后台静态数据（与Voidborn现状同步于 2026-12-16，后续可接 GitHub API / skydata 接口实时拉取）
export const SITE = {
  name: "Voidborn",
  en: "voidborn",
  operator: "KIYA",
  version: "v252",
  appVersion: "2026.12.16.4",
  url: "https://hly-0601.github.io/voidborn/",
  repo: "https://github.com/HLY-0601/voidborn",
  adminRepo: "https://github.com/zhiyi799/voidborn-admin",
}

// 与Voidborn features/ 目录一一对应（46 个，2026-12-15 核对）
const MODULE_DESC = {
  "sky-strings": "游戏内文本查询（2026-12-14 新增，14 语言）",
  "tai-score": "乐谱（含远程曲库搜索，2026-12-14 新增）",
  "spirit-catalog": "先祖树管理（弹窗居中、动作图标放大、一键全选，2026-12-15）",
  "tai-revisit": "复刻 / 到访（纵向卡片网格，2026-12-15）",
  planner: "规划器（复刻先祖标签已替代为 240 位先祖计算器，2026-12-15）",
  "wish-plan": "心愿计划（期限适配，2026-12-14）",
  shards: "落石（红石 +10 分钟，2026-12-14）",
  profile: "档案（含公开分享链接，2026-12-14）",
  "friendship-tree": "好友规划树（好感快捷累加、蜡烛库存抵扣、全解锁预览，2026-12-15）",
  "season-calc": "先祖计算器（skydata 原版，240 位带立绘/中文名/动作物品图标，花费分常驻·复刻·季节，一键全选，2026-12-15）",
}

export const MODULES = [
  "account","bingo","calendar","calendar-sub","changelog","cn-events","companion","coord-diary","creations","daily-check","daily-quest","data-transfer","emote","event-shop","friends","friendship-tree","friendship-tree-generator","height","in-game-shop","item","lab","map","music","outfit-catalog","planner","price-compare","profile","recap","season-calc","shards","share","shared","shop","sky-strings","spirit-catalog","star-candle","tai-card","tai-info","tai-nomacan","tai-nomacan-pro","tai-revisit","tai-score","timeline","titles","wings","wish-plan",
].map((id) => ({ id, path: "features/" + id, desc: MODULE_DESC[id] || "" }))

export const CHANGELOG = [
  { date: "2026-12-16", title: "2026.12.16.4 SkyGame-Data 1.5.8 + Mischief 改名", detail: "跟上游 PR #152 商店改名 Mischief Prop Box；1.5.8 三修正：珍珠常驻商店、Days of Love 2022 结束日改 02-22、Days of Giving 2026 官方日历链接；缓存 v252" },
  { date: "2026-12-16", title: "2026.12.16.3 Timid Bookworm 确定来访", detail: "内向的读书家 12月17日~21日复刻由预测改确定来访（tai-hub 上游确认）；缓存 v251" },
  { date: "2026-12-16", title: "2026.12.16.2 移除亚文化贴纸风", detail: "去掉梦核/亚文化贴纸风样式，恢复原版外观，染料计算器等功能保留；缓存 v250" },
  { date: "2026-12-16", title: "2026.12.16.1 染料计算器", detail: "新增染料计算：合成消耗 40、拾取上限 3960，大/中/小染色植物产出 26/10/3，彩色蜡烛获取上限倍率 1.2；缓存 v249" },
  { date: "2026-12-15", title: "2026.12.15.25 旧路径修复", detail: "改名后 75 处物品图旧绝对路径改相对路径、3 处旧网址换新，坏图修复；缓存 v248" },
  { date: "2026-12-15", title: "2026.12.15.24 兑换树一键全选", detail: "计算器本组/单先祖全选全不选，先祖树弹窗一键全选；缓存 v247" },
  { date: "2026-12-15", title: "2026.12.15.23 季节先祖自查", detail: "已复刻价上网核对 Sky Wiki、未复刻季蜡价，爱心/升华/季心花费完整显示；缓存 v246" },
  { date: "2026-12-15", title: "2026.12.15.22 计算器全件自查", detail: "修 Lv.6 节点解锁不了、活动货币节点标价；缓存 v245" },
  { date: "2026-12-15", title: "2026.12.15.21 节点图标修正", detail: "动作节点显示动作图标、物品显示物品图，不再满屏爱心；缓存 v244" },
  { date: "2026-12-15", title: "2026.12.15.20 动作图标放大", detail: "兑换树/计算器图标放大加深色衬底；缓存 v243" },
  { date: "2026-12-15", title: "2026.12.15.19 强制更新", detail: "新版发布后打开页面即强制切换，不再卡旧缓存；缓存 v242" },
  { date: "2026-12-15", title: "2026.12.15.18 复刻页纵向卡片", detail: "到访/特别来访下方先祖改纵向多列网格；缓存 v241" },
  { date: "2026-12-15", title: "2026.12.15.17 计算器节点紧凑化", detail: "删隐形占位行，一位先祖一屏看全；缓存 v240" },
  { date: "2026-12-15", title: "2026.12.15.16 季节年代序", detail: "分组从感恩季起按年代排到汇聚季；缓存 v239" },
  { date: "2026-12-15", title: "2026.12.15.15 花费口径修正", detail: "常驻现价、已复刻复刻价、未复刻季蜡价，总需求分开显示；缓存 v238" },
  { date: "2026-12-15", title: "2026.12.15.14 先祖树紧凑化", detail: "节点间距压缩、计算器高度贴合去空白；缓存 v237" },
  { date: "2026-12-15", title: "2026.12.15.13 规划器替代复刻先祖", detail: "规划器复刻先祖标签换成 240 位先祖计算器；缓存 v236" },
  { date: "2026-12-15", title: "2026.12.15.12 更新机制修复", detail: "定期查更新、网络优先、绕 CDN 旧边缘；缓存 v235" },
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
