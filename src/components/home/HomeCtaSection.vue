<template>
  <section class="cta-section">
    <div class="cta-inner">
      <div class="cta-panel">
        <div class="cta-decoration cta-decoration-top"></div>
        <div class="cta-decoration cta-decoration-bottom"></div>
        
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
      
      <div class="cta-features">
        <div class="cta-feature-item">
          <div class="cta-feature-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
            </svg>
          </div>
          <span>100+政策文件</span>
        </div>
        <div class="cta-feature-item">
          <div class="cta-feature-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10m-6 0a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m0 0V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z"></path>
            </svg>
          </div>
          <span>多维度分析</span>
        </div>
        <div class="cta-feature-item">
          <div class="cta-feature-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <span>实时风险评估</span>
        </div>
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
    radial-gradient(ellipse at 20% 50%, rgba(201, 162, 39, 0.12), transparent 50%),
    radial-gradient(ellipse at 80% 50%, rgba(180, 180, 180, 0.06), transparent 50%),
    radial-gradient(ellipse at 50% 0%, rgba(184, 134, 11, 0.06), transparent 40%),
    linear-gradient(180deg, var(--color-bg-soft) 0%, var(--color-bg) 100%);
}

.cta-inner {
  max-width: 1000px;
  margin: 0 auto;
}

.cta-panel {
  position: relative;
  padding: 56px 64px;
  border-radius: var(--radius-2xl);
  background: 
    linear-gradient(145deg, rgba(201, 162, 39, 0.08), rgba(180, 180, 180, 0.04)),
    rgba(26, 18, 35, 0.6);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-deep);
  backdrop-filter: blur(20px);
  text-align: center;
  overflow: hidden;
}

.cta-decoration {
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(201, 162, 39, 0.4), transparent);
  opacity: 0;
  transition: opacity 0.5s var(--ease-premium);
}

.cta-panel:hover .cta-decoration {
  opacity: 1;
}

.cta-decoration-top {
  top: 0;
}

.cta-decoration-bottom {
  bottom: 0;
}

.cta-content {
  margin-bottom: 36px;
  position: relative;
  z-index: 1;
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
  font-size: clamp(26px, 3vw, 40px);
  font-weight: 900;
  line-height: 1.25;
  margin: 0 0 16px;
  color: var(--color-text-light);
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

p {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-muted);
  margin: 0;
  max-width: 550px;
  margin: 0 auto;
}

.cta-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  position: relative;
  z-index: 1;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 56px;
  padding: 0 36px;
  border: none;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: var(--color-bg);
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-spring);
  position: relative;
  overflow: hidden;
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
  transform: translateY(-3px);
  box-shadow: 0 12px 40px rgba(201, 162, 39, 0.35);
}

.btn-primary:hover::before {
  transform: translateX(100%);
}

.btn-primary:active {
  transform: translateY(-1px) scale(0.98);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 56px;
  padding: 0 36px;
  border: 1px solid rgba(201, 162, 39, 0.3);
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-text-light);
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.btn-secondary:hover {
  background: rgba(201, 162, 39, 0.08);
  border-color: rgba(201, 162, 39, 0.5);
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(201, 162, 39, 0.15);
}

.btn-secondary:active {
  transform: translateY(0) scale(0.98);
}

.cta-features {
  display: flex;
  justify-content: center;
  gap: 48px;
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--color-border);
}

.cta-feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cta-feature-icon {
  display: flex;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
  transition: all 0.3s var(--ease-premium);
}

.cta-feature-item:hover .cta-feature-icon {
  background: rgba(201, 162, 39, 0.15);
  transform: scale(1.1);
}

.cta-feature-icon svg {
  width: 18px;
  height: 18px;
}

.cta-feature-item span {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-muted);
  transition: color 0.3s var(--ease-premium);
}

.cta-feature-item:hover span {
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .cta-panel {
    padding: 40px 24px;
  }
  
  .cta-actions {
    flex-direction: column;
    align-items: center;
    gap: 16px;
    width: 100%;
    max-width: 280px;
    margin-left: auto;
    margin-right: auto;
  }
  
  .cta-actions button {
    width: 100%;
    justify-content: center;
  }
  
  .cta-features {
    flex-direction: column;
    align-items: center;
    gap: 16px;
    margin-top: 36px;
    padding-top: 24px;
  }
}

@media (max-width: 480px) {
  .cta-panel {
    padding: 32px 20px;
  }
  
  h2 {
    font-size: 22px;
  }
  
  p {
    font-size: 14px;
  }
}
</style>
