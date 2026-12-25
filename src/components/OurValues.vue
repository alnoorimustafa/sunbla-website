<script lang="ts" setup>
const values = [
  ['الاخلاص', 'تحمل المسؤولية على ما يجري في المجتمع وأن كل فرد له دور في الحل'],
  ['التكافل', 'التكافل الاجتماعي هو ارقى الظواهر الإنسانية في المجتمع'],
  ['العدالة', 'كل انسان يستحق ان يعامل بطريقة عادلة'],
  ['التعاطف', 'هو أساس العلاقات الإنسانية الأخلاقية'],
  ['الشفافية', 'انتاج تقارير واضحة وشفافة تنشر دوريا حول النشاطات والاداء والتعاملات المالية'],
  ['الابتكار', 'المشاكل التقليدية قد تتطلب حلولا غير تقليدية'],
  ['التنمية المستدامة', 'تخطيط وتصميم البرامج لتقديم حلول دائمة'],
  ['التعلم', 'مفتاح تحسين حياة الناس وتمكينهم من تحقيق أهدافهم'],
  ['التعاون', 'الاشتراك مع المؤسسات الحكومية ومنظمات المجتمع المدني'],
  ['الامانة', 'التعامل مع كل موارد ومشاريع المؤسسة بكل حرص وامانة']
]
</script>

<template>
  <section class="section on-dark on-green-deep">
    <div class="wrap">
      <p class="label">قيمنا</p>
      <h2>ما الذي يوجهنا ؟</h2>
      <dl>
        <div v-for="[name, meaning] in values" :key="name">
          <dt>{{ name }}</dt>
          <dd>{{ meaning }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
h2 {
  margin: 0 0 clamp(1.5rem, 4vw, 3rem);
}

dl {
  display: grid;
  column-gap: clamp(2rem, 6vw, 6rem);
  margin: 0;
}

dl > div {
  display: grid;
  gap: 0.25rem 1.5rem;
  padding-block: 1.25rem;
  border-top: 1px solid var(--line-on-green-deep);
}

dt {
  color: var(--gold);
  font-family: bld, sans-serif;
  font-size: var(--text-lg);
}

dd {
  margin: 0;
}

@media (min-width: 36rem) {
  dl > div {
    grid-template-columns: 9rem 1fr;
    align-items: baseline;
  }
}

@media (min-width: 62rem) {
  dl {
    grid-template-rows: repeat(5, auto);
    grid-template-columns: 1fr 1fr;
    grid-auto-flow: column;
  }
}
</style>
