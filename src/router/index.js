import Vue from "vue"
import VueRouter from "vue-router"
import Login from "@/views/Login"
import Home from "@/views/Home"
import Dashboard from "@/views/Dashboard"
import Upstream from "@/views/Upstream"
import Modules from "@/views/Modules"
import Changelog from "@/views/Changelog"

Vue.use(VueRouter)

const routes = [
  { path: "/", name: "Login", component: Login },
  {
    path: "/home", name: "Home", component: Home, redirect: "/dashboard",
    children: [
      { path: "/dashboard", name: "仪表盘", component: Dashboard },
      { path: "/upstream", name: "上游校准", component: Upstream },
      { path: "/modules", name: "模块管理", component: Modules },
      { path: "/changelog", name: "更新日志", component: Changelog },
    ],
  },
]

const router = new VueRouter({ routes })
router.beforeEach((to, from, next) => {
  const ok = window.sessionStorage.getItem("isAuthenticated")
  if (to.path !== "/" && !ok) next("/")
  else next()
})
export default router
