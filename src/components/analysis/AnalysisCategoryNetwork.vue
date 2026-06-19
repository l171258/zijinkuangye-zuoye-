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
            :stroke="isLinkHighlighted(link) ? 'rgba(201, 162, 39, 0.8)' : 'rgba(201, 162, 39, 0.15)'"
            :stroke-width="isLinkHighlighted(link) ? 2 : 1"
            class="link-line"
            :class="{ 'link-highlight': isLinkHighlighted(link) }"
            @mouseenter="hoverLink = link"
            @mouseleave="hoverLink = null"
          />
        </g>
        <g class="nodes">
          <g v-for="node in data.nodes" :key="node.id" class="node-group" 
             @mouseenter="handleNodeHover(node)" 
             @mouseleave="handleNodeLeave"
             @click="handleNodeClick(node)">
            <circle 
              :cx="node.x" 
              :cy="node.y" 
              :r="getNodeRadius(node.value)"
              :fill="getNodeColor(node, isNodeHighlighted(node))"
              class="node-circle"
              :class="{ 
                'node-hover': isNodeHighlighted(node),
                'node-active': activeNode?.id === node.id
              }"
            />
            <text 
              :x="node.x" 
              :y="node.y + getNodeRadius(node.value) + 12"
              text-anchor="middle"
              :fill="isNodeHighlighted(node) ? 'var(--color-primary)' : 'var(--color-text-muted)'"
              font-size="11"
              class="node-label"
              :class="{ 'label-highlight': isNodeHighlighted(node) }"
            >{{ truncateLabel(node.name) }}</text>
          </g>
        </g>
      </svg>
      
      <div v-if="tooltip.show" class="network-tooltip" :style="tooltipStyle">
        <div class="tooltip-name">{{ tooltip.name }}</div>
        <div class="tooltip-value">关联文献: {{ tooltip.value }}</div>
        <div class="tooltip-hint">点击查看详情</div>
      </div>
      
      <div v-if="activeNode" class="node-detail-panel">
        <div class="detail-header">
          <span class="detail-name">{{ activeNode.name }}</span>
          <button class="detail-close" @click="activeNode = null">×</button>
        </div>
        <div class="detail-content">
          <div class="detail-row">
            <span class="detail-label">关联文献数量</span>
            <span class="detail-value">{{ activeNode.value }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">关联主题</span>
            <div class="related-nodes">
              <span v-for="rel in getRelatedNodes(activeNode)" :key="rel.id" class="related-tag">{{ rel.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const hoverNode = ref(null)
const hoverLink = ref(null)
const activeNode = ref(null)
const tooltip = ref({
  show: false,
  name: '',
  value: 0,
  x: 0,
  y: 0
})

const tooltipStyle = computed(() => ({
  left: `${tooltip.value.x}px`,
  top: `${tooltip.value.y}px`
}))

const getNodeById = (id) => {
  return props.data.nodes.find(n => n.id === id)
}

const getNodeRadius = (value) => {
  return Math.max(15, Math.min(30, value / 2))
}

const getNodeColor = (node, highlighted) => {
  if (highlighted) return 'rgba(201, 162, 39, 0.9)'
  const value = node.value || 0
  if (value > 25) return 'rgba(201, 162, 39, 0.6)'
  if (value > 15) return 'rgba(201, 162, 39, 0.4)'
  return 'rgba(201, 162, 39, 0.2)'
}

const truncateLabel = (name) => {
  if (name.length <= 4) return name
  return name.slice(0, 4) + '...'
}

const isNodeHighlighted = (node) => {
  if (!hoverNode.value) return false
  if (hoverNode.value.id === node.id) return true
  return isNodeConnected(hoverNode.value, node)
}

const isNodeConnected = (nodeA, nodeB) => {
  return props.data.links.some(link => 
    (link.source === nodeA.id && link.target === nodeB.id) ||
    (link.source === nodeB.id && link.target === nodeA.id)
  )
}

const isLinkHighlighted = (link) => {
  if (!hoverNode.value) return false
  return link.source === hoverNode.value.id || link.target === hoverNode.value.id
}

const getRelatedNodes = (node) => {
  const relatedIds = new Set()
  props.data.links.forEach(link => {
    if (link.source === node.id) relatedIds.add(link.target)
    if (link.target === node.id) relatedIds.add(link.source)
  })
  return Array.from(relatedIds).map(id => getNodeById(id)).filter(Boolean)
}

const handleNodeHover = (node) => {
  hoverNode.value = node
  tooltip.value = {
    show: true,
    name: node.name,
    value: node.value,
    x: node.x,
    y: node.y - 60
  }
}

const handleNodeLeave = () => {
  hoverNode.value = null
  tooltip.value.show = false
}

const handleNodeClick = (node) => {
  activeNode.value = activeNode.value?.id === node.id ? null : node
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
  transition: fill 0.3s ease;
}

.node-label:nth-child(n) {
  animation-delay: 0.6s;
}

.label-highlight {
  font-weight: 700;
}

@keyframes label-fade-in {
  to {
    opacity: 1;
  }
}

.node-active {
  stroke: var(--color-primary);
  stroke-width: 2;
  filter: drop-shadow(0 0 15px rgba(201, 162, 39, 0.8));
}

.link-highlight {
  transition: all 0.3s ease;
}

.network-tooltip {
  position: absolute;
  padding: 10px 14px;
  border-radius: var(--radius-lg);
  background: rgba(26, 26, 26, 0.95);
  border: 1px solid rgba(201, 162, 39, 0.3);
  pointer-events: none;
  z-index: 10;
  transform: translateX(-50%);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.tooltip-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 4px;
}

.tooltip-value {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-bottom: 4px;
}

.tooltip-hint {
  font-size: 10px;
  color: var(--color-text-muted);
  opacity: 0.6;
}

.node-detail-panel {
  position: absolute;
  bottom: 20px;
  right: 20px;
  padding: 16px;
  border-radius: var(--radius-xl);
  background: rgba(26, 26, 26, 0.95);
  border: 1px solid rgba(201, 162, 39, 0.3);
  backdrop-filter: blur(10px);
  z-index: 10;
  min-width: 200px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(201, 162, 39, 0.1);
}

.detail-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-primary);
}

.detail-close {
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: 20px;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail-close:hover {
  color: var(--color-text-light);
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-label {
  font-size: 11px;
  color: var(--color-text-muted);
  font-weight: 700;
  letter-spacing: 0.05em;
}

.detail-value {
  font-size: 16px;
  font-weight: 900;
  color: var(--color-primary);
}

.related-nodes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.related-tag {
  padding: 4px 10px;
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
  font-size: 11px;
}

.node-group {
  cursor: pointer;
}
</style>
