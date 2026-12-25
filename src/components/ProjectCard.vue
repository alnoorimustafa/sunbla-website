<script setup lang="ts">
defineProps<{ title: string; subtitle: string; image: string; link: string }>()
</script>

<template>
  <article>
    <img :src="image" alt="" loading="lazy" />
    <h2>
      <router-link :to="link">{{ title }}</router-link>
    </h2>
    <p>{{ subtitle }}</p>
    <span class="more" aria-hidden="true">اعرف اكثر</span>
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

h2 {
  margin: 1.5rem 0 0.5rem;
  font-size: var(--text-xl);
}

h2 a {
  color: var(--ink);
  text-decoration: none;
}

/* The whole tile is one link. */
h2 a::after {
  position: absolute;
  inset: 0;
  content: '';
}

p {
  max-width: 34rem;
  margin: 0 0 0.75rem;
  color: var(--ink-soft);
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
