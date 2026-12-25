<script setup lang="ts">
import MyHeader from './components/MyHeader.vue'

import MyFooter from './components/MyFooter.vue'

import layoutStore from './utilities/layoutStore'
import { focusQuietly } from './utilities/focus'

function skipToContent() {
  const main = document.querySelector('main')
  main?.scrollIntoView()
  focusQuietly(main)
}
</script>

<template>
  <div dir="rtl" lang="ar" class="site">
    <!-- Handled by script: the router reads the address after # as a page. -->
    <a v-if="layoutStore.showHeader" href="#main" class="skip" @click.prevent="skipToContent">
      تخطي إلى المحتوى الرئيسي
    </a>
    <MyHeader v-if="layoutStore.showHeader" />
    <main id="main">
      <router-view />
    </main>
    <MyFooter v-if="layoutStore.showFooter" />
  </div>
</template>
