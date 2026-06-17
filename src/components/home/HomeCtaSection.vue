<template>
  <section class="cta-section">
    <div class="cta-panel">
      <div class="cta-content">
        <span class="cta-label">START YOUR ANALYSIS</span>
        <h2>开启跨境矿业合规智能分析之旅</h2>
        <p>基于丰富的政策文本与企业信息，为您提供全方位的合规风险分析服务</p>
      </div>
      
      <div class="cta-actions">
        <button class="btn-primary" @click="navigateTo('/library')">
          浏览文本库
          <IconGlyph name="arrow-right" />
        </button>
        <button class="btn-secondary" @click="navigateTo('/analysis')">
          查看数据分析
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
import IconGlyph from '../library/IconGlyph.vue'

const router = useRouter()

const navigateTo = (path) => {
  router.push(path)
}
</script>

<style scoped>
.cta-section {
  position: relative;
  z-index: 3;
  padding: 80px clamp(20px, 5vw, 64px);
  background: 
    radial-gradient(ellipse at 20% 50%, rgba(255, 107, 157, 0.1), transparent 50%),
    radial-gradient(ellipse at 80% 50%, rgba(168, 85, 247, 0.08), transparent 50%),
    linear-gradient(180deg, var(--color-bg-soft) 0%, var(--color-bg) 100%);
}

.cta-panel {
  max-width: 900px;
  margin: 0 auto;
  padding: 48px 56px;
  border-radius: var(--radius-xl);
  background: 
    linear-gradient(145deg, rgba(0, 212, 255, 0.08), rgba(168, 85, 247, 0.04)),
    rgba(26, 39, 68, 0.6);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-deep);
  backdrop-filter: blur(20px);
  text-align: center;
}

.cta-content {
  margin-bottom: 32px;
}

.cta-label {
  display: block;
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.2em;
  color: var(--color-primary);
  margin-bottom: 12px;
  text-transform: uppercase;
}

h2 {
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 900;
  line-height: 1.25;
  margin: 0 0 16px;
  color: var(--color-text-light);
}

p {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-muted);
  margin: 0;
  max-width: 500px;
  margin: 0 auto;
}

.cta-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 54px;
  padding: 0 32px;
  border: none;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--color-bg);
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-spring);
}

.btn-primary:hover {
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  transform: translateY(-3px);
  box-shadow: var(--shadow-glow);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 54px;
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

@media (max-width: 640px) {
  .cta-panel {
    padding: 32px 24px;
  }
  
  .cta-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
