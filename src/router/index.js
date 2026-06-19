import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue'),
      meta: { title: '首页 - 三亚紫金矿业文本分析平台' }
    },
    {
      path: '/library',
      name: 'library',
      component: () => import('../views/Library.vue'),
      meta: { title: '合规文献库 - 三亚紫金矿业文本分析平台' }
    },
    {
      path: '/keywords',
      name: 'keywords',
      component: () => import('../views/Keywords.vue'),
      meta: { title: '关键词分析 - 三亚紫金矿业文本分析平台' }
    },
    {
      path: '/analysis',
      name: 'analysis',
      component: () => import('../views/Analysis.vue'),
      meta: { title: '数据可视化 - 三亚紫金矿业文本分析平台' }
    },
    {
      path: '/policy-tracker',
      name: 'policy-tracker',
      component: () => import('../views/PolicyTracker.vue'),
      meta: { title: '政策追踪订阅 - 三亚紫金矿业文本分析平台' }
    },
    {
      path: '/compliance-report',
      name: 'compliance-report',
      component: () => import('../views/ComplianceReport.vue'),
      meta: { title: '合规报告中心 - 三亚紫金矿业文本分析平台' }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/About.vue'),
      meta: { title: '项目介绍 - 三亚紫金矿业文本分析平台' }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFound.vue'),
      meta: { title: '页面未找到 - 三亚紫金矿业文本分析平台' }
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})

export default router
