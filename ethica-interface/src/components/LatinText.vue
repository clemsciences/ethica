<template>
  <p class="latin">
    <template v-for="(piece, i) in pieces" :key="i">
      <button
        v-if="piece.entry"
        type="button"
        class="term"
        :class="{ 'term-grammatica': piece.entry.grammatica }"
        :title="piece.entry.lemma + ' — ' + piece.entry.t[prefs.language]"
        @click.stop="openGloss(piece.entry, $event)"
      >{{ piece.text }}</button>
      <template v-else>{{ piece.text }}</template>
    </template>
  </p>
</template>

<script setup>
import { computed } from "vue";
import { prefs, matcher, gloss } from "@/state.js";

const props = defineProps({ text: { type: String, required: true } });

const pieces = computed(() =>
  prefs.highlight ? matcher.segment(props.text, { grammatica: prefs.grammatica }) : [{ text: props.text }],
);

function openGloss(entry, event) {
  const rect = event.currentTarget.getBoundingClientRect();
  gloss.open = { entry, x: rect.left, y: rect.bottom };
}
</script>
