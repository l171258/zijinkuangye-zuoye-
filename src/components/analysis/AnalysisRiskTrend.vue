<template>
  <div class="chart-card risk-trend-card">
    <div class="chart-card-header">
      <h3 class="chart-card-title">风险趋势分析</h3>
      <select class="time-range-select" v-model="selectedRange" @change="handleChange">
        <option value="6">近6个月</option>
        <option value="12">近12个月</option>
      </select>
    </div>
    <div class="chart-content">
      <svg ref="svgRef" viewBox="0 0 400 200" class="trend-svg">
        <defs>
          <linearGradient id="highGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fb7185" stop-opacity="0.3" />
            <stop offset="100%" stop-color="#fb7185" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="mediumGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.3" />
            <stop offset="100%" stop-color="#fbbf24" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="lowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.3" />
            <stop offset="100%" stop-color="#a78bfa" stop-opacity="0" />
          </linearGradient>
        </defs>
        
        <g class="grid-lines">
          <line v-for="i in 5" :key="'h'+i" :x1="40" :y1="20 + (i-1) * 45" :x2="390" :y2="20 + (i-1) * 45" stroke="rgba(255,255,255,0.05)" />
          <line v-for="i in 6" :key="'v'+i" :x1="40 + (i-1) * 70" :y1="20" :x2="40 + (i-1) * 70" :y2="200" stroke="rgba(255,255,255,0.05)" />
        </g>
        
        <g class="area high-area">
          <path :d="highAreaPath" fill="url(#highGradient)" />
          <path :d="highLinePath" fill="none" stroke="#fb7185" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="trend-line" />
          <circle v-for="(point, i) in highPoints" :key="'h'+i" :cx="point.x" :cy="point.y" r="4" fill="#fb7185" class="data-point" />
        </g>
        
        <g class="area medium-area">
          <path :d="mediumAreaPath" fill="url(#mediumGradient)" />
          <path :d="mediumLinePath" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="trend-line" />
          <circle v-for="(point, i) in mediumPoints" :key="'m'+i" :cx="point.x" :cy="point.y" r="4" fill="#fbbf24" class="data-point" />
        </g>
        
        <g class="area low-area">
          <path :d="lowAreaPath" fill="url(#lowGradient)" />
          <path :d="lowLinePath" fill="none" stroke="#a78bfa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="trend-line" />
          <circle v-for="(point, i) in lowPoints" :key="'l'+i" :cx="point.x" :cy="point.y" r="4" fill="#a78bfa" class="data-point" />
        </g>
        
        <g class="x-labels">
          <text v-for="(item, i) in data" :key="'label'+i" :x="40 + i * 70" y="215" text-anchor="middle" fill="var(--color-text-muted)" font-size="11">{{ formatMonth(item.month) }}</text>
        </g>
      </svg>
      <div class="trend-legend">
        <span class="trend-legend-item">
          <span class="trend-legend-line" style="background: #fb7185;"></span>
          <span>高风险</span>
        </span>
        <span class="trend-legend-item">
          <span class="trend-legend-line" style="background: #fbbf24;"></span>
          <span>中风险</span>
        </span>
        <span class="trend-legend-item">
          <span class="trend-legend-line" style="background: #a78bfa;"></span>
          <span>低风险</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  data: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['update:range'])

const selectedRange = ref('6')

const handleChange = () => {
  emit('update:range', parseInt(selectedRange.value))
}

const formatMonth = (month) => {
  const [, m] = month.split('-')
  return `${parseInt(m)}月`
}

const maxValue = computed(() => {
  let max = 0
  props.data.forEach(item => {
    max = Math.max(max, item.high, item.medium, item.low)
  })
  return max + 5
})

const getY = (value) => {
  return 190 - (value / maxValue.value) * 170
}

const highPoints = computed(() => {
  return props.data.map((item, i) => ({
    x: 40 + i * 70,
    y: getY(item.high)
  }))
})

const mediumPoints = computed(() => {
  return props.data.map((item, i) => ({
    x: 40 + i * 70,
    y: getY(item.medium)
  }))
})

const lowPoints = computed(() => {
  return props.data.map((item, i) => ({
    x: 40 + i * 70,
    y: getY(item.low)
  }))
})

const createLinePath = (points) => {
  if (!points.length) return ''
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
}

const createAreaPath = (points) => {
  if (!points.length) return ''
  const linePath = createLinePath(points)
  return `${linePath} L ${points[points.length - 1].x} 190 L ${points[0].x} 190 Z`
}

const highLinePath = computed(() => createLinePath(highPoints.value))
const highAreaPath = computed(() => createAreaPath(highPoints.value))
const mediumLinePath = computed(() => createLinePath(mediumPoints.value))
const mediumAreaPath = computed(() => createAreaPath(mediumPoints.value))
const lowLinePath = computed(() => createLinePath(lowPoints.value))
const lowAreaPath = computed(() => createAreaPath(lowPoints.value))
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
  align-items: center;
  margin-bottom: 20px;
}

.chart-card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.time-range-select {
  padding: 6px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-soft);
  color: var(--color-text);
  font-size: 12px;
}

.chart-content {
  position: relative;
}

.trend-svg {
  width: 100%;
  height: auto;
  min-height: 220px;
}

.trend-line {
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: draw-line 1s ease-out forwards;
}

.trend-line:nth-child(2) {
  animation-delay: 0.2s;
}

.trend-line:nth-child(4) {
  animation-delay: 0.4s;
}

.trend-line:nth-child(6) {
  animation-delay: 0.6s;
}

@keyframes draw-line {
  to {
    stroke-dashoffset: 0;
  }
}

.data-point {
  opacity: 0;
  animation: fade-in 0.5s ease-out forwards;
}

.data-point:nth-child(n) {
  animation-delay: 0.8s;
}

@keyframes fade-in {
  to {
    opacity: 1;
  }
}

.trend-legend {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 16px;
}

.trend-legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.trend-legend-line {
  width: 20px;
  height: 3px;
  border-radius: 2px;
}
</style>
