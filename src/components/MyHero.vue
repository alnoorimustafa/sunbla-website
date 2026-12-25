<template>
  <section class="wrap hero">
    <div>
      <h1>ننظر من زاوية أخرى ونفكر بأسلوب مختلف</h1>
      <p class="identity">
        <strong>مؤسسة سنبلة الحياة للخدمات العامة والصحية</strong>
        منظمة غير حكومية مسجلة في العراق، تأسست عام 2021
      </p>
      <p class="lead">
        نحاول مقاربة حلول المشاكل الاجتماعية في إطار جديد ونعمل على علاجها بأسلوب مبتكر لتغيير
        إيجابي ومستدام في المجتمع
      </p>
      <div class="actions">
        <router-link :to="{ path: '/', hash: '#registration' }" class="button">
          شهادة التسجيل
        </router-link>
        <router-link to="/projects" class="button button--outline">برامجنا</router-link>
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

.identity {
  margin: 1.5rem 0 0;
}

.identity strong {
  display: block;
}

.lead {
  margin-top: 1rem;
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
