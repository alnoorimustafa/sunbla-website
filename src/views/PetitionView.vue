<script lang="ts" setup>
import MyPetition from '../components/MyPetition.vue'
import DownloadApp from '../components/DownloadApp.vue'
</script>

<template>
  <div class="wrap page">
    <div class="app">
      <img src="/sunbla-p.png" alt="" width="64" height="64" />
      <span>منصة سنبلة</span>
    </div>
    <MyPetition />
    <DownloadApp class="download" />
  </div>
</template>

<style scoped>
.page {
  padding-block: 1.5rem var(--section);
}

.app {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
  font-family: bld, sans-serif;
  font-size: var(--text-lg);
}

.app img {
  border-radius: 14px;
}

.app,
.download {
  max-width: 40rem;
  margin-inline: auto;
}

.download {
  margin-top: 3.5rem;
}
</style>
