<script setup lang="ts">
defineProps<{
  title: string
  subtitle: string
  image: string
  link: string
  heading: 'h2' | 'h3'
  status?: string
}>()
</script>

<template>
  <article>
    <img :src="image" alt="" loading="lazy" />
    <component :is="heading" class="title">
      <router-link :to="link">{{ title }}</router-link>
    </component>
    <p v-if="status" class="status">{{ status }}</p>
    <p>{{ subtitle }}</p>
    <span class="more" aria-hidden="true">اعرف أكثر</span>
  </article>
</template>

<style scoped>
article {
  position: relative;
}

img {
  width: 100%;
  height: clamp(14rem, 30vw, 24rem);
  border-radius: var(--radius);
  object-fit: cover;
}

/* Has text up to its edges, so it is fitted rather than cropped. */
img[src='/app.png'] {
  background: var(--image-ground);
  object-fit: contain;
}

.title {
  margin: 1.5rem 0 0.5rem;
  font-size: var(--text-xl);
}

.title a {
  color: var(--ink);
  text-decoration: none;
}

/* The whole tile is one link. */
.title a::after {
  position: absolute;
  inset: 0;
  content: '';
}

p {
  max-width: 34rem;
  margin: 0 0 0.75rem;
  color: var(--ink-soft);
}

.status {
  width: fit-content;
  padding: 0.125rem 0.75rem;
  border: 1px solid var(--green);
  border-radius: 6px;
  color: var(--green);
  font-size: var(--text-sm);
}

.more {
  color: var(--blue-deep);
  text-decoration: underline;
  text-underline-offset: 0.3em;
}

article:hover .more {
  text-decoration-color: var(--gold);
  text-decoration-thickness: 3px;
}
</style>
