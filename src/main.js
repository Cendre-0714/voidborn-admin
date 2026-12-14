import Vue from "vue"
import App from "./App.vue"
import router from "./router"
import ElementUI from "element-ui"
import "element-ui/lib/theme-chalk/index.css"
import "./assets/icons/index"
import "./assets/css/global.css"
import "@/styles/theme.scss"
import "@/assets/tailwind.css"

Vue.use(ElementUI)
Vue.config.productionTip = false
new Vue({ router, render: (h) => h(App) }).$mount("#app")
