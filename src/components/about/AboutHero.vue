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
  width: 80px;
  height: 80px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(168, 85, 247, 0.2));
  border: 2px solid var(--color-border);
  margin-bottom: 24px;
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
  font-size: 16px;
  line-height: 1.8;
  color: var(--color-text-muted);
  margin: 0 0 40px;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 48px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 36px;
  font-weight: 900;
  color: var(--color-primary);
}

.stat-label {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-top: 4px;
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
