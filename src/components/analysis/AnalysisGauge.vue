<template>
  <div class="chart-card gauge-card" :class="{ 'is-active': isHovered }">
    <div class="card-top">
      <h3>{{ title }}</h3>
      <div class="status-tag" :class="statusLevel">
        <span class="status-dot"></span>
        {{ statusLabel }}
      </div>
    </div>
    <div ref="chartRef" class="chart-container" 
         @mouseenter="isHovered = true"
         @mouseleave="isHovered = false">
    </div>
    <div class="card-bottom">
      <div class="value-display" @click="handleClick" title="点击查看详情">
        <span class="value-num" :style="{ color: valueColor }">{{ displayValue }}<small>%</small></span>
        <span class="value-hint">较上期 {{ trendInfo.direction === 'up' ? '+' : trendInfo.direction === 'down' ? '-' : '±' }}{{ trendInfo.delta }}</span>
      </div>
      <div class="card-actions">
        <button class="action-btn" @click="playAnimation" title="重新播放动画">
          <span class="action-icon">↻</span>
        </button>
      </div>
    </div>
    <div v-if="showDetail" class="detail-popup" @click.stop>
      <div class="detail-header">
        <h4>{{ title }} - 详细分析</h4>
        <button class="detail-close" @click="showDetail = false">×</button>
      </div>
      <div class="detail-content">
        <div class="detail-row">
          <span class="detail-label">当前数值</span>
          <span class="detail-value">{{ displayValue }}%</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">状态评级</span>
          <span class="detail-value" :style="{ color: valueColor }">{{ statusLabel }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">较上期变化</span>
          <span class="detail-value" :class="trendInfo.direction">
            {{ trendInfo.direction === 'up' ? '↑' : trendInfo.direction === 'down' ? '↓' : '→' }} {{ trendInfo.delta }}
          </span>
        </div>
        <div class="detail-bar">
          <div class="detail-bar-track">
            <div class="detail-bar-fill" :style="{ width: displayValue + '%', background: valueColor }"></div>
          </div>
          <div class="detail-bar-marks">
            <span class="mark" :class="{ active: displayValue < 30 }">低</span>
            <span class="mark" :class="{ active: displayValue >= 30 && displayValue < 70 }">中</span>
            <span class="mark" :class="{ active: displayValue >= 70 }">高</span>
          </div>
        </div>
        <div class="detail-tip">{{ tipText }}</div>
      </div>
    </div>
    <div v-if="showDetail" class="detail-mask" @click="showDetail = false"></div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch, computed } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  value: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    default: '合规安全度',
  },
  previousValue: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['value-click'])

const chartRef = ref(null)
let chartInstance = null
let resizeObserver = null
let animatedValue = ref(0)
const isHovered = ref(false)
const showDetail = ref(false)
let autoTimer = null

const displayValue = computed(() => Math.round(animatedValue.value))

const valueColor = computed(() => {
  const v = displayValue.value
  if (v >= 70) return '#10b981'
  if (v >= 30) return '#fbbf24'
  return '#ef4444'
})

const statusLevel = computed(() => {
  const v = displayValue.value
  if (v >= 70) return 'good'
  if (v >= 30) return 'medium'
  return 'poor'
})

const statusLabel = computed(() => {
  const v = displayValue.value
  if (v >= 70) return '良好'
  if (v >= 30) return '一般'
  return '需改进'
})

const trendInfo = computed(() => {
  const delta = displayValue.value - props.previousValue
  if (Math.abs(delta) < 1) return { direction: 'flat', delta: 0 }
  return { direction: delta > 0 ? 'up' : 'down', delta: Math.abs(delta).toFixed(1) }
})

const tipText = computed(() => {
  const v = displayValue.value
  if (props.title.includes('风险')) {
    return v >= 70 ? '低风险比例较高，整体合规状况良好。' : v >= 30 ? '低风险比例中等，需关注中高风险文献。' : '低风险比例偏低，建议加强合规审查。'
  }
  if (props.title.includes('政策')) {
    return v >= 70 ? '业务阶段政策覆盖较全面。' : v >= 30 ? '部分业务阶段政策覆盖不足，建议补充。' : '政策覆盖明显不足，需重点补齐。'
  }
  return v >= 70 ? '综合合规状况良好。' : v >= 30 ? '综合合规状况一般，存在改进空间。' : '综合合规状况欠佳，需系统优化。'
})

