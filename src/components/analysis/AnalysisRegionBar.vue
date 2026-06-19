<template>
  <div class="chart-card region-bar-card">
    <div class="chart-card-header">
      <h3 class="chart-card-title">区域文献分布</h3>
      <div v-if="activeFilter" class="filter-indicator">
        <span class="filter-text">已筛选: {{ activeFilter }}</span>
        <button class="filter-clear" @click.stop="clearFilter" title="清除筛选">×</button>
      </div>
    </div>
    <div class="chart-content">
      <svg ref="svgRef" viewBox="0 0 300 200" class="region-svg">
        <g class="grid-lines">
          <line v-for="g in gridLines" :key="g.y" :x1="40" :y1="g.y" x2="290" :y2="g.y" stroke="rgba(255,255,255,0.05)" stroke-width="1" stroke-dasharray="2,2" />
        </g>
        <g class="bars">
          <g v-for="(item, index) in data" :key="item.name" class="bar-group"
             :class="{ 'is-active': activeFilter === item.name, 'is-dimmed': activeFilter && activeFilter !== item.name }"
             @click="handleBarClick(item, index)"
             @mouseenter="handleMouseEnter(item, index, $event)"
             @mouseleave="handleMouseLeave">
            <rect 
              :x="50 + index * 80" 
              :y="getBarY(item.value)"
              width="50"
              :height="getBarHeight(item.value)"
              :fill="getBarColor(index)"
              rx="6"
              class="bar-rect"
            />
            <rect
              :x="50 + index * 80"
              :y="getBarY(item.value) + 5"
              width="50"
              :height="Math.min(getBarHeight(item.value) - 10, 10)"
              fill="rgba(255,255,255,0.15)"
              rx="3"
              class="bar-highlight"
              :style="{ opacity: hoveredIndex === index ? 1 : 0 }"
            />
            <text 
              :x="50 + index * 80 + 25" 
              y="195"
              text-anchor="middle"
              :fill="activeFilter === item.name ? 'var(--color-primary)' : 'var(--color-text-muted)'"
              font-size="12"
              class="bar-label"
            >{{ item.name }}</text>
            <text 
              :x="50 + index * 80 + 25" 
              :y="getBarY(item.value) - 5"
              text-anchor="middle"
              fill="var(--color-text)"
              font-size="14"
              font-weight="600"
              class="bar-value"
            >{{ item.value }}</text>
            <text 
              :x="50 + index * 80 + 25" 
              :y="getBarY(item.value) - 18"
              text-anchor="middle"
              fill="var(--color-primary)"
              font-size="10"
              class="bar-percent"
            >{{ getPercent(item.value) }}%</text>
          </g>
        </g>
      </svg>

      <div
        v-if="tooltip.visible"
        class="region-tooltip"
        :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
      >
        <div class="tooltip-header">
          <span class="tooltip-dot" :style="{ background: tooltip.color }"></span>
          <strong>{{ tooltip.data.name }}</strong>
        </div>
        <div class="tooltip-body">
          <div class="tooltip-row">
            <span class="tooltip-label">文献数量</span>
            <span class="tooltip-value">{{ tooltip.data.value }} 篇</span>
          </div>
          <div class="tooltip-row">
            <span class="tooltip-label">占比</span>
            <span class="tooltip-value">{{ tooltip.percent }}%</span>
          </div>
          <div class="tooltip-row">
            <span class="tooltip-label">排名</span>
            <span class="tooltip-value">第 {{ tooltip.rank }} 位</span>
          </div>
        </div>
        <div class="tooltip-hint">点击柱状图进行筛选</div>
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
  },
  activeFilter: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['select-region', 'clear-filter'])

const svgRef = ref(null)
const hoveredIndex = ref(-1)
const tooltip = ref({
  visible: false,
  x: 0,
  y: 0,
  data: { name: '', value: 0 },
  color: '',
  percent: 0,
  rank: 0
})

const colors = [
  'rgba(255, 107, 157, 0.8)',
  'rgba(168, 85, 247, 0.8)',
  'rgba(167, 139, 250, 0.8)',
  'rgba(96, 165, 250, 0.8)',
  'rgba(52, 211, 153, 0.8)'
]

const getBarColor = (index) => colors[index % colors.length]

const totalValue = computed(() => props.data.reduce((sum, d) => sum + d.value, 0) || 1)

const maxValue = computed(() => Math.max(...props.data.map(d => d.value), 1))

const scaleFactor = computed(() => {
  const maxBarHeight = 150
  return maxBarHeight / maxValue.value
})

const getPercent = (value) => {
  return Math.round((value / totalValue.value) * 100)
}

