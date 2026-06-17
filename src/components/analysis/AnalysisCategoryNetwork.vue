<template>
  <div class="chart-card network-card">
    <div class="chart-card-header">
      <h3 class="chart-card-title">政策主题关联</h3>
      <p class="chart-card-desc">展示政策主题之间的关联关系</p>
    </div>
    <div class="chart-content">
      <svg ref="svgRef" viewBox="0 0 500 420" class="network-svg">
        <g class="links">
          <line 
            v-for="(link, index) in data.links" 
            :key="'link'+index"
            :x1="getNodeById(link.source)?.x || 0"
            :y1="getNodeById(link.source)?.y || 0"
            :x2="getNodeById(link.target)?.x || 0"
            :y2="getNodeById(link.target)?.y || 0"
            stroke="rgba(255, 107, 157, 0.2)"
            stroke-width="1"
            class="link-line"
          />
        </g>
        <g class="nodes">
          <g v-for="node in data.nodes" :key="node.id" class="node-group" @mouseenter="hoverNode = node.id" @mouseleave="hoverNode = null">
            <circle 
              :cx="node.x" 
              :cy="node.y" 
              :r="getNodeRadius(node.value)"
              :fill="getNodeColor(node)"
              class="node-circle"
              :class="{ 'node-hover': hoverNode === node.id }"
            />
            <text 
              :x="node.x" 
              :y="node.y + getNodeRadius(node.value) + 12"
              text-anchor="middle"
              fill="var(--color-text-muted)"
              font-size="11"
              class="node-label"
            >{{ truncateLabel(node.name) }}</text>
          </g>
        </g>
      </svg>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const hoverNode = ref(null)

const getNodeById = (id) => {
  return props.data.nodes.find(n => n.id === id)
}

const getNodeRadius = (value) => {
  return Math.max(15, Math.min(30, value / 2))
}

const getNodeColor = (node) => {
  const value = node.value || 0
  if (value > 25) return 'rgba(255, 107, 157, 0.8)'
  if (value > 15) return 'rgba(168, 85, 247, 0.8)'
  return 'rgba(168, 85, 247, 0.4)'
}

const truncateLabel = (name) => {
  if (name.length <= 4) return name
  return name.slice(0, 4) + '...'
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
  margin-bottom: 16px;
}

.chart-card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 4px;
}

.chart-card-desc {
  font-size: 12px;
  color: var(--color-text-muted);
  margin: 0;
}

.chart-content {
  display: flex;
  justify-content: center;
  align-items: center;
}

.network-svg {
  width: 100%;
  height: auto;
  min-height: 300px;
}

.link-line {
  opacity: 0;
  animation: link-fade-in 0.8s ease-out forwards;
}

.link-line:nth-child(n) {
  animation-delay: 0.2s;
}

@keyframes link-fade-in {
  to {
    opacity: 1;
  }
}

.node-circle {
  opacity: 0;
  transform: scale(0);
  animation: node-pop-in 0.5s ease-out forwards;
  transition: all 0.3s ease;
}

.node-circle:nth-child(n) {
  animation-delay: 0.4s;
}

@keyframes node-pop-in {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.node-circle.node-hover {
  filter: drop-shadow(0 0 12px rgba(255, 107, 157, 0.6));
  transform: scale(1.1);
}

.node-label {
  opacity: 0;
  animation: label-fade-in 0.5s ease-out forwards;
}

.node-label:nth-child(n) {
  animation-delay: 0.6s;
}

@keyframes label-fade-in {
  to {
    opacity: 1;
  }
}
</style>
