<template>
  <section class="visual-section">
    <div class="section-container">
      <div class="section-header">
        <span class="section-label">FEATURES</span>
        <h2>智能分析核心能力</h2>
        <p>基于自然语言处理技术，自动提取文本中的合规要素，构建智能化的跨境矿业合规分析体系。</p>
      </div>
      
      <div class="visual-content">
        <div class="features-grid">
          <div class="feature-card group">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h3>政策文本智能解析</h3>
            <p>自动识别政策文件中的合规要点与风险提示</p>
          </div>
          
          <div class="feature-card group">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3>风险等级自动评估</h3>
            <p>基于关键词分析实现风险等级智能化评定</p>
          </div>
          
          <div class="feature-card group">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h3>多维度合规分析</h3>
            <p>从地域、业务环节、主题类别等多视角进行联动分析</p>
          </div>
          
          <div class="feature-card group">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
            </div>
            <h3>可视化数据驾驶舱</h3>
            <p>直观展示合规数据分布与趋势分析</p>
          </div>
        </div>
        
        <div class="visual-charts">
          <div class="chart-card chart-card-primary">
            <div class="card-header">
              <div class="dot"></div>
              <div class="dot"></div>
              <div class="dot"></div>
            </div>
            <div class="card-content">
              <div class="chart-title">合规风险分布</div>
              <div class="chart-preview">
                <div class="chart-bar" style="height: 60%; animation-delay: 0.1s;"></div>
                <div class="chart-bar" style="height: 85%; animation-delay: 0.2s;"></div>
                <div class="chart-bar" style="height: 45%; animation-delay: 0.3s;"></div>
                <div class="chart-bar" style="height: 70%; animation-delay: 0.4s;"></div>
                <div class="chart-bar" style="height: 95%; animation-delay: 0.5s;"></div>
              </div>
            </div>
          </div>
          
          <div class="chart-card chart-card-secondary">
            <div class="card-header">
              <div class="dot"></div>
              <div class="dot"></div>
              <div class="dot"></div>
            </div>
            <div class="card-content">
              <div class="chart-title">政策主题分类</div>
              <div class="pie-preview">
                <div class="pie-center"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="section-footer">
        <button class="btn-primary" @click="navigateTo('/analysis')">
          进入数据驾驶舱
          <IconGlyph name="arrow-right" />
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
.visual-section {
  position: relative;
  z-index: 3;
  padding: 100px clamp(20px, 5vw, 64px);
  background: linear-gradient(180deg, var(--color-bg) 0%, var(--color-bg-soft) 100%);
}

.section-container {
  max-width: 1240px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-label {
  display: block;
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.18em;
  color: var(--color-primary);
  margin-bottom: 12px;
  text-transform: uppercase;
}

h2 {
  font-size: clamp(28px, 3.5vw, 42px);
  font-weight: 900;
  line-height: 1.2;
  margin: 0 0 20px;
  color: var(--color-text-light);
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-header p {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-muted);
  margin: 0;
  max-width: 600px;
  margin: 0 auto;
}

.visual-content {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.feature-card {
  position: relative;
  padding: 32px 24px;
  border-radius: var(--radius-xl);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-deep);
  text-align: center;
  transition: all 0.3s var(--ease-premium);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.feature-card:hover {
  border-color: var(--color-border-hover);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3), 0 0 30px rgba(201, 162, 39, 0.1);
  transform: translateY(-4px);
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  background: linear-gradient(90deg, transparent, rgba(201, 162, 39, 0.4), transparent);
  opacity: 0;
  transition: opacity 0.3s var(--ease-premium);
}

.feature-card:hover::before {
  opacity: 1;
}

.feature-icon {
  display: inline-flex;
  width: 52px;
  height: 52px;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
  margin-bottom: 16px;
  transition: all 0.3s var(--ease-premium);
}

.feature-card:hover .feature-icon {
  background: linear-gradient(135deg, var(--color-primary), rgba(180, 180, 180, 0.6));
  color: var(--color-bg);
  transform: scale(1.1);
}

.feature-icon svg {
  width: 24px;
  height: 24px;
}

.feature-card h3 {
  font-size: 15px;
  font-weight: 800;
  margin: 0 0 10px;
  color: var(--color-text-light);
}

.feature-card p {
  font-size: 13px;
  line-height: 1.6;
  margin: 0;
  color: var(--color-text-muted);
}

.visual-charts {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 28px;
}

.chart-card {
  position: relative;
  border-radius: var(--radius-xl);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  overflow: hidden;
  box-shadow: var(--shadow-deep);
  transition: all 0.3s var(--ease-premium);
  display: flex;
  flex-direction: column;
}

.chart-card:hover {
  border-color: var(--color-border-hover);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.4), 0 0 35px rgba(201, 162, 39, 0.1);
}

.card-header {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.3);
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(201, 162, 39, 0.4);
}

.dot:nth-child(2) {
  background: rgba(180, 180, 180, 0.4);
}

.dot:nth-child(3) {
  background: rgba(255, 255, 255, 0.3);
}

.card-content {
  padding: 24px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.chart-title {
  font-size: 14px;
  font-weight: 800;
  color: var(--color-text-light);
  margin-bottom: 20px;
}

.chart-preview {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 140px;
}

.chart-bar {
  width: 14%;
  border-radius: var(--radius-md);
  background: linear-gradient(180deg, var(--color-primary), rgba(180, 180, 180, 0.5));
  animation: chart-grow 1s var(--ease-premium) forwards;
  opacity: 0;
  transition: transform 0.3s var(--ease-premium);
}

.chart-card:hover .chart-bar {
  transform: scaleY(1.05);
}

@keyframes chart-grow {
  from {
    height: 0;
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.pie-preview {
  position: relative;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: conic-gradient(var(--color-primary) 60%, rgba(180, 180, 180, 0.5) 60% 85%, rgba(255, 255, 255, 0.2) 85%);
  margin: 0 auto;
  transition: transform 0.3s var(--ease-premium);
}

.chart-card:hover .pie-preview {
  transform: scale(1.05);
}

.pie-center {
  position: absolute;
  inset: 32%;
  border-radius: 50%;
  background: var(--color-bg-card);
}

.section-footer {
  text-align: center;
  margin-top: 48px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 54px;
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

@media (max-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .feature-card {
    padding: 28px 20px;
  }
}

@media (max-width: 768px) {
  .features-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .feature-card {
    padding: 24px 20px;
    flex-direction: row;
    text-align: left;
    align-items: flex-start;
    gap: 16px;
  }
  
  .feature-icon {
    margin-bottom: 0;
    flex-shrink: 0;
  }
  
  .feature-card h3 {
    margin: 0 0 6px;
  }
  
  .visual-charts {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .chart-preview {
    height: 120px;
  }
  
  .pie-preview {
    width: 120px;
    height: 120px;
  }
}
</style>
