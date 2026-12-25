<template>
  <footer class="text-center text-lg-start text-muted bg-light border-top">
    <section
      class="container d-flex justify-content-center justify-content-lg-between align-items-center border-bottom py-2"
    >
      <div class="d-none d-lg-block">
        <span class="fs-6">روابط التواصل الاجتماعي | Social Links</span>
      </div>

      <div class="p-2">
        <a
          href="https://www.facebook.com/people/%D9%85%D8%A4%D8%B3%D8%B3%D8%A9-%D8%B3%D9%86%D8%A8%D9%84%D8%A9-%D8%A7%D9%84%D8%AD%D9%8A%D8%A7%D8%A9/100080189049993/"
          class="p-2 text-decoration-none"
          aria-label="Facebook"
        >
          <i class="text-secondary fs-3 lab la-facebook"></i>
        </a>
        <a
          href="https://www.instagram.com/sunbla_alhayat/?igshid=YmMyMTA2M2Y="
          class="p-2 text-decoration-none"
          aria-label="Instagram"
        >
          <i class="text-secondary fs-3 la la-instagram"></i>
        </a>
        <a
          href="https://www.youtube.com/channel/UCEYuc-D4zX5BUmTYq5xXK4A"
          class="p-2 text-decoration-none"
          aria-label="YouTube"
        >
          <i class="text-secondary fs-3 la la-youtube"></i>
        </a>
        <a href="tel:+9647854041609" class="p-2 text-decoration-none" aria-label="Phone">
          <i class="text-secondary fs-3 la la-phone-alt"></i>
        </a>
      </div>
    </section>

    <section class="py-4">
      <div class="container">
        <div class="row gy-4 align-items-start">
          <div class="col-lg-4 text-center">
            <a class="navbar-brand d-inline-block">
              <img src="/logo.png" alt="Logo" width="75" />
            </a>
            <img
              src="/name.svg"
              alt="مؤسسة سنبلة الحياة للخدمات العامة والصحية"
              class="name d-block m-auto my-3"
            />
            <p class="fw-bold text-dark mb-1 fs-6">مؤسسة سنبلة الحياة للخدمات العامة والصحية</p>
            <p class="legal-en fw-bold text-dark mb-2" dir="ltr">
              SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES
            </p>
            <span class="sub d-block text-secondary">
              منظمة غير حكومية مسجلة (NGO) — تأسست عام 2021
            </span>
            <span class="sub d-block text-secondary">
              رقم شهادة التسجيل: 1ML2112001 | رقم الإجازة: 5092
            </span>
          </div>

          <div class="col-lg-5 text-center text-lg-start" dir="ltr">
            <h6 class="fw-bold text-dark mb-2">Legal &amp; Contact Information</h6>
            <p class="footer-detail mb-1 text-dark">
              <strong>Legal Name:</strong> SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH
              SERVICES
            </p>
            <p class="footer-detail mb-1">
              <strong>Registration No.:</strong> 1ML2112001 (License / Ref No.: 5092 — Republic of
              Iraq, General Secretariat for the Council of Ministers, NGO Directorate)
            </p>
            <p class="footer-detail mb-1">
              <strong>Registered Address:</strong> House 50, Alley 1, Mahalla 214, Al-Rabita Street,
              next to Al-Husseiniya Al-A'samiya, Al-Najaf 54001, Iraq
            </p>
            <p class="footer-detail mb-1">
              <strong>Phone:</strong>
              <a href="tel:+9647854041609" class="text-muted text-decoration-none">
                +964 785 404 1609
              </a>
            </p>
            <p class="footer-detail mb-0">
              <strong>Email:</strong>
              <a href="mailto:info@sunbulatalhayat.org" class="text-muted text-decoration-none">
                info@sunbulatalhayat.org
              </a>
            </p>
          </div>

          <div class="col-lg-3 text-center text-lg-end">
            <h6 class="fw-bold text-dark mb-2">روابط مهمة | Quick Links</h6>
            <ul class="list-unstyled mb-0">
              <li class="mb-1">
                <router-link to="/about-us" class="text-muted text-decoration-none footer-detail">
                  من نحن | About Us
                </router-link>
              </li>
              <li class="mb-1">
                <router-link to="/contact-us" class="text-muted text-decoration-none footer-detail">
                  تواصل معنا | Contact Us
                </router-link>
              </li>
              <li class="mb-1">
                <a href="/privacy.html" class="text-muted text-decoration-none footer-detail">
                  سياسة الخصوصية | Privacy Policy
                </a>
              </li>
              <li>
                <router-link to="/app/EULA" class="text-muted text-decoration-none footer-detail">
                  اتفاقية الاستخدام | EULA
                </router-link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <div class="text-center p-3 border-top">
      <p class="mb-1 footer-detail text-dark">
        © 2021–2026 حقوق النشر محفوظة : مؤسسة سنبلة الحياة للخدمات العامة والصحية
      </p>
      <p class="mb-0 footer-detail text-dark" dir="ltr">
        © 2021–2026 SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES. All rights
        reserved.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.sub {
  font-size: 13px;
  font-family: med;
}

.legal-en {
  font-size: 14px;
  line-height: 1.4;
}

.footer-detail {
  font-size: 14px;
  margin-top: 0;
  line-height: 1.6;
}

.name {
  width: 50%;
  max-width: 200px;
  height: auto;
}
</style>
