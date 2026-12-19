<template>
  <section>
    <h3>Textus Ethicae Spinozae</h3>
    <div v-if="loading" class="spinner" aria-label="Loading data..." />
    <p v-else-if="networkError" class="error">The text could not be loaded.</p>
    <chapter v-for="chapter in chapters" :key="chapter.id" :chapter="chapter" />
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import axios from "axios";
import Chapter from "@/components/Chapter.vue";

const chapters = ref([]);
const loading = ref(true);
const networkError = ref(false);

onMounted(async () => {
  try {
    const response = await axios.get("/load/text");
    chapters.value = response.data.content;
  } catch (reason) {
    console.log(reason);
    networkError.value = true;
  } finally {
    loading.value = false;
  }
});
</script>
