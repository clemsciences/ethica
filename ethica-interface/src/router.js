import { createRouter, createWebHistory } from "vue-router";
import TextView from "@/views/TextView.vue";
import GlossaryView from "@/views/GlossaryView.vue";

const routes = [
  { path: "/", redirect: "/textus" },
  { name: "textus", path: "/textus", component: TextView },
  { name: "glossarium", path: "/glossarium", component: GlossaryView },
  // Former addresses.
  { path: "/text", redirect: "/textus" },
  { path: "/lexicon", redirect: "/glossarium" },
  { path: "/:pathMatch(.*)*", redirect: "/textus" },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
