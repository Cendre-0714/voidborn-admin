<template>
  <div>
    <h2 class="page-title">上游校准</h2>
    <el-row :gutter="16">
      <el-col :span="8" v-for="u in upstreams" :key="u.name" style="margin-bottom:16px">
        <el-card>
          <div slot="header"><b>{{ u.name }}</b> <el-tag :type="u.tone" size="small">{{ u.status }}</el-tag></div>
          <p class="muted">{{ u.repo }}</p><p>{{ u.role }}</p><p class="muted">{{ u.detail }}</p>
        </el-card>
      </el-col>
    </el-row>
    <p class="muted">状态为静态占位（2026-12-14 校准记录），后续接 GitHub API 自动检查。</p>
  </div>
</template>
<script>
import { UPSTREAMS } from "@/data/site"
export default { name: "Upstream", data: () => ({ upstreams: UPSTREAMS }) }
</script>
<style scoped>.page-title{color:var(--text-color)} .muted{color:var(--text-color-secondary);font-size:13px}</style>
