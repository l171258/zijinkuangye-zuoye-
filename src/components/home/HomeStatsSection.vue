<template>
  <section class="stats-section">
    <div class="section-container">
      <div class="section-header">
        <div class="header-left">
          <span class="label">DATA INTELLIGENCE OVERVIEW</span>
          <h2>数据智能概览</h2>
        </div>
        <div class="header-right">
          <p>基于已采集的公开文本资料，提取来源类型、合规主题、关键词与风险等级，形成课程项目的数据基础。</p>
        </div>
      </div>
      
      <div class="stats-grid-new">
        <div class="stats-main-area">
          <article class="stat-card stat-card-main group">
            <div class="stat-main-bg">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
                <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path>
              </svg>
            </div>
            <div class="stat-main-content">
              <span class="meta-label">已整理文献总数</span>
              <strong class="number-display">{{ metrics.total }}</strong>
              <p class="desc">汇集自三亚自贸港政策、跨国企业公开信息、国际行业规则与海外运营风险资料的合规文本语料库。</p>
            </div>
          </article>
          
          <div class="stats-cards-grid">
            <article class="stat-card stat-card-small group">
              <span class="stat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </span>
              <span class="meta-label">政策法规文献</span>
              <strong class="number-display">{{ metrics.policies }}</strong>
              <div class="trend-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
                <span>+12% 本月新增</span>
              </div>
            </article>
            
            <article class="stat-card stat-card-small group">
              <span class="stat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <path d="M16 8h2"></path>
                  <path d="M16 12h2"></path>
                  <path d="M16 16h2"></path>
                  <path d="M6 8h6v8H6z"></path>
                </svg>
              </span>
              <span class="meta-label">行业与企业动态</span>
              <strong class="number-display">{{ metrics.news }}</strong>
              <p class="sub-info">每日全球自动更新</p>
            </article>
            
            <article class="stat-card stat-card-small group">
              <span class="stat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>
              </span>
              <span class="meta-label">上市公司披露</span>
              <strong class="number-display">{{ metrics.company }}</strong>
              <p class="sub-info">合规披露</p>
            </article>
            
            <article class="stat-card stat-card-small stat-card-alert group">
              <span class="stat-icon alert-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                  <line x1="12" y1="9" x2="12" y2="13"></line>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
              </span>
              <span class="meta-label">合规风险预警</span>
              <strong class="number-display alert">{{ metrics.highRisk }}</strong>
              <div class="alert-pill">
                <span>需要立即关注</span>
              </div>
            </article>
          </div>
        </div>
        
        <div class="stats-sidebar">
          <article class="stat-card stat-card-keyword group">
            <div class="keyword-header">
              <span class="meta-label">AI 提取合规关键词</span>
              <strong class="number-display gold">{{ metrics.keywords }}</strong>
            </div>
            <p class="desc">采用智能化自然语言处理技术抽取的跨境矿业合规核心词云。</p>
            <div class="keyword-cloud">
              <span class="cloud-tag">ESG</span>
              <span class="cloud-tag">LEGAL</span>
              <span class="cloud-tag">RISK</span>
              <span class="cloud-tag">MINING</span>
              <span class="cloud-tag">COMPLIANCE</span>
              <span class="cloud-tag">CROSS-BORDER</span>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  metrics: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
.stats-section {
  position: relative;
  z-index: 3;
  overflow: hidden;
  padding: 100px clamp(20px, 5vw, 64px);
  background:
    radial-gradient(circle at 12% 12%, rgba(201, 162, 39, 0.12), transparent 30%),
    radial-gradient(circle at 86% 0%, rgba(180, 180, 180, 0.08), transparent 36%),
    radial-gradient(circle at 50% 100%, rgba(184, 134, 11, 0.08), transparent 42%),
    radial-gradient(circle at 80% 80%, rgba(201, 162, 39, 0.05), transparent 50%),
    linear-gradient(180deg, var(--color-bg) 0%, rgba(30, 25, 20, 0.95) 30%, rgba(25, 20, 15, 0.98) 70%, var(--color-bg) 100%);
  color: var(--color-text);
}

.stats-section::before {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(201, 162, 39, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(201, 162, 39, 0.04) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: linear-gradient(180deg, transparent, #000 10%, #000 85%, transparent);
  content: "";
}

.stats-section::after {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(201, 162, 39, 0.2), transparent);
  content: "";
}

.section-container {
  max-width: 1300px;
  margin: 0 auto;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 48px;
  margin-bottom: 48px;
}

.header-left {
  flex: 1;
}

.header-right {
  flex: 1.2;
}

.section-header .label {
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.1em;
}

.section-header h2 {
  margin: 12px 0 0;
  font-size: clamp(28px, 3.5vw, 48px);
  font-weight: 850;
  line-height: 1.14;
  color: var(--color-text-light);
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-header p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 16px;
  line-height: 1.7;
}

.stats-grid-new {
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  gap: 24px;
}

.stats-main-area {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.stats-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.stats-sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.stat-card {
  position: relative;
  overflow: hidden;
  padding: clamp(24px, 3vw, 34px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-xl);
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)),
    rgba(20, 20, 20, 0.4);
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(24px) saturate(1.2);
  -webkit-backdrop-filter: blur(24px) saturate(1.2);
  transition: all 0.45s var(--ease-premium);
}

