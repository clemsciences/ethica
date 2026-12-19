<template>
  <div class="chapter">
    <button type="button" class="btn toggle-button" :aria-expanded="visible" @click="visible = !visible">
      Pars {{ chapter.id + 1 }}
    </button>
    <div v-if="visible">
      <text-entity v-for="entity in chapter.content" :key="entity.id" :entity="entity" />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import TextEntity from "@/components/TextEntity.vue";

defineProps({ chapter: { type: Object, required: true } });
const visible = ref(false);
</script>
