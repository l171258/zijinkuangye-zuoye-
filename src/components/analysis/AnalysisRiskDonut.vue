<template>
  <div class="chart-card risk-donut-card">
    <div class="chart-card-header">
      <h3 class="chart-card-title">风险等级分布</h3>
      <div class="legend">
        <span class="legend-item">
          <span class="legend-color" style="background: #fb7185;"></span>
          <span>高风险</span>
        </span>
        <span class="legend-item">
          <span class="legend-color" style="background: #fbbf24;"></span>
          <span>中风险</span>
        </span>
        <span class="legend-item">
          <span class="legend-color" style="background: #a78bfa;"></span>
          <span>低风险</span>
        </span>
      </div>
    </div>
    <div class="chart-content">
      <div class="donut-wrapper">
        <svg ref="svgRef" viewBox="0 0 200 200" class="donut-svg">
          <circle
            v-for="(segment, index) in segments"
            :key="index"
            :cx="100"
            :cy="100"
            :r="70"
            fill="none"
            :stroke="segment.color"
            stroke-width="24"
            :stroke-dasharray="segment.dashArray"
            :stroke-dashoffset="segment.dashOffset"
            :transform="`rotate(-90 100 100)`"
            class="donut-segment"
            :style="{ animationDelay: `${index * 0.2}s` }"
          />
        </svg>
        <div class="donut-center">
          <div class="donut-value">{{ total }}</div>
          <div class="donut-label">文献总数</div>
        </div>
      </div>
      <div class="risk-stats">
        <div class="risk-stat-item">
          <div class="risk-stat-value high">{{ highCount }}</div>
          <div class="risk-stat-label">高风险</div>
        </div>
        <div class="risk-stat-item">
          <div class="risk-stat-value medium">{{ mediumCount }}</div>
          <div class="risk-stat-label">中风险</div>
        </div>
        <div class="risk-stat-item">
          <div class="risk-stat-value low">{{ lowCount }}</div>
          <div class="risk-stat-label">低风险</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'

const props = defineProps({
  data: {
    type: Array,
    required: true
  }
})

const svgRef = ref(null)

const total = computed(() => props.data.reduce((sum, item) => sum + item.value, 0))

const highCount = computed(() => {
  const item = props.data.find(d => d.name === '高风险')
  return item ? item.value : 0
})

const mediumCount = computed(() => {
  const item = props.data.find(d => d.name === '中风险')
  return item ? item.value : 0
})

const lowCount = computed(() => {
  const item = props.data.find(d => d.name === '低风险')
  return item ? item.value : 0
})

const circumference = 2 * Math.PI * 70

const segments = computed(() => {
  let offset = 0
  return props.data.map((item, index) => {
    const percentage = total.value > 0 ? item.value / total.value : 0
    const dashArray = `${percentage * circumference} ${circumference}`
    const dashOffset = -offset
    offset += percentage * circumference
    
    const colors = ['#fb7185', '#fbbf24', '#a78bfa']
    return {
      color: colors[index] || '#ccc',
      dashArray,
      dashOffset
    }
  })
})

onMounted(() => {})

watch(() => props.data, () => {}, { deep: true })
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
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.chart-card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.legend {
  display: flex;
  gap: 16px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.chart-content {
  display: flex;
  align-items: center;
  gap: clamp(20px, 4vw, 32px);
}

.donut-wrapper {
  position: relative;
  flex-shrink: 0;
}

.donut-svg {
  width: 160px;
  height: 160px;
  transform: rotate(-90deg);
}

.donut-segment {
  opacity: 0;
  animation: draw-donut 1s ease-out forwards;
}

@keyframes draw-donut {
  from {
    opacity: 0;
    stroke-dasharray: 0 440;
  }
  to {
    opacity: 1;
  }
}

.donut-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.donut-value {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-primary);
}

.donut-label {
  font-size: 12px;
  color: var(--color-text-muted);
}

.risk-stats {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.risk-stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.risk-stat-value {
  font-size: 24px;
  font-weight: 700;
}

.risk-stat-value.high {
  color: #fb7185;
}

.risk-stat-value.medium {
  color: #fbbf24;
}

.risk-stat-value.low {
  color: #a78bfa;
}

.risk-stat-label {
  font-size: 14px;
  color: var(--color-text-muted);
}

@media (max-width: 700px) {
  .chart-content {
    flex-direction: column;
  }
  
  .risk-stats {
    width: 100%;
    flex-direction: row;
    justify-content: space-around;
  }
}
</style>
