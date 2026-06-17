<template>
  <section class="hero-center">
    <div class="hero-inner">
      <div class="hero-title-group">
        <span class="hero-label">COMPLIANCE INTELLIGENCE PLATFORM</span>
        <h1>三亚紫金矿业文本分析平台</h1>
        <p>基于公开政策文本与企业信息，构建跨境矿业合规智能分析系统</p>
      </div>
      
      <div class="hero-actions">
        <button class="btn-primary" @click="scrollToSection('library')">
          开始探索
          <IconGlyph name="arrow-right" />
        </button>
        <button class="btn-secondary" @click="scrollToSection('about')">
          了解项目
        </button>
      </div>
      
      <div class="hero-stats">
        <div class="stat-item">
          <span class="stat-value">{{ metrics.total }}</span>
          <span class="stat-label">合规文献</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-value">{{ metrics.keywords }}</span>
          <span class="stat-label">核心关键词</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-value">{{ metrics.sourceTypes }}</span>
          <span class="stat-label">来源维度</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import docs from '../../data/complianceDocs.json'
import IconGlyph from '../library/IconGlyph.vue'

const metrics = computed(() => {
  const sourceTypes = new Set(docs.map((item) => item.sourceType))
  const keywords = new Set(docs.flatMap((item) => item.keywords))
  
  return {
    total: docs.length,
    keywords: keywords.size,
    sourceTypes: sourceTypes.size,
  }
})

const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<style scoped>
.hero-center {
  position: relative;
  z-index: 3;
  display: flex;
  min-height: 90vh;
  align-items: center;
  justify-content: center;
  padding: 120px 24px 80px;
}

.hero-inner {
  position: relative;
  text-align: center;
  max-width: 800px;
}

.hero-inner::before {
  content: '';
  position: absolute;
  top: -80px;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(255, 107, 157, 0.15) 0%, transparent 70%);
  filter: blur(40px);
  animation: pulse-glow 4s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% {
    opacity: 0.6;
    transform: translateX(-50%) scale(1);
  }
  50% {
    opacity: 1;
    transform: translateX(-50%) scale(1.2);
  }
}

.hero-title-group {
  margin-bottom: 40px;
}

.hero-label {
  display: block;
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.18em;
  color: var(--color-primary);
  margin-bottom: 16px;
  text-transform: uppercase;
}

h1 {
  font-size: clamp(36px, 6vw, 62px);
  font-weight: 900;
  line-height: 1.15;
  margin: 0 0 20px;
  background: linear-gradient(135deg, var(--color-text-light) 60%, var(--color-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  font-size: clamp(16px, 2.2vw, 20px);
  line-height: 1.7;
  color: var(--color-text-muted);
  margin: 0;
  max-width: 600px;
  margin: 0 auto;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 60px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 56px;
  padding: 0 36px;
  border: none;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  color: var(--color-bg);
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.4s var(--ease-spring);
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(255, 107, 157, 0.3);
}

.btn-primary::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.2) 50%, transparent 70%);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}

.btn-primary:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 12px 40px rgba(255, 107, 157, 0.45);
}

.btn-primary:hover::before {
  transform: translateX(100%);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 56px;
  padding: 0 32px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-text-light);
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.hero-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 24px;
  border-radius: var(--radius-xl);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(12px);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-value {
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 900;
  color: var(--color-primary);
}

.stat-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;
}

.stat-divider {
  width: 1px;
  height: 48px;
  background: rgba(255, 255, 255, 0.1);
}

@media (max-width: 640px) {
  .hero-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .hero-stats {
    flex-wrap: wrap;
    gap: 20px;
  }
  
  .stat-divider {
    display: none;
  }
}
</style>
