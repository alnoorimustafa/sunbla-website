<script lang="ts" setup>
import AppIcon from './AppIcon.vue'
</script>

<template>
  <footer>
    <div class="wrap columns">
      <div>
        <img src="/logo-256.png" alt="" width="72" height="70" loading="lazy" />
        <img src="/name.svg" alt="مؤسسة سنبلة الحياة" width="364" height="59" class="wordmark" />
        <p class="name">مؤسسة سنبلة الحياة للخدمات العامة والصحية</p>
        <p class="name follow" dir="ltr" lang="en">
          SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES
        </p>
        <p>منظمة غير حكومية مسجلة (NGO) — تأسست عام 2021</p>
        <p>رقم شهادة التسجيل: 1ML2112001 | رقم الإجازة: 5092</p>
      </div>

      <div dir="ltr" lang="en">
        <h2>Legal &amp; Contact Information</h2>
        <p>
          <strong>Legal Name:</strong> SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES
        </p>
        <p>
          <strong>Registration No.:</strong> 1ML2112001 (License / Ref No.: 5092 — Republic of Iraq,
          General Secretariat for the Council of Ministers, NGO Directorate)
        </p>
        <p>
          <strong>Registered Address:</strong> House 50, Alley 1, Mahalla 214, Al-Rabita Street,
          next to Al-Husseiniya Al-A'samiya, Al-Najaf 54001, Iraq
        </p>
        <p><strong>Phone:</strong> <a href="tel:+9647854041609">+964 785 404 1609</a></p>
        <p>
          <strong>Email:</strong>{{ ' '
          }}<a href="mailto:info@sunbulatalhayat.org">info@sunbulatalhayat.org</a>
        </p>
      </div>

      <div>
        <h2>روابط مهمة | Quick Links</h2>
        <ul>
          <li><router-link to="/about-us">من نحن | About Us</router-link></li>
          <li><router-link to="/contact-us">تواصل معنا | Contact Us</router-link></li>
          <li><a href="/privacy.html">سياسة الخصوصية | Privacy Policy</a></li>
          <li><router-link to="/app/EULA">اتفاقية الاستخدام | EULA</router-link></li>
        </ul>
        <h2>روابط التواصل الاجتماعي | Social Links</h2>
        <div class="social">
          <a
            href="https://www.facebook.com/people/%D9%85%D8%A4%D8%B3%D8%B3%D8%A9-%D8%B3%D9%86%D8%A8%D9%84%D8%A9-%D8%A7%D9%84%D8%AD%D9%8A%D8%A7%D8%A9/100080189049993/"
            aria-label="Facebook"
          >
            <AppIcon name="facebook" />
          </a>
          <a
            href="https://www.instagram.com/sunbla_alhayat/?igshid=YmMyMTA2M2Y="
            aria-label="Instagram"
          >
            <AppIcon name="instagram" />
          </a>
          <a href="https://www.youtube.com/channel/UCEYuc-D4zX5BUmTYq5xXK4A" aria-label="YouTube">
            <AppIcon name="youtube" />
          </a>
        </div>
      </div>
    </div>

    <div class="wrap">
      <div class="copyright">
        <p>© 2021–2026 حقوق النشر محفوظة : مؤسسة سنبلة الحياة للخدمات العامة والصحية</p>
        <p dir="ltr" lang="en" class="follow">
          © 2021–2026 SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES. All rights
          reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: var(--green-tint);
  font-size: var(--text-sm);
}

.columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 3rem clamp(2rem, 5vw, 4.5rem);
  padding-block: clamp(3rem, 6vw, 4.5rem);
}

h2 {
  margin: 0 0 1rem;
  font-size: 1rem;
}

p {
  margin: 0 0 0.5rem;
}

.name {
  font-family: bld, sans-serif;
}

.wordmark {
  display: block;
  width: auto;
  height: 2rem;
  margin-top: 1rem;
}

img + .name {
  margin-top: 1rem;
}

ul {
  margin: 0 0 1.5rem;
  padding: 0;
  list-style: none;
}

ul a {
  display: inline-block;
  padding-block: 0.375rem;
}

a {
  color: var(--ink);
}

/* Taller tap area for the phone and email links; inline padding moves nothing. */
p a {
  padding-block: 0.25rem;
}

.social {
  display: flex;
  gap: 0.5rem;
  margin-inline-start: -0.5rem;
}

.social a {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  font-size: 2rem;
  text-decoration: none;
}

.copyright {
  padding-block: 1.5rem;
  border-top: 1px solid var(--line);
}

@media (min-width: 62rem) {
  .columns {
    grid-template-columns: 4fr 5fr 4fr;
  }
}

/* Enlarged text: the name shrinks to fit the screen. */
@container (max-width: 18rem) {
  .wordmark {
    max-width: 100%;
    object-fit: contain;
    object-position: right;
  }
}
</style>
