<template>
  <div class="chart-card stage-risk-card">
    <div class="chart-card-header">
      <h3 class="chart-card-title">阶段风险分布</h3>
    </div>
    <div class="chart-content">
      <div class="stage-risk-list">
        <div v-for="item in data" :key="item.stage" class="stage-risk-item">
          <div class="stage-risk-header">
            <span class="stage-name">{{ item.stage }}</span>
            <span class="stage-total">{{ item.total }}篇</span>
          </div>
          <div class="stage-risk-bars">
            <div class="stage-bar-row">
              <span class="bar-label">高</span>
              <div class="bar-track">
                <div class="bar-fill high" :style="{ width: getPercent(item.high, item.total) + '%' }"></div>
              </div>
              <span class="bar-value">{{ item.high }}</span>
            </div>
            <div class="stage-bar-row">
              <span class="bar-label">中</span>
              <div class="bar-track">
                <div class="bar-fill medium" :style="{ width: getPercent(item.medium, item.total) + '%' }"></div>
              </div>
              <span class="bar-value">{{ item.medium }}</span>
            </div>
            <div class="stage-bar-row">
              <span class="bar-label">低</span>
              <div class="bar-track">
                <div class="bar-fill low" :style="{ width: getPercent(item.low, item.total) + '%' }"></div>
              </div>
              <span class="bar-value">{{ item.low }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  data: {
    type: Array,
    required: true
  }
})

const getPercent = (value, total) => {
  if (!total) return 0
  return Math.round((value / total) * 100)
}
</script>

<style scoped>
.chart-card {
  position: relative;
  padding: clamp(20px, 2.6vw, 28px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--color-bg-card);
  backdrop-filter: blur(18px);
}

.chart-card-header {
  margin-bottom: 20px;
}

.chart-card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.chart-content {
  max-height: 400px;
  overflow-y: auto;
}

.stage-risk-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stage-risk-item {
  padding: 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-lg);
}

.stage-risk-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.stage-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
}

.stage-total {
  font-size: 12px;
  color: var(--color-text-muted);
  padding: 2px 8px;
  background: var(--color-bg-soft);
  border-radius: var(--radius-md);
}

.stage-risk-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.stage-bar-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bar-label {
  width: 16px;
  font-size: 11px;
  color: var(--color-text-muted);
}

.bar-track {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 3px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.6s ease-out;
}

.bar-fill.high {
  background: linear-gradient(90deg, #fb7185, #f43f5e);
}

.bar-fill.medium {
  background: linear-gradient(90deg, #fbbf24, #f59e0b);
}

.bar-fill.low {
  background: linear-gradient(90deg, #a78bfa, #8b5cf6);
}

.bar-value {
  width: 24px;
  font-size: 12px;
  color: var(--color-text-muted);
  text-align: right;
}
</style>
