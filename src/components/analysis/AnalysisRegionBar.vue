<template>
  <div class="chart-card region-bar-card">
    <div class="chart-card-header">
      <h3 class="chart-card-title">区域文献分布</h3>
    </div>
    <div class="chart-content">
      <svg ref="svgRef" viewBox="0 0 300 200" class="region-svg">
        <g class="bars">
          <g v-for="(item, index) in data" :key="index" class="bar-group">
            <rect 
              :x="50 + index * 80" 
              :y="180 - item.value * 15"
              width="50"
              :height="item.value * 15"
              :fill="getBarColor(index)"
              rx="6"
              class="bar-rect"
            />
            <text 
              :x="50 + index * 80 + 25" 
              y="195"
              text-anchor="middle"
              fill="var(--color-text-muted)"
              font-size="12"
            >{{ item.name }}</text>
            <text 
              :x="50 + index * 80 + 25" 
              :y="175 - item.value * 15"
              text-anchor="middle"
              fill="var(--color-text)"
              font-size="14"
              font-weight="600"
            >{{ item.value }}</text>
          </g>
        </g>
      </svg>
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

const getBarColor = (index) => {
  const colors = [
    'rgba(255, 107, 157, 0.8)',
    'rgba(168, 85, 247, 0.8)',
    'rgba(167, 139, 250, 0.8)'
  ]
  return colors[index % colors.length]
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
  display: flex;
  justify-content: center;
  align-items: center;
}

.region-svg {
  width: 100%;
  height: auto;
  min-height: 180px;
}

.bar-rect {
  opacity: 0;
  transform: scaleY(0);
  transform-origin: bottom;
  animation: bar-grow 0.6s ease-out forwards;
}

.bar-rect:nth-child(1) {
  animation-delay: 0.2s;
}

.bar-rect:nth-child(4) {
  animation-delay: 0.4s;
}

.bar-rect:nth-child(7) {
  animation-delay: 0.6s;
}

@keyframes bar-grow {
  to {
    opacity: 1;
    transform: scaleY(1);
  }
}
</style>
