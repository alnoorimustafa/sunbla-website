import { nextTick } from 'vue'
import { START_LOCATION, createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutUsView from '@/views/AboutUsView.vue'
import QarthHasan from '@/views/QarthHasan.vue'
import SunblaApp from '@/views/SunblaApp.vue'
import HealthGovernance from '@/views/HealthGovernance.vue'
import WillApp from '@/views/WillApp.vue'
import MyProjects from '@/components/MyProjects.vue'
import OurAdvantageView from '@/views/OurAdvantageView.vue'
import AppEULA from '@/views/AppEULA.vue'
import SupportView from '@/views/SupportView.vue'
import ContactUs from '@/components/ContactUs.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import PetitionView from '@/views/PetitionView.vue'
import layoutStore from '../utilities/layoutStore'
import { focusQuietly } from '../utilities/focus'

const FOUNDATION = 'مؤسسة سنبلة الحياة للخدمات العامة والصحية'
// The home page keeps the full title written in index.html.
const HOME_TITLE = document.title

const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: HomeView,
      meta: {
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/about-us',
      component: AboutUsView,
      meta: {
        title: 'قصتنا',
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/qarth-hasan',
      component: QarthHasan,
      meta: {
        title: 'القرض الحسن',
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/app',
      component: SunblaApp,
      meta: {
        title: 'منصة سنبلة',
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/health-governance',
      component: HealthGovernance,
      meta: {
        title: 'حوكمة التبرع الصحي',
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/projects',
      component: MyProjects,
      meta: {
        title: 'كيف نحاول التغيير؟',
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/will-app',
      component: WillApp,
      meta: {
        title: 'الوصية الإلكترونية',
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/our-advantage',
      component: OurAdvantageView,
      meta: {
        title: 'ميزتنا',
        showHeader: true,
        showFooter: true
      }
    },
    {
      // The policy lives in public/privacy.html so it is readable without JavaScript.
      // Keep this route: the old address is already published.
      path: '/app/privacy',
      component: HomeView,
      beforeEnter() {
        window.location.replace('/privacy.html')
        return false
      }
    },
    {
      path: '/app/EULA',
      component: AppEULA,
      meta: {
        title: 'اتفاقية ترخيص المستخدم النهائي (EULA) لمنصة سنبلة',
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/contact-us',
      component: ContactUs,
      meta: {
        title: 'تواصل معنا',
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/support',
      component: SupportView,
      meta: {
        title: 'الدعم الفني',
        showHeader: true,
        showFooter: true
      }
    },
    {
      path: '/petition/:id',
      component: PetitionView,
      meta: {
        showHeader: false,
        showFooter: false
      }
    },
    {
      path: '/:pathMatch(.*)*',
      component: NotFoundView,
      meta: {
        title: 'الصفحة غير موجودة',
        showHeader: true,
        showFooter: true
      }
    }
  ]
})

router.beforeEach((to, from, next) => {
  // Check if the route has meta properties to control header and footer visibility
  if (to.meta.showHeader !== undefined) {
    layoutStore.showHeader = to.meta.showHeader as boolean
  }
  if (to.meta.showFooter !== undefined) {
    layoutStore.showFooter = to.meta.showFooter as boolean
  }
  next()
})

router.afterEach((to, from, failure) => {
  if (failure) return

  const heading = to.params.id ? `حملة رقم : ${to.params.id}` : to.meta.title
  document.title = heading ? `${heading} | ${FOUNDATION}` : HOME_TITLE

  // Tell assistive technology that the page changed, except on the first load.
  if (from === START_LOCATION) return
  nextTick(() => {
    const target = to.hash ? `main ${to.hash}` : 'main h1'
    focusQuietly(document.querySelector<HTMLElement>(target) ?? document.querySelector('main'))
  })
})

export default router
