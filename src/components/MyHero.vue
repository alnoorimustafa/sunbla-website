<template>
  <section class="wrap hero">
    <div>
      <h1>ننظر من زاوية أخرى ونفكر باسلوب مختلف</h1>
      <p class="lead">
        نحاول مقاربة حلول المشاكل الاجتماعية في اطار جديد ونعمل على علاجها بأسلوب مبتكر لتغيير
        إيجابي ومستدام في المجتمع
      </p>
      <div class="actions">
        <router-link to="/projects" class="button">برامجنا</router-link>
        <router-link to="/contact-us" class="button button--outline">تواصل معنا</router-link>
      </div>
    </div>
    <img src="/triangle.png" alt="" width="1052" height="954" class="triangle" />
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  align-items: center;
  gap: 3rem clamp(2rem, 6vw, 6rem);
  padding-block: clamp(2.5rem, 7vw, 6rem);
}

h1 {
  margin: 0;
  font-size: var(--text-3xl);
}

.lead {
  margin-top: 1.5rem;
  color: var(--ink-soft);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2.25rem;
}

.triangle {
  width: 100%;
  max-width: 13rem;
  margin-inline: auto;
  height: auto;
}

@media (min-width: 62rem) {
  .hero {
    grid-template-columns: 7fr 5fr;
  }

  .triangle {
    max-width: 30rem;
  }
}
</style>
