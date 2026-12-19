import { createRouter, createWebHistory } from "vue-router";
import TextView from "@/views/TextView.vue";

const routes = [
  { path: "/", redirect: "/textus" },
  { name: "textus", path: "/textus", component: TextView },
  // Former addresses.
  { path: "/text", redirect: "/textus" },
  { path: "/:pathMatch(.*)*", redirect: "/textus" },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
