import { createRouter, createWebHashHistory } from "vue-router";
import Layout from "../components/Layout.vue";

const routes = [
  {
    path: "/",
    component: Layout,
    children: [
      {
        path: "",
        name: "Home",
        component: () => import("../views/Home.vue"),
      },
      {
        path: "solutions",
        name: "Solutions",
        component: () => import("../views/Solutions.vue"),
      },
      {
        path: "architecture",
        name: "Architecture",
        component: () => import("../views/Architecture.vue"),
      },
      {
        path: "advantages",
        name: "Advantages",
        component: () => import("../views/Advantages.vue"),
      },
      {
        path: "cases",
        name: "Cases",
        component: () => import("../views/Cases.vue"),
      },
      {
        path: "contact",
        name: "Contact",
        component: () => import("../views/Contact.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    return { top: 0 };
  },
});

export default router;
