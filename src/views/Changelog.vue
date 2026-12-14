<template>
  <div>
    <h2 class="page-title">更新日志</h2>
    <el-timeline>
      <el-timeline-item v-for="c in changelog" :key="c.date + c.title" :timestamp="c.date">
        <b>{{ c.title }}</b><p class="muted">{{ c.detail }}</p>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>
<script>
import { CHANGELOG } from "@/data/site"
export default { name: "Changelog", data: () => ({ changelog: CHANGELOG }) }
</script>
<style scoped>.page-title{color:var(--text-color)} .muted{color:var(--text-color-secondary)}</style>
