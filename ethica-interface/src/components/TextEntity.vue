<template>
  <p class="text-element" :style="hovered ? { backgroundColor: color } : {}"
     @mouseover="hovered = true" @mouseout="hovered = false">
    {{ entity.content }}
  </p>
</template>

<script setup>
import { computed, ref } from "vue";

const COLORS = {
  Definitio: "#29708d", Axioma: "#61d9cf", Propositio: "#e95a5a", Demonstratio: "#d0693d",
  Aliter: "#ff6947", Explicatio: "#7aa06a", Corollarium: "#28be7d", Scholium: "#8e80c3",
  Appendix: "#ac7599", Caput: "#bc9c83", Lemma: "#ff8f8f", Postula: "#e8ff8e",
  Praefatio: "#e6ffb9", Titulus: "#faffa2", Finis: "#92b0ff",
};

const props = defineProps({ entity: { type: Object, required: true } });
const hovered = ref(false);
const color = computed(() => COLORS[props.entity.entityType]);
</script>
