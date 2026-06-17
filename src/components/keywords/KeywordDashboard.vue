<template>
  <section class="keyword-dashboard">
    <div class="dashboard-header">
      <h3>关联数据透视</h3>
      <span v-if="keyword" class="active-keyword-tag">{{ keyword }}</span>
    </div>
    
    <div class="dashboard-grid">
      <div class="dashboard-card">
        <div class="card-header">
          <IconGlyph name="file-text" />
          <span>关联文献数量</span>
        </div>
        <div class="card-content">
          <strong class="metric-value">{{ docCount }}</strong>
          <span class="metric-label">篇文献</span>
        </div>
      </div>
      
      <div class="dashboard-card">
        <div class="card-header">
          <IconGlyph name="alert-triangle" />
          <span>风险等级分布</span>
        </div>
        <div class="card-content">
          <div class="risk-bars">
            <div class="risk-bar risk-high">
              <span class="bar-label">高</span>
              <div class="bar-fill" :style="{ width: getRiskPercent('高') + '%' }"></div>
              <span class="bar-value">{{ riskLevels.高 }}</span>
            </div>
            <div class="risk-bar risk-medium">
              <span class="bar-label">中</span>
              <div class="bar-fill" :style="{ width: getRiskPercent('中') + '%' }"></div>
              <span class="bar-value">{{ riskLevels.中 }}</span>
            </div>
            <div class="risk-bar risk-low">
              <span class="bar-label">低</span>
              <div class="bar-fill" :style="{ width: getRiskPercent('低') + '%' }"></div>
              <span class="bar-value">{{ riskLevels.低 }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="dashboard-card">
        <div class="card-header">
          <IconGlyph name="activity" />
          <span>业务阶段分布</span>
        </div>
        <div class="card-content">
          <div class="stage-list">
            <div 
              v-for="stage in businessStages.slice(0, 4)" 
              :key="stage.name" 
              class="stage-item"
            >
              <span class="stage-name">{{ stage.name }}</span>
              <span class="stage-count">{{ stage.count }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="dashboard-card">
        <div class="card-header">
          <IconGlyph name="pie-chart" />
          <span>政策主题分类</span>
        </div>
        <div class="card-content">
          <div class="category-list">
            <div 
              v-for="cat in categories.slice(0, 4)" 
              :key="cat.name" 
              class="category-item"
            >
              <span class="category-name">{{ cat.name }}</span>
              <span class="category-count">{{ cat.count }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import IconGlyph from '../library/IconGlyph.vue'

const props = defineProps({
  keyword: {
    type: String,
    default: ''
  },
  docCount: {
    type: Number,
    required: true
  },
  riskLevels: {
    type: Object,
    required: true
  },
  businessStages: {
    type: Array,
    required: true
  },
  categories: {
    type: Array,
    required: true
  }
})

const getRiskPercent = (level) => {
  if (!props.docCount) return 0
  return Math.round((props.riskLevels[level] / props.docCount) * 100)
}
</script>

<style scoped>
.keyword-dashboard {
  margin-bottom: 32px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.dashboard-header h3 {
  font-size: 18px;
  font-weight: 900;
  color: var(--color-text);
  margin: 0;
}

.active-keyword-tag {
  padding: 6px 14px;
  border-radius: var(--radius-full);
  background: rgba(0, 212, 255, 0.15);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 900;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.dashboard-card {
  padding: 20px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.card-header .icon-glyph {
  color: var(--color-primary);
  font-size: 18px;
}

.card-header span {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-text-muted);
}

.card-content {
  display: flex;
  flex-direction: column;
}

.metric-value {
  font-size: 36px;
  font-weight: 900;
  color: var(--color-primary);
  margin-bottom: 4px;
}

.metric-label {
  font-size: 13px;
  color: var(--color-text-muted);
}

.risk-bars {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.risk-bar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bar-label {
  width: 20px;
  font-size: 12px;
  font-weight: 700;
}

.risk-high .bar-label { color: var(--color-danger); }
.risk-medium .bar-label { color: var(--color-warning); }
.risk-low .bar-label { color: var(--color-success); }

.bar-fill {
  flex: 1;
  height: 8px;
  border-radius: var(--radius-full);
  transition: width 0.5s var(--ease-premium);
}

.risk-high .bar-fill { background: var(--color-danger); }
.risk-medium .bar-fill { background: var(--color-warning); }
.risk-low .bar-fill { background: var(--color-success); }

.bar-value {
  width: 28px;
  font-size: 12px;
  font-weight: 900;
  color: var(--color-text);
  text-align: right;
}

.stage-list,
.category-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.stage-item,
.category-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stage-name,
.category-name {
  font-size: 13px;
  color: var(--color-text-muted);
}

.stage-count,
.category-count {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
</style>
