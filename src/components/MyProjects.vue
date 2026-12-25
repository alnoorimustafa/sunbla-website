<script lang="ts" setup>
import ProjectCard from './ProjectCard.vue'
import { useRoute } from 'vue-router'

// Used both as a home page section and as the /projects page.
const isPage = useRoute().path === '/projects'
</script>

<template>
  <section class="section">
    <div class="wrap">
      <p class="label">برامجنا</p>
      <component :is="isPage ? 'h1' : 'h2'" class="heading">كيف نحاول التغيير؟</component>
      <div class="programs">
        <ProjectCard
          :heading="isPage ? 'h2' : 'h3'"
          title="القرض الحسن"
          subtitle="نموذج تمويل إسلامي يهدف إلى دعم مشاريع الشباب الإنتاجية كبديل أخلاقي ومبتكر للقروض التقليدية."
          image="/coin-wooden-table.jpg"
          link="/qarth-hasan"
        />
        <ProjectCard
          :heading="isPage ? 'h2' : 'h3'"
          title="منصة سنبلة"
          subtitle="منصة جمع التواقيع الإلكترونية تسهل تنظيم حملات جمع التواقيع عبر الإنترنت لدعم قضايا معينة وزيادة الوعي والتأثير الاجتماعي."
          image="/app.png"
          link="/app"
        />
        <ProjectCard
          :heading="isPage ? 'h2' : 'h3'"
          title="حوكمة التبرع الصحي"
          subtitle="تنظيم حركة تبرعات المجال الصحي ومنع هدرها في دهاليز المنظومة الصحية الحكومية والأهلية."
          image="/drugs.jpg"
          link="/health-governance"
          status="قيد الإعداد"
        />
        <ProjectCard
          :heading="isPage ? 'h2' : 'h3'"
          title="الوصية الإلكترونية"
          subtitle='انطلاقا من حديث النبي (ص) : "من مات بغير وصية مات ميتة جاهلية"، نعمل على مشروع الوصية الإلكترونية لتوفر بديلا أسهل وأكثر أمانا لكتابة الوصية.'
          image="/will.png"
          link="/will-app"
          status="قيد الإعداد"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.heading {
  margin: 0 0 clamp(2rem, 4vw, 3.5rem);
}

.programs {
  display: grid;
  gap: clamp(3rem, 6vw, 5rem) clamp(1.5rem, 4vw, 3.5rem);
}

@media (min-width: 48rem) {
  .programs {
    grid-template-columns: repeat(12, 1fr);
  }

  .programs > :nth-child(4n + 1),
  .programs > :nth-child(4n) {
    grid-column: span 7;
  }

  .programs > :nth-child(4n + 2),
  .programs > :nth-child(4n + 3) {
    grid-column: span 5;
  }
}
</style>
