<template>
  <section class="about-hero">
    <div class="hero-content">
      <div class="hero-logo">
        <IconGlyph name="globe" />
      </div>
      <h1>三亚紫金矿业文本分析平台</h1>
      <p class="hero-description">
        本项目旨在构建一个基于自然语言处理技术的跨境矿业合规智能分析系统，通过对公开政策文本与企业信息的采集、清洗与分析，为矿业企业提供全方位的合规风险评估服务。
      </p>
      <div class="hero-stats">
        <div class="stat-item">
          <span class="stat-value">6</span>
          <span class="stat-label">核心功能模块</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">100+</span>
          <span class="stat-label">合规文献</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">50+</span>
          <span class="stat-label">特征关键词</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import IconGlyph from '../library/IconGlyph.vue'
</script>

<style scoped>
.about-hero {
  text-align: center;
  padding: 40px 0 60px;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-logo {
  display: inline-flex;
  width: 88px;
  height: 88px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.15), rgba(180, 180, 180, 0.08));
  border: 2px solid rgba(201, 162, 39, 0.2);
  margin-bottom: 28px;
}

.hero-logo .icon-glyph {
  width: 40px;
  height: 40px;
  color: var(--color-primary);
}

h1 {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 900;
  line-height: 1.2;
  margin: 0 0 20px;
  background: linear-gradient(135deg, var(--color-text-light) 60%, var(--color-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-description {
  font-size: 17px;
  line-height: 1.85;
  color: var(--color-text-muted);
  margin: 0 0 48px;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: clamp(32px, 8vw, 64px);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: clamp(32px, 5vw, 44px);
  font-weight: 900;
  color: var(--color-primary);
}

.stat-label {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-top: 6px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

@media (max-width: 640px) {
  .hero-stats {
    gap: 24px;
  }
  
  .stat-value {
    font-size: 28px;
  }
}
</style>
