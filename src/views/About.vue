<template>
  <main class="about-page">
    <div class="about-shell">
      <div class="about-header">
        <div class="header-title">
          <h1>项目介绍</h1>
          <p>深入了解三亚紫金矿业文本分析平台的核心能力与技术架构</p>
        </div>
        <nav class="about-nav">
          <button
            v-for="item in navItems"
            :key="item.id"
            class="nav-btn"
            :class="{ active: activeSection === item.id }"
            @click="scrollToSection(item.id)"
          >
            {{ item.label }}
          </button>
        </nav>
      </div>

      <div class="about-content">
        <div class="about-main">
          <section id="about-hero" class="content-card about-motion reveal-hero">
            <AboutHero />
          </section>
          <section id="about-standard" class="content-card about-motion reveal-standard">
            <AboutStandard />
          </section>
        </div>
        <div class="about-sidebar">
          <section id="about-dimensions" class="content-card about-motion reveal-dimensions">
            <AboutDimensions />
          </section>
        </div>
      </div>

      <section id="about-map" class="content-card about-motion reveal-map">
        <AboutMap />
      </section>

      <section id="about-stack" class="content-card about-motion reveal-stack">
        <AboutStack />
      </section>
    </div>

    <LibraryFooter />
  </main>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import LibraryFooter from '../components/library/LibraryFooter.vue'
import AboutHero from '../components/about/AboutHero.vue'
import AboutStandard from '../components/about/AboutStandard.vue'
import AboutDimensions from '../components/about/AboutDimensions.vue'
import AboutStack from '../components/about/AboutStack.vue'
import AboutMap from '../components/about/AboutMap.vue'

const search = ref('')
const activeSection = ref('about-hero')

const navItems = [
  { id: 'about-hero', label: '项目概述' },
  { id: 'about-standard', label: '合规标准' },
  { id: 'about-dimensions', label: '分析维度' },
  { id: 'about-map', label: '业务版图' },
  { id: 'about-stack', label: '技术栈' }
]

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const observedElements = new WeakSet()
let revealObserver
let navObserver

const setupAboutMotion = () => {
  if (typeof window === 'undefined') return
  const targets = document.querySelectorAll('.about-page .about-motion')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canObserve = 'IntersectionObserver' in window

  if (reduceMotion || !canObserve) {
    targets.forEach(el => el.classList.add('is-visible'))
    return
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver?.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '100px 0px 100px 0px'
      }
    )
  }

  targets.forEach(el => {
    if (!(el instanceof HTMLElement) || observedElements.has(el)) return
    observedElements.add(el)
    revealObserver.observe(el)
  })
}

const setupNavObserver = () => {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return

  const sections = document.querySelectorAll('.about-page .content-card')

  if (!navObserver) {
    navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            activeSection.value = entry.target.id
          }
        })
      },
      {
        threshold: 0,
        rootMargin: '-40% 0px -40% 0px'
      }
    )
  }

  sections.forEach(el => {
    if (el instanceof HTMLElement) {
      navObserver.observe(el)
    }
  })
}

onMounted(async () => {
  await nextTick()
  setupAboutMotion()
  setupNavObserver()
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
  navObserver?.disconnect()
})
</script>

<style scoped>
.about-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: var(--color-text);
}

.about-shell {
  position: relative;
  z-index: 1;
  width: min(1600px, calc(100% - 48px));
  max-width: 1600px;
  margin: 0 auto;
  padding: clamp(60px, 8vw, 100px) 0 92px;
}

.about-header {
  margin-bottom: 48px;
}

.header-title {
  margin-bottom: 32px;
}

.header-title h1 {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 12px;
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-title p {
  font-size: 16px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.7;
}

.about-nav {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px;
  border-radius: var(--radius-xl);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(201, 162, 39, 0.1);
}

.nav-btn {
  padding: 12px 24px;
  border: none;
  border-radius: var(--radius-lg);
  background: transparent;
  color: var(--color-text-muted);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.nav-btn:hover {
  color: var(--color-text-light);
  background: rgba(201, 162, 39, 0.08);
}

.nav-btn.active {
  color: #c9a227;
  background: rgba(201, 162, 39, 0.15);
  box-shadow: 0 0 20px rgba(201, 162, 39, 0.1);
}

.about-content {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 32px;
  margin-bottom: 32px;
}

.about-main {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.about-sidebar {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.content-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  scroll-margin-top: 120px;
}

#about-map {
  width: 100%;
  margin-bottom: 32px;
}

#about-stack {
  width: 100%;
}

.about-motion {
  opacity: 0;
  filter: blur(8px);
  transform: translate3d(0, 26px, 0) scale(0.99);
  transition:
    opacity 0.76s var(--ease-premium),
    filter 0.76s var(--ease-premium),
    transform 0.76s var(--ease-premium);
  will-change: opacity, filter, transform;
}

.about-motion.is-visible {
  opacity: 1;
  filter: blur(0);
  transform: translate3d(0, 0, 0) scale(1);
}

.reveal-hero {
  transition-delay: 50ms;
}

.reveal-standard {
  transition-delay: 150ms;
}

.reveal-dimensions {
  transition-delay: 250ms;
}

.reveal-map {
  transition-delay: 300ms;
}

.reveal-stack {
  transition-delay: 350ms;
}

@media (max-width: 1024px) {
  .about-content {
    grid-template-columns: 1fr;
  }
  
  .about-sidebar {
    order: -1;
  }
  
  .about-shell {
    width: min(1600px, calc(100% - 32px));
  }
}

@media (max-width: 768px) {
  .about-shell {
    width: min(1600px, calc(100% - 24px));
    padding: clamp(48px, 6vw, 80px) 0 80px;
  }
  
  .about-content {
    gap: 24px;
    margin-bottom: 24px;
  }
  
  #about-map {
    margin-bottom: 24px;
  }
}

@media (max-width: 480px) {
  .about-nav {
    padding: 8px;
    gap: 8px;
  }
  
  .nav-btn {
    padding: 10px 16px;
    font-size: 13px;
  }
}
</style>