const getBarHeight = (value) => {
  return value * scaleFactor.value
}

const getBarY = (value) => {
  return 180 - getBarHeight(value)
}

const gridLines = computed(() => {
  const lines = []
  for (let i = 1; i <= 4; i++) {
    lines.push({ y: 180 - (150 * i) / 5 })
  }
  return lines
})

const handleMouseEnter = (item, index, event) => {
  hoveredIndex.value = index
  const svgRect = svgRef.value.getBoundingClientRect()
  const containerRect = event.currentTarget.ownerSVGElement.parentElement.getBoundingClientRect()
  const barCenterX = 50 + index * 80 + 25
  const barTopY = getBarY(item.value)

  const scaleX = svgRect.width / 300
  const scaleY = svgRect.height / 200

  const sortedData = [...props.data].sort((a, b) => b.value - a.value)
  const rank = sortedData.findIndex(d => d.name === item.name) + 1

  tooltip.value = {
    visible: true,
    x: barCenterX * scaleX,
    y: barTopY * scaleY - 10,
    data: item,
    color: getBarColor(index),
    percent: getPercent(item.value),
    rank: rank
  }
}

const handleMouseLeave = () => {
  hoveredIndex.value = -1
  tooltip.value.visible = false
}

const handleBarClick = (item, index) => {
  if (props.activeFilter === item.name) {
    emit('clear-filter')
  } else {
    emit('select-region', item.name)
  }
}

const clearFilter = () => {
  emit('clear-filter')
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
  transition: all 0.3s var(--ease-premium);
}

.chart-card-header {
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.filter-indicator {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.15);
  border: 1px solid rgba(201, 162, 39, 0.3);
  font-size: 12px;
}

.filter-text {
  color: var(--color-primary);
  font-weight: 600;
}

.filter-clear {
  background: none;
  border: none;
  color: var(--color-primary);
  font-size: 16px;
  cursor: pointer;
  padding: 0 2px;
  line-height: 1;
  transition: transform 0.2s;
}

.filter-clear:hover {
  transform: rotate(90deg);
}

.chart-content {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.region-svg {
  width: 100%;
  height: auto;
  min-height: 180px;
  overflow: visible;
}

.bar-group {
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
  transform-origin: center bottom;
}

.bar-group:hover .bar-rect {
  filter: brightness(1.2);
}

.bar-group.is-dimmed {
  opacity: 0.35;
}

.bar-group.is-active .bar-rect {
  filter: brightness(1.3) drop-shadow(0 0 8px rgba(201, 162, 39, 0.6));
}

.bar-group.is-active .bar-label {
  font-weight: 700;
}

.bar-rect {
  opacity: 0;
  transform: scaleY(0);
  transform-origin: bottom;
  animation: bar-grow 0.6s ease-out forwards;
  transition: all 0.3s var(--ease-premium);
}

.bar-group:nth-child(1) .bar-rect { animation-delay: 0.2s; }
.bar-group:nth-child(2) .bar-rect { animation-delay: 0.4s; }
.bar-group:nth-child(3) .bar-rect { animation-delay: 0.6s; }
.bar-group:nth-child(4) .bar-rect { animation-delay: 0.8s; }
.bar-group:nth-child(5) .bar-rect { animation-delay: 1.0s; }

.bar-highlight {
  transition: opacity 0.2s ease;
  pointer-events: none;
}

.bar-label {
  transition: fill 0.2s ease;
}

.region-tooltip {
  position: absolute;
  transform: translate(-50%, -100%);
  background: rgba(20, 20, 20, 0.95);
  border: 1px solid rgba(201, 162, 39, 0.3);
  border-radius: var(--radius-lg);
  padding: 10px 14px;
  min-width: 180px;
  pointer-events: none;
  z-index: 10;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  animation: tooltip-fade-in 0.2s ease;
}

.tooltip-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.tooltip-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.tooltip-header strong {
  color: var(--color-text);
  font-size: 13px;
  font-weight: 700;
}

.tooltip-body {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.tooltip-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

.tooltip-label {
  color: var(--color-text-muted);
}

.tooltip-value {
  color: var(--color-primary);
  font-weight: 700;
}

.tooltip-hint {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 10px;
  color: rgba(201, 162, 39, 0.7);
  text-align: center;
}

@keyframes bar-grow {
  to {
    opacity: 1;
    transform: scaleY(1);
  }
}

@keyframes tooltip-fade-in {
  from {
    opacity: 0;
    transform: translate(-50%, -100%) translateY(4px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -100%) translateY(0);
  }
}
</style>