.stat-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.08) 0%, rgba(180, 180, 180, 0.04) 50%, transparent 100%);
  opacity: 0;
  transition: opacity 0.45s var(--ease-premium);
}

.stat-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  opacity: 1;
}

.stat-card:hover {
  transform: translateY(-8px);
  border-color: rgba(201, 162, 39, 0.25);
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.04)),
    rgba(20, 20, 20, 0.5);
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.4),
    0 0 40px rgba(201, 162, 39, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

.stat-card:hover::before {
  opacity: 1;
}

.stat-card:hover::after {
  background: linear-gradient(90deg, transparent, rgba(201, 162, 39, 0.4), transparent);
}

.stat-card-main {
  min-height: 180px;
  padding: 32px;
  position: relative;
  overflow: hidden;
}

.stat-main-bg {
  position: absolute;
  top: -20px;
  right: -20px;
  color: var(--color-primary);
  opacity: 0.06;
  width: 180px;
  height: 180px;
  pointer-events: none;
  transition: transform 0.8s var(--ease-premium), opacity 0.8s var(--ease-premium);
}

.stat-card-main:hover .stat-main-bg {
  transform: scale(1.06) rotate(-3deg);
  opacity: 0.12;
}

.stat-main-content {
  position: relative;
  z-index: 1;
}

.stat-icon {
  display: inline-grid;
  width: 28px;
  height: 28px;
  place-items: center;
  color: var(--color-primary);
  transition: transform 0.45s var(--ease-spring), color 0.3s var(--ease-premium);
  margin-bottom: 16px;
}

.stat-card:hover .stat-icon {
  transform: scale(1.1);
  color: var(--color-primary-light);
}

.meta-label {
  display: block;
  color: rgba(255, 255, 255, 0.55);
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.number-display {
  display: block;
  color: var(--color-text-light);
  font-size: clamp(42px, 5vw, 64px);
  font-weight: 850;
  line-height: 1.1;
  margin: 8px 0 12px;
  transition: color 0.3s var(--ease-premium);
}

.stat-card:hover .number-display {
  color: var(--color-primary-light);
}

.number-display.gold {
  color: var(--color-gold);
}

.number-display.alert {
  color: var(--color-danger);
}

.desc {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 15px;
  line-height: 1.6;
}

.sub-info {
  margin: auto 0 0;
  color: rgba(255, 255, 255, 0.45);
  font-size: 12px;
  font-weight: 800;
}

.stat-card-small {
  min-height: 200px;
  display: flex;
  flex-direction: column;
}

.stat-card-small .number-display {
  font-size: clamp(32px, 4vw, 48px);
}

.trend-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.1);
  border: 1px solid rgba(201, 162, 39, 0.2);
  color: var(--color-primary);
  font-size: 11px;
  font-weight: 900;
  margin-top: auto;
}

.trend-badge svg {
  color: var(--color-success);
}

.stat-card-keyword {
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.keyword-header {
  display: flex;
  align-items: baseline;
  gap: 16px;
}

.keyword-header .number-display {
  margin: 0;
  font-size: clamp(32px, 4vw, 48px);
}

.keyword-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cloud-tag {
  padding: 8px 14px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
  font-size: 11px;
  font-weight: 900;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: all 0.3s var(--ease-premium);
}

.stat-card-keyword:hover .cloud-tag {
  border-color: rgba(201, 162, 39, 0.3);
  color: var(--color-primary);
  background: rgba(201, 162, 39, 0.08);
}

.cloud-tag:hover {
  transform: scale(1.06);
  border-color: rgba(201, 162, 39, 0.5);
  background: rgba(201, 162, 39, 0.15);
  color: var(--color-primary-light);
}

.stat-card-small.stat-card-alert {
  border-left: 4px solid var(--color-danger);
}

.stat-card-small.stat-card-alert::before {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.05) 0%, transparent 50%);
}

.stat-card-small.stat-card-alert .alert-icon {
  color: var(--color-danger);
}

.stat-card-small.stat-card-alert .number-display {
  font-size: clamp(36px, 5vw, 56px);
}

.alert-pill {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: var(--radius-md);
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  color: var(--color-danger);
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-top: auto;
}

@media (max-width: 1024px) {
  .stats-grid-new {
    grid-template-columns: 1fr;
  }
  
  .stats-sidebar {
    order: -1;
  }
}

@media (max-width: 768px) {
  .section-header {
    flex-direction: column;
    gap: 20px;
  }
  
  .stats-cards-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .stats-section {
    padding: 64px 18px;
  }
  
  .stat-card-main {
    padding: 24px;
    min-height: auto;
  }
  
  .stat-card-keyword {
    padding: 20px;
  }
  
  .keyword-cloud {
    gap: 8px;
  }
  
  .cloud-tag {
    padding: 6px 12px;
    font-size: 10px;
  }
}
</style>
