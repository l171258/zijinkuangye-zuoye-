<template>
  <div class="chart-card">
    <h3>合规主题类别分布</h3>
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  data: {
    type: Array,
    required: true,
  },
})

const chartRef = ref(null)
let chartInstance = null
let resizeObserver = null

const initChart = () => {
  if (!chartRef.value) return

  chartInstance = echarts.init(chartRef.value, 'dark')

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      formatter: '{b} : {c} 篇 ({d}%)',
      backgroundColor: 'rgba(10, 22, 40, 0.88)',
      borderColor: 'rgba(0, 212, 255, 0.15)',
      borderWidth: 1,
      textStyle: {
        color: '#e8eaed',
        fontSize: 12,
        fontFamily: 'inherit',
      },
    },
    series: [
      {
        name: '合规主题',
        type: 'pie',
        radius: ['15%', '70%'],
        center: ['50%', '50%'],
        roseType: 'radius',
        itemStyle: {
          borderRadius: 5,
        },
        label: {
          show: true,
          color: 'rgba(255, 255, 255, 0.72)',
          fontSize: 11,
          formatter: '{b}\n{c}篇',
        },
        labelLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.16)',
          },
          smooth: 0.2,
          length: 10,
          length2: 12,
        },
        data: props.data,
      },
    ],
    color: [
      '#00d4ff',
      '#a855f7',
      '#06b6d4',
      '#8b5cf6',
      '#3b82f6',
      '#10b981',
      '#f59e0b',
    ],
  }

  chartInstance.setOption(option)
}

watch(
  () => props.data,
  (newData) => {
    if (chartInstance) {
      chartInstance.setOption({
        series: [{ data: newData }],
      })
    }
  },
  { deep: true },
)

onMounted(() => {
  initChart()

  if (window.ResizeObserver && chartRef.value) {
    resizeObserver = new ResizeObserver(() => {
      chartInstance?.resize()
    })
    const parent = chartRef.value.parentElement
    if (parent) resizeObserver.observe(parent)
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  chartInstance?.dispose()
})
</script>

<style scoped>
.chart-card {
  padding: clamp(20px, 3vw, 28px);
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
}

h3 {
  font-size: 15px;
  font-weight: 900;
  margin: 0 0 16px;
  color: rgba(255, 255, 255, 0.9);
  letter-spacing: 0.05em;
}

.chart-container {
  flex-grow: 1;
  width: 100%;
  height: 100%;
}
</style>
