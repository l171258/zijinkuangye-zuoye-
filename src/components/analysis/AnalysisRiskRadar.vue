<template>
  <div class="chart-card">
    <h3>地域风险分布</h3>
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

  const indicator = [
    { name: '高风险', max: Math.max(...props.data.map((item) => item.high), 1) },
    { name: '中风险', max: Math.max(...props.data.map((item) => item.medium), 1) },
    { name: '低风险', max: Math.max(...props.data.map((item) => item.low), 1) },
  ]

  const seriesData = props.data.map((item) => ({
    name: item.region,
    value: [item.high, item.medium, item.low],
  }))

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      backgroundColor: 'rgba(10, 22, 40, 0.88)',
      borderColor: 'rgba(0, 212, 255, 0.15)',
      borderWidth: 1,
      textStyle: {
        color: '#e8eaed',
        fontSize: 12,
        fontFamily: 'inherit',
      },
    },
    legend: {
      data: props.data.map((item) => item.region),
      bottom: '2%',
      textStyle: {
        color: 'rgba(255, 255, 255, 0.72)',
        fontSize: 11,
      },
    },
    radar: {
      indicator,
      center: ['50%', '45%'],
      radius: '65%',
      axisName: {
        color: '#9ca3af',
        fontSize: 12,
      },
      splitArea: {
        areaStyle: {
          color: ['rgba(0, 212, 255, 0.03)', 'rgba(168, 85, 247, 0.03)'],
        },
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.08)',
        },
      },
    },
    series: [
      {
        type: 'radar',
        data: seriesData,
        lineStyle: {
          width: 2,
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(0, 212, 255, 0.4)' },
              { offset: 1, color: 'rgba(168, 85, 247, 0.1)' },
            ],
          },
        },
        symbol: 'circle',
        symbolSize: 6,
        itemStyle: {
          color: '#00d4ff',
        },
      },
    ],
  }

  chartInstance.setOption(option)
}

watch(
  () => props.data,
  (newData) => {
    if (chartInstance) {
      const indicator = [
        { name: '高风险', max: Math.max(...newData.map((item) => item.high), 1) },
        { name: '中风险', max: Math.max(...newData.map((item) => item.medium), 1) },
        { name: '低风险', max: Math.max(...newData.map((item) => item.low), 1) },
      ]

      const seriesData = newData.map((item) => ({
        name: item.region,
        value: [item.high, item.medium, item.low],
      }))

      chartInstance.setOption({
        legend: {
          data: newData.map((item) => item.region),
        },
        radar: {
          indicator,
        },
        series: [
          {
            data: seriesData,
          },
        ],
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
