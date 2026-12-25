<script setup lang="ts">
import MyHeader from './components/MyHeader.vue'

import MyFooter from './components/MyFooter.vue'

import layoutStore from './utilities/layoutStore'
</script>

<template>
  <div dir="rtl" lang="ar" class="site">
    <MyHeader v-if="layoutStore.showHeader" />
    <main>
      <router-view />
    </main>
    <MyFooter v-if="layoutStore.showFooter" />
  </div>
</template>