const initChart = () => {
  if (!chartRef.value) return

  // 初始化前销毁旧实例，防止重复创建
  if (chartInstance && !chartInstance.isDisposed()) {
    chartInstance.dispose()
    chartInstance = null
  }

  chartInstance = echarts.init(chartRef.value, 'dark')

  const option = {
    backgroundColor: 'transparent',
    animation: true,
    animationDuration: 2000,
    animationEasing: 'elasticOut',
    animationDelay: 500,
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: 100,
        splitNumber: 4,
        radius: '88%',
        center: ['50%', '58%'],
        axisLine: {
          lineStyle: {
            width: 14,
            color: [
              [0.3, '#10b981'],
              [0.7, '#fbbf24'],
              [1, '#ef4444'],
            ],
          },
        },
        pointer: {
          itemStyle: {
            color: '#c9a227',
            shadowColor: 'rgba(201, 162, 39, 0.8)',
            shadowBlur: 10,
          },
          length: '60%',
          width: 4,
        },
        axisTick: {
          distance: -20,
          length: 8,
          lineStyle: {
            color: 'rgba(201, 162, 39, 0.5)',
            width: 2,
          },
        },
        splitLine: {
          distance: -25,
          length: 20,
          lineStyle: {
            color: 'rgba(201, 162, 39, 0.7)',
            width: 3,
          },
        },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.6)',
          fontSize: 12,
          distance: 30,
          formatter: '{value}%',
        },
        detail: {
          valueAnimation: true,
          animationDuration: 2000,
          animationEasing: 'elasticOut',
          formatter: '{value}%',
          color: '#c9a227',
          fontSize: 32,
          fontWeight: '900',
          offsetCenter: [0, '75%'],
          textShadowColor: 'rgba(201, 162, 39, 0.5)',
          textShadowBlur: 10,
        },
        title: {
          offsetCenter: [0, '92%'],
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: 12,
        },
        data: [
          {
            value: animatedValue.value,
            name: props.title,
          },
        ],
      },
    ],
  }

  chartInstance.setOption(option, true)
  
  animateValue(0, props.value)
}

const animateValue = (start, end) => {
  const duration = 2000
  const startTime = Date.now()
  
  const animate = () => {
    // 关键判断：实例已销毁则终止动画
    if (!chartInstance || chartInstance.isDisposed()) return

    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)
    const easeProgress = 1 - Math.pow(1 - progress, 3)
    animatedValue.value = Math.round(start + (end - start) * easeProgress)
    
    if (animatedValue.value !== end) {
      chartInstance.setOption({
        series: [{
          data: [{
            value: animatedValue.value,
            name: props.title,
          }],
        }],
      })
      requestAnimationFrame(animate)
    }
  }
  
  requestAnimationFrame(animate)
}

const playAnimation = () => {
  if (chartInstance && !chartInstance.isDisposed()) {
    animateValue(0, props.value)
  }
}

const startAutoUpdate = () => {
  autoTimer = setInterval(() => {
    // 实例销毁不再自动更新
    if (!chartInstance || chartInstance.isDisposed()) return
    const fakeValue = 30 + Math.random() * 60
    animateValue(animatedValue.value, Math.round(fakeValue))
  }, 5000)
}

const stopAutoUpdate = () => {
  if (autoTimer) {
    clearInterval(autoTimer)
    autoTimer = null
  }
}

const handleClick = () => {
  showDetail.value = !showDetail.value
  emit('value-click', { title: props.title, value: displayValue.value })
}

watch(
  () => props.value,
  (newValue) => {
    if (chartInstance && !chartInstance.isDisposed()) {
      animateValue(animatedValue.value, newValue)
    }
  },
)

onMounted(() => {
  initChart()

  if (window.ResizeObserver && chartRef.value) {
    resizeObserver = new ResizeObserver(() => {
      // 实例存活才执行resize
      if (chartInstance && !chartInstance.isDisposed()) {
        chartInstance.resize()
      }
    })
    const parent = chartRef.value.parentElement
    if (parent) resizeObserver.observe(parent)
  }

  setTimeout(() => {
    startAutoUpdate()
  }, 3000)
})

// 统一在这里清理所有资源，删除多余onUnmounted
onBeforeUnmount(() => {
  stopAutoUpdate()
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  if (chartInstance && !chartInstance.isDisposed()) {
    chartInstance.dispose()
    chartInstance = null
  }
})
</script>

