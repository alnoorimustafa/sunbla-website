<script setup lang="ts">
defineProps<{ title: string; image?: string }>()
</script>

<template>
  <article class="wrap page">
    <router-link to="/" class="back">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d="M5 12h14M13 6l6 6-6 6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      الرجوع
    </router-link>
    <h1>{{ title }}</h1>
    <img v-if="image" :src="image" alt="" class="cover" />
    <slot />
  </article>
</template>

<style scoped>
.page {
  padding-block: 2rem var(--section);
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  text-decoration: none;
}

.back:hover {
  text-decoration: underline;
}

h1 {
  max-width: 18em;
  margin: 1.5rem 0 2rem;
  color: var(--green);
  font-size: var(--text-3xl);
}

.cover {
  width: 100%;
  height: clamp(13rem, 34vw, 26rem);
  margin-bottom: 3rem;
  border-radius: var(--radius);
  object-fit: cover;
}
</style>
