<script lang="ts" setup>
import { useRoute } from 'vue-router'

// Used both as the last home page section and as the /contact-us page. The home page
// shows the registration details in OfficialRegistration, so they are left out there.
const isPage = useRoute().path === '/contact-us'
</script>

<template>
  <section class="section on-dark on-green">
    <div class="wrap split">
      <div>
        <component :is="isPage ? 'h1' : 'h2'" class="heading">
          تواصل معنا
          <span lang="en">Contact Us</span>
        </component>
        <p class="lead">نحن متاحون دائما للتواصل معك وسماع افكارك</p>
        <div v-if="isPage" class="legal">
          <p class="name">مؤسسة سنبلة الحياة للخدمات العامة والصحية</p>
          <div dir="ltr" lang="en" class="follow">
            <p class="name">SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES</p>
            <p>Registration No.: 1ML2112001 (License / Ref No.: 5092)</p>
            <p>Registered Non-Governmental Organization (NGO) — Republic of Iraq (Est. 2021)</p>
          </div>
        </div>
      </div>
      <dl>
        <div>
          <dt><i class="la la-envelope" aria-hidden="true"></i>البريد الإلكتروني | Email</dt>
          <dd>
            <a href="mailto:info@sunbulatalhayat.org" class="primary" dir="ltr">
              info@sunbulatalhayat.org
            </a>
          </dd>
        </div>
        <div>
          <dt><i class="la la-phone" aria-hidden="true"></i>الهاتف | Phone</dt>
          <dd><a href="tel:+9647854041609" class="primary" dir="ltr">+964 785 404 1609</a></dd>
        </div>
        <div>
          <dt>
            <i class="la la-map-marker" aria-hidden="true"></i>العنوان المسجل | Registered Address
          </dt>
          <dd>
            <a href="https://goo.gl/maps/E3u4eBF6at4qD2Cu5">
              النجف الأشرف، شارع الرابطة، مجاور الحسينية الأعسمية، دار 50، زقاق 1، محلة 214، العراق
            </a>
            <p dir="ltr" lang="en" class="follow">
              House 50, Alley 1, Mahalla 214, Al-Rabita Street, next to Al-Husseiniya Al-A'samiya,
              Al-Najaf 54001, Iraq
            </p>
          </dd>
        </div>
        <div v-if="isPage">
          <dt>
            <i class="la la-certificate" aria-hidden="true"></i>رقم التسجيل الرسمي | Registration
            Number
          </dt>
          <dd>
            رقم شهادة التسجيل: 1ML2112001 | رقم الإجازة: 5092
            <p dir="ltr" lang="en" class="follow">
              Certificate No.: 1ML2112001 (Ref / License No.: 5092)
            </p>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.heading {
  margin: 0 0 1rem;
}

.heading span {
  display: block;
}

.legal {
  max-width: 28rem;
  margin-top: 2.5rem;
  font-size: var(--text-sm);
}

.legal p {
  margin: 0 0 0.5rem;
}

.name {
  font-family: bld, sans-serif;
}

dl {
  margin: 0;
}

dl > div {
  padding-block: 1.5rem;
  border-top: 1px solid rgb(255 255 255 / 0.35);
}

dl > div:first-child {
  padding-top: 0;
  border-top: 0;
}

dt {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.25rem;
  font-family: med, sans-serif;
  font-weight: 400;
}

dt i {
  font-size: 1.75rem;
}

dd {
  margin: 0;
  padding-inline-start: 2.5rem;
}

dd p {
  margin: 0.5rem 0 0;
}

.primary {
  display: inline-block;
  font-size: var(--text-xl);
  overflow-wrap: anywhere;
}
</style>