<style scoped>
.chart-card {
  padding: clamp(18px, 2.4vw, 24px);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: 
    linear-gradient(145deg, rgba(255, 255, 255, 0.025), rgba(255, 255, 255, 0.005)),
    rgba(16, 16, 16, 0.48);
  backdrop-filter: blur(14px);
  box-shadow: var(--shadow-deep);
  display: flex;
  flex-direction: column;
  height: 380px;
  position: relative;
  transition: all 0.3s var(--ease-premium);
  overflow: hidden;
}

.chart-card.is-active {
  border-color: rgba(201, 162, 39, 0.4);
  box-shadow: 0 0 24px rgba(201, 162, 39, 0.15);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

h3 {
  font-size: 15px;
  font-weight: 900;
  margin: 0;
  color: rgba(255, 255, 255, 0.9);
  letter-spacing: 0.05em;
}

.status-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: var(--radius-full);
  font-size: 11px;
  font-weight: 700;
  transition: all 0.3s;
}

.status-tag.good {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.status-tag.medium {
  background: rgba(251, 191, 36, 0.15);
  color: #fbbf24;
  border: 1px solid rgba(251, 191, 36, 0.3);
}

.status-tag.poor {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  animation: pulse 1.6s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.2); }
}

.chart-container {
  flex-grow: 1;
  width: 100%;
  height: 100%;
  min-height: 180px;
  cursor: pointer;
  position: relative;
}

.card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 4px;
}

.value-display {
  display: flex;
  flex-direction: column;
  gap: 2px;
  cursor: pointer;
  user-select: none;
  transition: transform 0.2s;
}

.value-display:hover {
  transform: translateX(2px);
}

.value-num {
  font-size: 28px;
  font-weight: 900;
  letter-spacing: -0.02em;
  transition: color 0.3s;
}

.value-num small {
  font-size: 14px;
  font-weight: 700;
  margin-left: 2px;
  opacity: 0.7;
}

.value-hint {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 0.05em;
}

.value-hint:empty::before {
  content: '';
}

.card-actions {
  display: flex;
  gap: 6px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(201, 162, 39, 0.2);
  background: rgba(255, 255, 255, 0.04);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all 0.2s var(--ease-premium);
  font-size: 14px;
}

.action-btn:hover {
  background: rgba(201, 162, 39, 0.15);
  color: var(--color-primary);
  border-color: rgba(201, 162, 39, 0.5);
  transform: translateY(-1px);
}

.action-icon {
  display: inline-block;
  line-height: 1;
}

.detail-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 99;
  animation: mask-fade-in 0.2s ease;
}

.detail-popup {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: calc(100% - 32px);
  max-width: 320px;
  padding: 16px 18px;
  border-radius: var(--radius-lg);
  background: rgba(20, 20, 20, 0.98);
  border: 1px solid rgba(201, 162, 39, 0.3);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.6);
  z-index: 100;
  animation: popup-scale-in 0.25s ease;
  backdrop-filter: blur(16px);
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.detail-header h4 {
  margin: 0;
  font-size: 13px;
  color: var(--color-primary);
  font-weight: 900;
}

.detail-close {
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: 20px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
  transition: all 0.2s;
}

.detail-close:hover {
  color: var(--color-primary);
  transform: rotate(90deg);
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

.detail-label {
  color: var(--color-text-muted);
}

.detail-value {
  color: var(--color-text);
  font-weight: 700;
}

.detail-value.up { color: #10b981; }
.detail-value.down { color: #ef4444; }
.detail-value.flat { color: var(--color-text-muted); }

.detail-bar {
  margin-top: 4px;
}

.detail-bar-track {
  height: 6px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
  position: relative;
}

.detail-bar-fill {
  height: 100%;
  border-radius: var(--radius-full);
  transition: width 0.5s var(--ease-premium);
}

.detail-bar-marks {
  display: flex;
  justify-content: space-between;
  margin-top: 6px;
  font-size: 10px;
  color: var(--color-text-muted);
}

.mark {
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  transition: all 0.2s;
}

.mark.active {
  background: rgba(201, 162, 39, 0.15);
  color: var(--color-primary);
  font-weight: 700;
}

.detail-tip {
  margin-top: 8px;
  padding: 8px 10px;
  border-radius: var(--radius-md);
  background: rgba(201, 162, 39, 0.08);
  border-left: 2px solid var(--color-primary);
  font-size: 11px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
}

@keyframes mask-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes popup-scale-in {
  from { opacity: 0; transform: translate(-50%, -50%) scale(0.92); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}
</style>