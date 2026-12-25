<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const open = ref(false)

// The page does not reload between routes, so the menu has to close itself.
watch(
  () => route.fullPath,
  () => (open.value = false)
)
</script>

<template>
  <header class="header" @keydown.esc="open = false">
    <div class="wrap bar">
      <router-link to="/" class="brand">
        <img src="/logo-256.png" alt="" width="56" height="55" />
        <img src="/name.svg" alt="مؤسسة سنبلة الحياة" width="364" height="59" class="wordmark" />
      </router-link>
      <button
        type="button"
        class="toggle"
        aria-controls="site-nav"
        :aria-expanded="open"
        :aria-label="open ? 'إغلاق القائمة' : 'فتح القائمة'"
        @click="open = !open"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path
            :d="open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>
      <nav id="site-nav" class="nav" :class="{ open }" aria-label="القائمة الرئيسية">
        <router-link to="/" class="item">الصفحة الرئيسية</router-link>
        <router-link to="/about-us" class="item">قصتنا | About</router-link>
        <router-link to="/projects" class="item">برامجنا</router-link>
        <router-link to="/our-advantage" class="item">ميزتنا</router-link>
        <router-link to="/contact-us" class="button button--outline contact">
          تواصل | Contact
        </router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  border-bottom: 1px solid var(--line);
  background: var(--white);
}

.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  padding-block: 0.75rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: 100%;
  text-decoration: none;
}

.wordmark {
  width: auto;
  min-width: 0;
  height: clamp(1.375rem, 7.5vw, 1.75rem);
}

.toggle {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  color: var(--ink);
  background: none;
}

.nav {
  display: none;
  flex-basis: 100%;
  flex-direction: column;
  padding-block: 0.75rem 1rem;
}

.nav.open {
  display: flex;
}

.item {
  padding-block: 0.75rem;
  color: var(--ink);
  text-decoration: none;
}

.item:hover {
  color: var(--blue-deep);
}

.item.router-link-exact-active {
  color: var(--green);
  text-decoration: underline;
  text-decoration-color: var(--gold);
  text-decoration-thickness: 3px;
  text-underline-offset: 0.5em;
}

.contact {
  margin-top: 0.75rem;
}

@media (min-width: 62rem) {
  .toggle {
    display: none;
  }

  .nav {
    display: flex;
    flex-basis: auto;
    flex-direction: row;
    align-items: center;
    gap: 2rem;
    padding: 0;
  }

  .contact {
    margin-top: 0;
  }
}

/* Enlarged text: keep the logo and the menu button on one row. */
@container (max-width: 18rem) {
  .brand {
    gap: 0.5rem;
  }

  .wordmark {
    height: 0.9rem;
    object-fit: contain;
    object-position: right;
  }

  .toggle {
    width: 2rem;
  }
}
</style>
