# Voidborn运营后台（shiguang-admin）

Voidborn（shiguang-box）的运营管理界面：仪表盘、模块管理、更新日志。

## 来源与许可

本项目基于 [zhenxun_bot_webui](https://github.com/zhenxun-org/zhenxun_bot_webui)（绪山真寻 Bot 可视化前端，Vue 2 + Element UI）修改：替换品牌与主题、删除 Bot 相关页面、改为Voidborn运营页面。遵循原项目 **AGPL-3.0** 许可，LICENSE 原样保留。

## 运行

```bash
npm install
npm run serve   # 开发，http://localhost:8081
npm run build   # 构建到 dist/
```

## 数据说明

仪表盘/模块/日志数据在 `src/data/site.js`，目前为静态占位（2026-12-14 校准记录），后续可接 GitHub API 与 skydata/skyevent 接口实时拉取。登录页为本地演示入口，未接鉴权，部署前请接自己的登录校验。
