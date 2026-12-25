<template>
  <section>
    <h2>نزل التطبيق</h2>
    <div class="stores">
      <a href="https://play.google.com/store/apps/details?id=com.petitionapp">
        <img src="/google.png" alt="Google Play" width="300" height="92" />
      </a>
      <a
        href="https://apps.apple.com/us/app/%D9%85%D9%86%D8%B5%D8%A9-%D8%B3%D9%86%D8%A8%D9%84%D8%A9/id6450371068"
      >
        <img src="/apple.png" alt="App Store" width="284" height="92" />
      </a>
    </div>
  </section>
</template>

<style scoped>
h2 {
  margin: 0 0 1rem;
  font-size: var(--text-xl);
}

.stores {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

img {
  width: auto;
  height: 3.25rem;
}

/* Enlarged text: the badges shrink to fit the screen. */
@container (max-width: 18rem) {
  img {
    max-width: 100%;
    object-fit: contain;
  }
}
</style>
