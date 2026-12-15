<template>
  <div class="login-wrap">
    <el-card class="login-card">
      <div class="brand-name">Voidborn</div>
      <p class="muted">shiguang-box 运营后台 · KIYA</p>
      <el-button type="primary" style="width:100%" @click="enter">进入后台</el-button>
      <p class="muted small">本地演示入口，未接鉴权；部署时请接自己的登录校验。</p>
    </el-card>
  </div>
</template>
<script>
export default {
  name: "Login",
  methods: { enter() { window.sessionStorage.setItem("isAuthenticated", "1"); this.$router.push("/dashboard") } },
}
</script>
<style scoped>
.login-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg-color)}
.login-card{width:340px;text-align:center}
.brand-name{font-size:40px;font-weight:800;color:var(--primary-color);letter-spacing:.2em}
.muted{color:var(--text-color-secondary)} .small{font-size:12px}
</style>
