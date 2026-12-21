import "@failtedesign/vue/failte.css";
import "@failtedesign/vue/styles.css";

import { createApp, h } from "vue";
import { createRouter, createWebHistory, RouterView } from "vue-router";

import App from "./App.vue";

// Every page shows the same booking form. The links only need routes to go to.
const router = createRouter({
  history: createWebHistory(),
  routes: ["/", "/timetable", "/tickets"].map((path) => ({
    path,
    component: App,
  })),
});

createApp({ render: () => h(RouterView) }).use(router).mount("#app");
