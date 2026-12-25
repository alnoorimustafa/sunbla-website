<template>
  <section id="registration" class="section registration">
    <div class="wrap layout">
      <div class="heading">
        <p class="label">التسجيل الرسمي</p>
        <h2>
          شهادة التسجيل الرسمية
          <span lang="en">Official Registration Certificate</span>
        </h2>
      </div>

      <dl>
        <div>
          <dt>
            الاسم القانوني
            <span dir="ltr" lang="en" class="follow">Legal Name</span>
          </dt>
          <dd>
            <strong>مؤسسة سنبلة الحياة للخدمات العامة والصحية</strong>
            <strong dir="ltr" lang="en" class="follow">
              SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES
            </strong>
          </dd>
        </div>
        <div>
          <dt>
            رقم شهادة التسجيل
            <span dir="ltr" lang="en" class="follow">Certificate No.</span>
          </dt>
          <dd><bdi class="number">1ML2112001</bdi></dd>
        </div>
        <div>
          <dt>
            رقم الإجازة
            <span dir="ltr" lang="en" class="follow">License / Ref No.</span>
          </dt>
          <dd><bdi class="number">5092</bdi></dd>
        </div>
        <div>
          <dt>
            تاريخ الإصدار
            <span dir="ltr" lang="en" class="follow">Issued</span>
          </dt>
          <dd><bdi class="number">2021-12-05</bdi></dd>
        </div>
        <div>
          <dt dir="ltr" lang="en" class="follow">Registering Authority</dt>
          <dd dir="ltr" lang="en" class="follow">
            Republic of Iraq — General Secretariat for the Council of Ministers, NGO Directorate
          </dd>
        </div>
        <div>
          <dt>
            العنوان المسجل
            <span dir="ltr" lang="en" class="follow">Registered Address</span>
          </dt>
          <dd>
            <span>
              النجف الأشرف، شارع الرابطة، مجاور الحسينية الأعسمية، دار 50، زقاق 1، محلة 214، العراق
            </span>
            <span dir="ltr" lang="en" class="follow">
              House 50, Alley 1, Mahalla 214, Al-Rabita Street, next to Al-Husseiniya Al-A'samiya,
              Al-Najaf 54001, Iraq
            </span>
          </dd>
        </div>
      </dl>

      <div class="document">
        <a href="/certificate.jpg" target="_blank" rel="noopener">
          <img
            src="/certificate.jpg"
            width="911"
            height="1280"
            loading="lazy"
            alt="شهادة تسجيل المؤسسة رقم 1ML2112001"
          />
          <span>عرض الشهادة بالحجم الكامل | View full size</span>
        </a>
      </div>

      <router-link :to="{ path: '/about-us', hash: '#legal' }" class="details">
        تفاصيل التسجيل الكاملة | Full registration details
      </router-link>
    </div>
  </section>
</template>

<style scoped>
.registration {
  background: var(--green-tint);
}

.layout {
  display: grid;
  gap: 2rem clamp(2rem, 6vw, 6rem);
}

h2 {
  margin-bottom: 0;
}

h2 span {
  display: block;
  color: var(--ink-soft);
  font-size: var(--text-lg);
}

dl {
  margin: 0;
}

dl > div {
  display: grid;
  gap: 0.25rem 2rem;
  padding-block: 1rem;
  border-top: 1px solid var(--line);
}

dt {
  color: var(--ink-soft);
  font-family: med, sans-serif;
  font-size: var(--text-sm);
  font-weight: 400;
}

dd {
  margin: 0;
}

dt > span,
dd > strong,
dd > span {
  display: block;
}

.number {
  font-family: bld, sans-serif;
  font-size: var(--text-lg);
}

.document a {
  display: block;
  max-width: 24rem;
}

.document img {
  width: 100%;
  height: auto;
  margin-bottom: 0.75rem;
  border: 1px solid var(--line);
}

.details {
  justify-self: start;
}

@media (min-width: 40rem) {
  dl > div {
    grid-template-columns: 11rem 1fr;
    align-items: baseline;
  }
}

@media (min-width: 62rem) {
  .layout {
    grid-template-columns: 3fr minmax(18rem, 24rem);
    grid-template-rows: auto auto 1fr;
  }

  .heading,
  dl,
  .details {
    grid-column: 1;
  }

  .document {
    grid-row: 1 / 4;
    grid-column: 2;
  }
}
</style>
