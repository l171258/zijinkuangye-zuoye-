<template>
  <main class="home-page">
    <ParticleBackground />
    
    <section class="home-hero-new">
      <div class="hero-left">
        <HeroCenter />
      </div>
      <div class="hero-right">
        <div class="hero-stats-panel">
          <div class="stat-item-vertical">
            <span class="stat-value-lg">{{ metrics.total }}</span>
            <span class="stat-label-lg">合规文献</span>
          </div>
          <div class="stat-item-vertical">
            <span class="stat-value-lg">{{ metrics.keywords }}</span>
            <span class="stat-label-lg">核心关键词</span>
          </div>
          <div class="stat-item-vertical">
            <span class="stat-value-lg">{{ metrics.sourceTypes }}</span>
            <span class="stat-label-lg">来源维度</span>
          </div>
        </div>
      </div>
    </section>
    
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
import ParticleBackground from '../components/home/ParticleBackground.vue'
import HomeCtaSection from '../components/home/HomeCtaSection.vue'
import HomeFooter from '../components/home/HomeFooter.vue'
import HomeStatsSection from '../components/home/HomeStatsSection.vue'
import HomeVisualSection from '../components/home/HomeVisualSection.vue'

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
      '.visual-section .section-label, .visual-section h2, .visual-section .section-header > p',
    variant: 'motion-reveal-soft',
    step: 85,
  },
  {
    selector: '.visual-section .feature-card',
    variant: 'motion-reveal-card',
    step: 70,
  },
  {
    selector: '.visual-section .chart-card',
    variant: 'motion-reveal-card',
    step: 80,
  },
  {
    selector: '.visual-section .section-footer',
    variant: 'motion-reveal-soft',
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



.home-hero-new {
  position: relative;
  z-index: 3;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 48px;
  min-height: calc(100vh - 80px);
  padding: 120px clamp(20px, 4vw, 64px) 80px;
  align-items: center;
}

.hero-left {
  flex: 1;
}

.hero-right {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero-stats-panel {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px;
  border-radius: var(--radius-2xl);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(201, 162, 39, 0.1);
  backdrop-filter: blur(20px);
}

.stat-item-vertical {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px;
  border-radius: var(--radius-xl);
  background: rgba(201, 162, 39, 0.05);
  transition: all 0.3s var(--ease-premium);
}

.stat-item-vertical:hover {
  background: rgba(201, 162, 39, 0.1);
  transform: translateY(-4px);
}

.stat-value-lg {
  font-size: clamp(48px, 8vw, 72px);
  font-weight: 900;
  color: var(--color-primary);
}

.stat-label-lg {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;
}

@media (max-width: 1024px) {
  .home-hero-new {
    grid-template-columns: 1fr;
    min-height: auto;
    padding: 100px 20px 60px;
    gap: 40px;
  }
  
  .hero-right {
    order: -1;
  }
  
  .hero-stats-panel {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
    padding: 24px;
  }
  
  .stat-item-vertical {
    flex: 1;
    min-width: 120px;
  }
  
  .stat-value-lg {
    font-size: clamp(32px, 10vw, 48px);
  }
}

@media (max-width: 768px) {
  .home-page {
    min-height: 620px;
  }
  
  .hero-stats-panel {
    flex-direction: column;
  }
  
  .stat-item-vertical {
    min-width: auto;
  }
}
</style>
