<template>
  <el-container style="min-height:100vh;background:var(--bg-color)">
    <el-aside width="220px" style="background:var(--bg-color-secondary)">
      <div class="brand"><div class="brand-name">枯昼</div><div class="brand-sub">shiguang-box · KIYA</div></div>
      <el-menu :default-active="$route.path" router background-color="transparent" text-color="var(--text-color-secondary)" active-text-color="var(--primary-color)">
        <el-menu-item index="/dashboard"><svg-icon icon-class="dashboard" class="menu-icon" />仪表盘</el-menu-item>
        <el-menu-item index="/upstream"><svg-icon icon-class="refresh" class="menu-icon" />上游校准</el-menu-item>
        <el-menu-item index="/modules"><svg-icon icon-class="plugin" class="menu-icon" />模块管理</el-menu-item>
        <el-menu-item index="/changelog"><svg-icon icon-class="notebook" class="menu-icon" />更新日志</el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="topbar"><span>枯昼运营后台</span><el-button type="text" @click="logout">退出</el-button></el-header>
      <el-main><router-view /></el-main>
    </el-container>
  </el-container>
</template>
<script>
export default {
  name: "Home",
  methods: { logout() { window.sessionStorage.removeItem("isAuthenticated"); this.$router.push("/") } },
}
</script>
<style scoped>
.brand{padding:28px 20px 18px;text-align:center}
.brand-name{font-size:34px;font-weight:800;color:var(--primary-color);letter-spacing:.2em}
.brand-sub{color:var(--text-color-secondary);font-size:12px;margin-top:4px}
.menu-icon{margin-right:10px}
.topbar{display:flex;justify-content:space-between;align-items:center;background:var(--bg-color-secondary);color:var(--text-color)}
</style>
