<template>
  <header class="site-header">
    <div class="wrap header-inner">
      <router-link to="/textus" class="brand">
        <span class="brand-title">Spinozae Ethica</span>
        <span class="brand-sub">ordine geometrico demonstrata</span>
      </router-link>
      <nav class="nav">
        <router-link to="/textus">Textus</router-link>
        <router-link to="/glossarium">Glossarium</router-link>
      </nav>
    </div>
  </header>

  <main class="wrap">
    <router-view />
  </main>

  <footer class="wrap site-footer">
    Clément Besnier — 2021-2027 · <a href="https://www.clementbesnier.eu">clementbesnier.eu</a>
  </footer>

  <gloss-card />
</template>

<script setup>
import GlossCard from "@/components/GlossCard.vue";
</script>
