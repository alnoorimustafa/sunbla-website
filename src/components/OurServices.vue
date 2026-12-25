<script lang="ts" setup>
const services = [
  {
    icon: '/strategy.svg',
    title: 'التخطيط الاستراتيجي',
    text: 'تقوم المؤسسة بدراسة كل مشروع تتبناه بعمق لاستنباط رؤيته ثم تحويلها الى مجموعة من الاهداف المحددة والمتسلسة التي يمكن تحقيقها وقياسها ضمن جدول زمني معين لتكون هذه الخطة خارطة طريق لكل من القائمين عليه والمساهمين فيه'
  },
  {
    icon: '/comms.svg',
    title: 'التواصل المستمر',
    text: 'تعهدت المؤسسة بالتواصل المستمر مع جميع الاطراف المرتبطة بمشاريعها لتضمن الشفافية الكاملة وجدوى مشاريعها على ارض الواقع، ولاستثمار مرونة المؤسسة في تغيير وتعديل نشاطها ليلائم المتطلبات المتغيرة للمشاريع لضمان استمرارها في افضل صورة'
  },
  {
    icon: '/connect.svg',
    title: 'حلقة الوصل',
    text: 'يمتلك المؤسسون علاقات اجتماعية واسعة وجيدة مع شخصيات مؤثرة اجتماعيا من الناحية الدينية والسياسية والاقتصادية وتسعى المؤسسة لتكون نقطة التقاء هذه العلاقات في خدمة الأمة'
  },
  {
    icon: '/stats.svg',
    title: 'الدراسات والاحصائيات',
    text: 'تلتزم المؤسسة بالشفافية الكاملة تجاه الجميع في ما يتعلق بالاموال والجهود المبذولة في مشاريعها، وتستثمر الطرق العلمية الحديثة في قياس وتقييم كل مشروع من مشاريعها'
  }
]
</script>

<template>
  <section class="section">
    <div class="wrap split">
      <div class="intro">
        <p class="label">خدماتنا</p>
        <h2>ماذا توفر المؤسسة للمساهمين ؟</h2>
      </div>
      <ul>
        <li v-for="service in services" :key="service.title">
          <img :src="service.icon" alt="" width="44" height="44" />
          <div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  gap: 1.5rem;
  padding-block: 2rem;
  border-top: 1px solid var(--line);
}

li:first-child {
  padding-top: 0;
  border-top: 0;
}

li:last-child {
  padding-bottom: 0;
}

img {
  flex: none;
}

h3 {
  margin: 0 0 0.5rem;
}

li p {
  max-width: 36rem;
  margin: 0;
  color: var(--ink-soft);
}

@media (min-width: 62rem) {
  .intro {
    position: sticky;
    top: 3rem;
    align-self: start;
  }
}

/* Enlarged text: the icon moves above the text so the words have the full width. */
@container (max-width: 18rem) {
  li {
    flex-direction: column;
    gap: 0.75rem;
  }
}
</style>
