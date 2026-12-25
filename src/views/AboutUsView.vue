<script setup lang="ts">
import PageShell from '../components/PageShell.vue'
</script>

<template>
  <PageShell title="قصتنا | About Us">
    <p class="names">
      مؤسسة سنبلة الحياة للخدمات العامة والصحية
      <span dir="ltr" lang="en">SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES</span>
    </p>
    <div class="prose">
      <p>
        قبل فترة من الزمن، اجتمع مجموعة من الشباب الشغوفين والمصممين على تحقيق تأثير إيجابي في
        مجتمعهم. كان إلهامهم بخلق تغيير ملموس منطلقا من حسهم بالمسؤولية وإيمانهم العميق بإمكانية
        تحقيق التغيير من خلال الجهود الجماعية.
      </p>
      <p>
        بعد مناقشات وجلسات كثيرة، أدركوا أن هناك عوائقا كبيرة في الطريقة التي يسعى بها الناس إلى
        تحقيق أحلامهم ومشاريعهم سواء كانت إنتاجية أو خيرية. فبينما كان لديهم العديد من الأفكار
        والطموحات الرائعة، كانوا غالبًا يواجهون صعوبة في جذب الدعم الكافي.
      </p>
      <p>
        بعد تفكير عميق وبحث مكثف، وجدوا فكرة فريدة ومبتكرة: إنشاء مؤسسة غير ربحية تسمح للأفراد ببدء
        مشاريعهم الخاصة من خلال هذه المؤسسة. بدلاً من محاولة تنفيذ مشاريعهم بمفردهم، سيتاح لهم
        الفرصة للانضمام إلى مجتمع داعم يشجع على تبادل الخبرات والموارد.
      </p>
      <p>
        كان هذا المفهوم المبتكر لإطلاق المشاريع من خلال مؤسسة واحدة يجمع بين الأفراد المبدعين
        والمبتكرين والمخلصين في مكان واحد. بدأوا في تحقيق حلمهم من خلال توفير البنية التحتية والدعم
        الضروري للمشاريع المختلفة، مما يجعل الفكرة ممكنة وملهمة للجميع. وما زالوا يسعون بكل حماس
        وتفاني لدعم الأفراد في تحقيق أحلامهم وتطوير مشاريعهم.
      </p>
    </div>

    <section class="block">
      <h2>فيديو تعريفي | Introductory Video</h2>
      <iframe
        src="https://www.youtube.com/embed/jmsIb63AOrY?si=t71s4TYsUdnkDwF3"
        title="فيديو تعريفي | Introductory Video"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    </section>

    <section id="legal" class="block legal" dir="ltr" lang="en">
      <h2>Organization &amp; Legal Registration Details</h2>
      <p class="summary">
        <strong>SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES</strong> is a
        non-governmental organization (NGO) officially registered in the Republic of Iraq, dedicated
        to public, social, and health services and empowering sustainable community initiatives.
      </p>
      <dl>
        <div>
          <dt>Legal English Name</dt>
          <dd>SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES</dd>
        </div>
        <div>
          <dt>Legal Arabic Name</dt>
          <dd><span dir="rtl" lang="ar">مؤسسة سنبلة الحياة للخدمات العامة والصحية</span></dd>
        </div>
        <div>
          <dt>Registration / Certificate Number</dt>
          <dd>1ML2112001 (License / Ref No.: 5092 — Issued: 2021-12-05)</dd>
        </div>
        <div>
          <dt>Registering Authority</dt>
          <dd>
            Republic of Iraq — General Secretariat for the Council of Ministers, NGO Directorate
          </dd>
        </div>
        <div>
          <dt>Registered Address</dt>
          <dd>
            House 50, Alley 1, Mahalla 214, Al-Rabita Street, next to Al-Husseiniya Al-A'samiya,
            Al-Najaf 54001, Iraq<br />
            <span dir="rtl" lang="ar"
              >النجف الأشرف، شارع الرابطة، مجاور الحسينية الأعسمية، دار 50، زقاق 1، محلة 214،
              العراق</span
            >
          </dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd><a href="tel:+9647854041609">+964 785 404 1609</a></dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd><a href="mailto:info@sunbulatalhayat.org">info@sunbulatalhayat.org</a></dd>
        </div>
        <div>
          <dt>Official Website</dt>
          <dd>https://sunbulatalhayat.org</dd>
        </div>
      </dl>
    </section>

    <section class="block">
      <h2>شهادة التسجيل الرسمية | Official Registration Certificate</h2>
      <a href="/certificate.jpg">
        <img
          src="/certificate.jpg"
          width="911"
          height="1280"
          loading="lazy"
          alt="Official NGO Registration Certificate - SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES (No. 1ML2112001 / Ref 5092)"
        />
      </a>
    </section>
  </PageShell>
</template>

<style scoped>
.names {
  margin-bottom: 2.5rem;
  color: var(--ink-soft);
}

.names span {
  display: block;
  text-align: right;
}

.block {
  margin-top: clamp(3.5rem, 7vw, 6rem);
}

.block h2 {
  margin: 0 0 1.5rem;
  font-size: var(--text-xl);
}

iframe {
  width: 100%;
  max-width: 52rem;
  height: auto;
  aspect-ratio: 16 / 9;
  border: 0;
  border-radius: var(--radius);
}

.legal {
  padding: clamp(1.5rem, 5vw, 3.5rem);
  border-radius: var(--radius);
  background: var(--green-tint);
}

.summary {
  max-width: 34rem;
}

dl {
  margin: 2rem 0 0;
}

dl > div {
  display: grid;
  gap: 0.25rem 2rem;
  padding-block: 1rem;
  border-top: 1px solid var(--line);
}

dt {
  font-family: med, sans-serif;
  font-weight: 400;
  color: var(--ink-soft);
}

dd {
  max-width: 34rem;
  margin: 0;
  overflow-wrap: anywhere;
}

img {
  width: 100%;
  max-width: 34rem;
  height: auto;
  border: 1px solid var(--line);
}

@media (min-width: 48rem) {
  dl > div {
    grid-template-columns: 17rem 1fr;
  }
}
</style>
