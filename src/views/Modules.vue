<template>
  <div>
    <h2 class="page-title">模块管理（{{ filtered.length }}）</h2>
    <el-input v-model="kw" placeholder="搜索模块" clearable style="width:280px;margin-bottom:16px" />
    <el-table :data="filtered" stripe>
      <el-table-column prop="id" label="模块" />
      <el-table-column prop="path" label="路径" />
      <el-table-column prop="desc" label="说明" />
      <el-table-column label="状态"><template><el-tag type="success" size="small">上线</el-tag></template></el-table-column>
    </el-table>
  </div>
</template>
<script>
import { MODULES } from "@/data/site"
export default {
  name: "Modules",
  data: () => ({ modules: MODULES, kw: "" }),
  computed: { filtered() { return this.modules.filter(m => m.id.includes(this.kw.trim())) } },
}
</script>
<style scoped>.page-title{color:var(--text-color)}</style>
