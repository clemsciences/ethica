import { createRouter, createWebHistory } from "vue-router";
import OpusText from "@/components/OpusText.vue";

const routes = [
  { path: "/", redirect: "/text" },
  { name: "text", path: "/text", component: OpusText },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
