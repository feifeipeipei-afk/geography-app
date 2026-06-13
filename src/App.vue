<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="app-container">
    <NavBar />
    <main class="pb-20">
      <router-view />
    </main>
  </div>
</template>
