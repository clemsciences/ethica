<template>
  <div v-if="gloss.open" ref="card" class="gloss-card" :style="position" role="dialog" :aria-label="entry.lemma">
    <button type="button" class="gloss-close" :aria-label="ui.close" @click="close">×</button>
    <div class="gloss-head">
      <span class="gloss-lemma">{{ entry.lemma }}</span>
      <span v-if="entry.grammar" class="gloss-grammar">{{ entry.grammar }}</span>
    </div>
    <dl class="gloss-list">
      <template v-for="lang in ordered" :key="lang.code">
        <dt :class="{ preferred: lang.code === prefs.language }">{{ lang.code.toUpperCase() }}</dt>
        <dd :class="{ preferred: lang.code === prefs.language }">{{ entry.t[lang.code] }}</dd>
      </template>
    </dl>
    <router-link class="gloss-more" :to="{ path: '/glossarium', query: { q: entry.lemma } }" @click="close">
      Glossarium →
    </router-link>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { gloss, prefs, ui } from "@/state.js";
import { LANGUAGES } from "@/data/glossary.js";

const card = ref(null);
const entry = computed(() => gloss.open.entry);
const ordered = computed(() => [
  ...LANGUAGES.filter((l) => l.code === prefs.language),
  ...LANGUAGES.filter((l) => l.code !== prefs.language),
]);

const WIDTH = 300;
const position = computed(() => {
  const { x, y } = gloss.open;
  const left = Math.max(8, Math.min(x, window.innerWidth - WIDTH - 8));
  const top = Math.min(y + 6, window.innerHeight - 330);
  return { left: `${left}px`, top: `${Math.max(8, top)}px`, width: `${WIDTH}px` };
});

const close = () => (gloss.open = null);
const onClick = (e) => {
  if (gloss.open && card.value && !card.value.contains(e.target)) close();
};
const onKey = (e) => e.key === "Escape" && close();

onMounted(() => {
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
  window.addEventListener("scroll", close, { passive: true });
});
onBeforeUnmount(() => {
  document.removeEventListener("click", onClick);
  document.removeEventListener("keydown", onKey);
  window.removeEventListener("scroll", close);
});
</script>
