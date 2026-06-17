<template>
  <main class="home-page">
    <ParticleBackground />
    <HeroVideoSwiper :slides="videoSlides" />
    <LibraryTopNav />
    <HeroCenter />
    
    <HomeStatsSection id="library" :metrics="metrics" />
    <HomeVisualSection id="analysis" />
    <HomeCtaSection />
    <HomeFooter id="about" />
  </main>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted } from 'vue'
import docs from '../data/complianceDocs.json'
import HeroCenter from '../components/home/HeroCenter.vue'
import HeroVideoSwiper from '../components/home/HeroVideoSwiper.vue'
import ParticleBackground from '../components/home/ParticleBackground.vue'
import HomeCtaSection from '../components/home/HomeCtaSection.vue'
import HomeFooter from '../components/home/HomeFooter.vue'
import LibraryTopNav from '../components/gonggongzujian/LibraryTopNav.vue'
import HomeStatsSection from '../components/home/HomeStatsSection.vue'
import HomeVisualSection from '../components/home/HomeVisualSection.vue'

const videoSlides = [
  {
    src: '/1pc.mp4',
    label: '跨境矿业政策文本',
  },
  {
    src: '/2pc.mp4',
    label: '海南自贸港合规场景',
  },
  {
    src: '/3pc.mp4',
    label: '全球运营风险分析',
  },
]

const metrics = computed(() => {
  const sourceTypes = new Set(docs.map((item) => item.sourceType))
  const keywords = new Set(docs.flatMap((item) => item.keywords))
  
  const policyCount = docs.filter(
    (item) => item.sourceType.includes('政策') || item.sourceType === '法律法规',
  ).length
  const newsCount = docs.filter((item) => item.sourceType.includes('新闻')).length
  const companyCount = docs.filter((item) => ['企业报告', '企业新闻'].includes(item.sourceType)).length
  const highRiskCount = docs.filter((item) => item.riskLevel === '高').length

  return {
    total: docs.length,
    sourceTypes: sourceTypes.size,
    policies: policyCount,
    news: newsCount,
    company: companyCount,
    keywords: keywords.size,
    highRisk: highRiskCount,
  }
})

let revealObserver

const revealGroups = [
  {
    selector: '.hero-title-group h1, .hero-title-group p, .hero-actions',
    variant: 'motion-reveal-soft',
    step: 120,
  },
  {
    selector: '.stats-section .section-heading, .stats-section .stat-card',
    variant: 'motion-reveal-card',
    step: 90,
  },
  {
    selector:
      '.visual-section .section-label, .visual-section h2, .visual-section .visual-copy > p, .visual-section .feature-item, .visual-section .action-btn-group',
    variant: 'motion-reveal-left',
    step: 85,
  },
  {
    selector: '.visual-section .visual-frame',
    variant: 'motion-reveal-right',
    step: 0,
  },
  {
    selector: '.cta-section .cta-panel',
    variant: 'motion-reveal-soft',
    step: 90,
  },
]

const setupHomeMotion = () => {
  if (typeof window === 'undefined') return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canObserve = 'IntersectionObserver' in window
  const prepared = new Set()

  revealGroups.forEach(({ selector, variant, step }) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (!(element instanceof HTMLElement) || prepared.has(element)) return

      prepared.add(element)
      element.classList.add('motion-reveal', variant)
      element.style.setProperty('--reveal-delay', `${Math.min(index * step, 520)}ms`)

      if (reduceMotion || !canObserve) {
        element.classList.add('is-visible')
      } else {
        revealObserver?.observe(element)
      }
    })
  })
}

onMounted(async () => {
  await nextTick()

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      })
    },
    {
      threshold: 0.08,
      rootMargin: '120px 0px 120px 0px',
    },
  )

  setupHomeMotion()
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
})
</script>

<style scoped>
.home-page {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  background: var(--color-bg);
  color: var(--color-text);
}

.home-page::after {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100vh;
  z-index: 2;
  pointer-events: none;
  background:
    radial-gradient(circle at 50% 42%, rgba(255, 107, 157, 0.1), transparent 35%),
    radial-gradient(circle at 20% 80%, rgba(168, 85, 247, 0.08), transparent 45%),
    linear-gradient(180deg, rgba(26, 10, 32, 0.45) 0%, rgba(26, 10, 32, 0.15) 50%, rgba(26, 10, 32, 0.6) 100%);
  content: "";
}

@media (max-width: 768px) {
  .home-page {
    min-height: 620px;
  }
}
</style>
