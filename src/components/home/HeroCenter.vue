<template>
  <section class="hero-center">
    <div class="hero-inner">
      <div class="hero-header">
        <span class="hero-label">COMPLIANCE INTELLIGENCE PLATFORM</span>
      </div>
      
      <div class="hero-content">
        <h1 class="hero-title" data-text="三亚紫金矿业文本分析平台">
          <span v-for="(char, index) in titleChars" :key="index" class="title-char" :style="{ '--delay': index * 0.1 + 's' }">
            {{ char }}
          </span>
        </h1>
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
      
      <div class="hero-scroll-hint">
        <div class="scroll-arrow"></div>
        <span>向下滚动探索更多</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import IconGlyph from '../library/IconGlyph.vue'

const titleChars = ref('三亚紫金矿业文本分析平台'.split(''))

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
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px clamp(20px, 4vw, 48px) 60px;
  width: 100%;
}

.hero-inner {
  position: relative;
  text-align: center;
  max-width: 900px;
  width: 100%;
}

.hero-inner::before {
  content: '';
  position: absolute;
  top: -120px;
  left: 50%;
  transform: translateX(-50%);
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(201, 162, 39, 0.18) 0%, rgba(180, 180, 180, 0.08) 40%, transparent 70%);
  filter: blur(60px);
  animation: gold-gray-pulse 6s ease-in-out infinite;
}

@keyframes gold-gray-pulse {
  0%, 100% {
    opacity: 0.7;
    transform: translateX(-50%) scale(1);
  }
  50% {
    opacity: 1;
    transform: translateX(-50%) scale(1.3);
  }
}

.hero-inner::after {
  content: '';
  position: absolute;
  top: -60px;
  left: 50%;
  transform: translateX(-50%);
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, rgba(201, 162, 39, 0.25) 0%, transparent 60%);
  filter: blur(35px);
  animation: inner-glow 3s ease-in-out infinite;
}

@keyframes inner-glow {
  0%, 100% {
    opacity: 0.5;
  }
  50% {
    opacity: 0.8;
  }
}

.hero-header {
  margin-bottom: 24px;
}

.hero-label {
  display: inline-block;
  font-size: 11px;
  font-weight: 950;
  letter-spacing: 0.2em;
  color: var(--color-primary);
  padding: 8px 16px;
  border-radius: var(--radius-full);
  border: 1px solid rgba(201, 162, 39, 0.3);
  background: rgba(201, 162, 39, 0.08);
  animation: label-shimmer 4s ease-in-out infinite;
}

@keyframes label-shimmer {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.85;
    filter: brightness(1.2);
  }
}

.hero-content {
  margin-bottom: 40px;
}

.hero-title {
  font-size: clamp(40px, 7vw, 72px);
  font-weight: 900;
  line-height: 1.1;
  margin: 0 0 24px;
  display: inline-block;
}

.title-char {
  display: inline-block;
  background: linear-gradient(135deg, var(--color-text-light) 40%, var(--color-primary) 70%, var(--color-secondary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% 200%;
  animation: char-reveal 0.8s ease-out forwards, char-gradient 6s ease-in-out infinite;
  animation-delay: var(--delay), calc(var(--delay) + 1s);
  opacity: 0;
  transform: translateY(30px) scale(0.8);
}

@keyframes char-reveal {
  0% {
    opacity: 0;
    transform: translateY(30px) scale(0.8);
    filter: blur(8px);
  }
  50% {
    opacity: 0.8;
    transform: translateY(-5px) scale(1.05);
    filter: blur(2px);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

@keyframes char-gradient {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

p {
  font-size: clamp(16px, 2.2vw, 22px);
  line-height: 1.75;
  color: var(--color-text-muted);
  margin: 0;
  max-width: 650px;
  margin: 0 auto;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 80px;
  margin-bottom: 40px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 58px;
  padding: 0 40px;
  border: none;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: var(--color-bg);
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.4s var(--ease-spring);
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(201, 162, 39, 0.35);
}

.btn-primary::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.25) 50%, transparent 70%);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}

.btn-primary::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-secondary));
  opacity: 0;
  z-index: -1;
  transition: opacity 0.4s var(--ease-premium);
}

.btn-primary:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 12px 40px rgba(201, 162, 39, 0.5), 0 0 20px rgba(180, 180, 180, 0.15);
}

.btn-primary:hover::before {
  transform: translateX(100%);
}

.btn-primary:hover::after {
  opacity: 0.3;
}

.btn-primary:active {
  transform: translateY(-2px) scale(0.98);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 58px;
  padding: 0 36px;
  border: 1px solid rgba(201, 162, 39, 0.3);
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-text-light);
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
  position: relative;
  overflow: hidden;
}

.btn-secondary::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.1), rgba(180, 180, 180, 0.05));
  opacity: 0;
  transition: opacity 0.3s var(--ease-premium);
}

.btn-secondary:hover {
  background: rgba(201, 162, 39, 0.08);
  border-color: rgba(201, 162, 39, 0.5);
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(201, 162, 39, 0.15);
}

.btn-secondary:hover::before {
  opacity: 1;
}

.btn-secondary:active {
  transform: translateY(0) scale(0.98);
}

.hero-scroll-hint {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--color-text-muted);
  font-size: 12px;
  font-weight: 700;
  animation: scroll-bounce 2s ease-in-out infinite;
}

.scroll-arrow {
  width: 24px;
  height: 36px;
  border: 2px solid rgba(201, 162, 39, 0.5);
  border-radius: var(--radius-full);
  position: relative;
}

.scroll-arrow::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 6px;
  height: 6px;
  background: var(--color-primary);
  border-radius: 50%;
  animation: scroll-dot 2s ease-in-out infinite;
}

@keyframes scroll-dot {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
  50% {
    transform: translateX(-50%) translateY(16px);
    opacity: 0.5;
  }
}

@keyframes scroll-bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(8px);
  }
}

@media (max-width: 640px) {
  .hero-center {
    padding: 100px 20px 60px;
    min-height: auto;
  }
  
  .hero-actions {
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 280px;
    margin-left: auto;
    margin-right: auto;
  }
  
  .hero-actions button {
    width: 100%;
    justify-content: center;
  }
}
</style>
