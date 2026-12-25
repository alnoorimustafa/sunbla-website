<script setup lang="ts">
import PageShell from '../components/PageShell.vue'
</script>

<template>
  <PageShell title="الصفحة غير موجودة">
    <div class="prose">
      <p>قد يكون العنوان غير صحيح، أو أن الصفحة لم تعد متاحة.</p>
      <p dir="ltr" lang="en" class="follow">
        Page not found. The address may be wrong, or the page may no longer be available.
      </p>
    </div>
    <div class="actions">
      <router-link to="/" class="button">الصفحة الرئيسية | Home</router-link>
      <router-link to="/contact-us" class="button button--outline">
        تواصل معنا | Contact Us
      </router-link>
    </div>
  </PageShell>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
}
</style>
