<template>
  <div>
    <h2 class="page-title">仪表盘</h2>
    <el-row :gutter="16">
      <el-col :span="6"><el-card><div class="num">{{ modules.length }}</div><div class="label">功能模块</div></el-card></el-col>
      <el-col :span="6"><el-card><div class="num">{{ upstreams.length }}</div><div class="label">上游数据源</div></el-card></el-col>
      <el-col :span="6"><el-card><div class="num">{{ site.version }}</div><div class="label">当前版本（缓存）</div></el-card></el-col>
      <el-col :span="6"><el-card><div class="num">{{ pending }}</div><div class="label">待处理上游</div></el-card></el-col>
    </el-row>
    <el-card style="margin-top:16px">
      <div slot="header">站点</div>
      <p>{{ site.name }}（{{ site.en }}）· 运营：{{ site.operator }}</p>
      <p><a :href="site.url" target="_blank">{{ site.url }}</a></p>
      <p><a :href="site.repo" target="_blank">{{ site.repo }}</a></p>
      <p class="muted">本页数据为静态占位，后续可接 GitHub API 实时拉取。</p>
    </el-card>
  </div>
</template>
<script>
import { SITE, UPSTREAMS, MODULES } from "@/data/site"
export default {
  name: "Dashboard",
  data: () => ({ site: SITE, upstreams: UPSTREAMS, modules: MODULES }),
  computed: { pending() { return this.upstreams.filter(u => u.tone !== "success").length } },
}
</script>
<style scoped>
.page-title{color:var(--text-color)} .num{font-size:32px;font-weight:700;color:var(--primary-color)} .label{color:var(--text-color-secondary)} .muted{color:var(--text-color-secondary);font-size:13px}
</style>
