<template>
  <section>
    <div class="page-head">
      <h1>Glossarium</h1>
      <p class="lede" :lang="prefs.language">{{ intro }}</p>
    </div>

    <div class="toolbar">
      <input v-model="query" type="search" class="search" :placeholder="searchPlaceholder" :lang="prefs.language" />
      <label class="check">
        Highlight
        <select v-model="prefs.language">
          <option v-for="l in LANGUAGES" :key="l.code" :value="l.code">{{ l.name }}</option>
        </select>
      </label>
    </div>

    <div class="legend" role="group" aria-label="Categories">
      <button
        v-for="(name, key) in CATEGORIES"
        :key="key"
        type="button"
        class="chip neutral"
        :class="{ off: !categories.has(key) }"
        :aria-pressed="categories.has(key)"
        @click="toggle(categories, key)"
      >{{ name }}</button>
    </div>
    <div class="legend" role="group" aria-label="Languages">
      <button
        v-for="l in LANGUAGES"
        :key="l.code"
        type="button"
        class="chip neutral"
        :class="{ off: !languages.has(l.code) }"
        :aria-pressed="languages.has(l.code)"
        @click="toggle(languages, l.code)"
      >{{ l.name }}</button>
    </div>

    <div class="table-wrap">
      <table class="glossary">
        <thead>
          <tr>
            <th>Latine</th>
            <th v-for="l in shownLanguages" :key="l.code" :class="{ preferred: l.code === prefs.language }">
              {{ l.name }}
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-for="group in groups" :key="group.key">
            <tr class="group-row">
              <th :colspan="shownLanguages.length + 1">{{ group.name }}</th>
            </tr>
            <tr v-for="entry in group.entries" :key="entry.lemma">
              <th scope="row" class="lemma-cell">
                <span class="lemma">{{ entry.lemma }}</span>
                <span v-if="entry.grammar" class="grammar">{{ entry.grammar }}</span>
              </th>
              <td v-for="l in shownLanguages" :key="l.code" :class="{ preferred: l.code === prefs.language }">
                {{ entry.t[l.code] }}
              </td>
            </tr>
          </template>
        </tbody>
      </table>
      <p v-if="!groups.length" class="status">Nothing matches “{{ query }}”.</p>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { GLOSSARY, LANGUAGES, CATEGORIES } from "@/data/glossary.js";
import { normalize } from "@/logic/text.js";
import { prefs } from "@/state.js";
import { GLOSSARIUM_INTRO, GLOSSARIUM_SEARCH } from "@/data/pageTexts.js";

const searchPlaceholder = computed(() => GLOSSARIUM_SEARCH[prefs.language] || GLOSSARIUM_SEARCH.en);
const intro = computed(() => (GLOSSARIUM_INTRO[prefs.language] || GLOSSARIUM_INTRO.en)(GLOSSARY.length));

const route = useRoute();
const query = ref(route.query.q || "");
watch(() => route.query.q, (q) => (query.value = q || ""));

const categories = reactive(new Set(Object.keys(CATEGORIES)));
const languages = reactive(new Set(LANGUAGES.map((l) => l.code)));
const toggle = (set, key) => (set.has(key) ? set.delete(key) : set.add(key));

const shownLanguages = computed(() => LANGUAGES.filter((l) => languages.has(l.code)));

const groups = computed(() => {
  const q = normalize(query.value.trim());
  const keep = (e) =>
    categories.has(e.category) &&
    (!q || normalize([e.lemma, ...Object.values(e.t)].join(" | ")).includes(q));
  return Object.entries(CATEGORIES)
    .map(([key, name]) => ({ key, name, entries: GLOSSARY.filter((e) => e.category === key && keep(e)) }))
    .filter((g) => g.entries.length);
});
</script>
