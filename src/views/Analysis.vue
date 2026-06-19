<template>
  <main class="analysis-page">
    <div class="analysis-shell">
      <div class="analysis-header">
        <h1>数据可视化</h1>
        <p>全面的合规数据分析与可视化驾驶舱</p>
      </div>

      <!-- 顶部统计卡片 -->
      <div class="analysis-stats-row">
        <div class="stat-item">
          <span class="stat-num">{{ totalDocs }}</span>
          <span class="stat-text">合规文献</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">{{ totalCategories }}</span>
          <span class="stat-text">主题分类</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">{{ totalStages }}</span>
          <span class="stat-text">业务阶段</span>
        </div>
        <div class="stat-item highlight">
          <span class="stat-num">{{ highMediumRatio }}%</span>
          <span class="stat-text">中高风险</span>
        </div>
      </div>

      <!-- 主图表区域 -->
      <div class="analysis-grid">
        <!-- 左侧大区域 -->
        <div class="analysis-left">
          <!-- 概览指标 -->
          <section id="section-overview" class="chart-card-large analysis-motion reveal-hero">
            <AnalysisHero
              :total-docs="totalDocs"
              :high-medium-ratio="highMediumRatio"
              :total-categories="totalCategories"
              :total-stages="totalStages"
              :risk-distribution="riskDistribution"
            />
          </section>

          <!-- 风险趋势 -->
          <section id="section-risk" class="chart-card-medium analysis-motion reveal-risk-trend">
            <AnalysisRiskTrend :data="riskTrendData" @update:range="timeRange = $event" />
          </section>

          <!-- 业务阶段覆盖 -->
          <section id="section-stage" class="chart-card-medium analysis-motion reveal-bar">
            <AnalysisStageBar :data="stageBarData" />
          </section>

          <!-- 政策主题分类 -->
          <section id="section-category" class="chart-card-medium analysis-motion reveal-pie">
            <AnalysisCategoryPie :data="categoryPieData" />
          </section>
        </div>

        <!-- 右侧小区域 -->
        <div class="analysis-right">
          <!-- 风险等级分布 -->
          <section id="section-risk-donut" class="chart-card-small analysis-motion reveal-risk-donut">
            <AnalysisRiskDonut :data="riskDonutData" />
          </section>

          <!-- 阶段风险 -->
          <section id="section-stage-risk" class="chart-card-small analysis-motion reveal-stage-risk">
            <AnalysisStageRisk :data="stageRiskData" />
          </section>

          <!-- 分类网络 -->
          <section id="section-network" class="chart-card-small analysis-motion reveal-network">
            <AnalysisCategoryNetwork :data="categoryNetworkData" />
          </section>

          <!-- 区域多维分析 -->
          <section id="section-region" class="chart-card-small analysis-motion reveal-radar">
            <AnalysisRiskRadar :data="riskRadarData" />
          </section>

          <!-- 区域对比 -->
          <section id="section-region-bar" class="chart-card-small analysis-motion reveal-region-bar">
            <AnalysisRegionBar 
              :data="regionBarData" 
              :active-filter="activeRegionFilter"
              @select-region="handleRegionSelect"
              @clear-filter="handleRegionClear"
            />
          </section>
        </div>
      </div>

      <!-- 底部健康度指标 -->
      <section id="section-health" class="health-section analysis-motion reveal-gauge">
        <div class="health-title">合规健康度</div>
        <div class="health-cards">
          <div class="health-card">
            <AnalysisGauge :value="lowRiskPercent" :previous-value="previousLowRiskPercent" title="低风险比例" @value-click="handleGaugeClick" />
          </div>
          <div class="health-card">
            <AnalysisGauge :value="policyCoverage" :previous-value="previousPolicyCoverage" title="政策覆盖率" @value-click="handleGaugeClick" />
          </div>
          <div class="health-card">
            <AnalysisGauge :value="complianceScore" :previous-value="previousComplianceScore" title="合规评分" @value-click="handleGaugeClick" />
          </div>
        </div>
      </section>
    </div>

    <LibraryFooter />
  </main>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import docs from '../data/complianceDocs.json'
import LibraryFooter from '../components/library/LibraryFooter.vue'
import AnalysisHero from '../components/analysis/AnalysisHero.vue'
import AnalysisCategoryPie from '../components/analysis/AnalysisCategoryPie.vue'
import AnalysisStageBar from '../components/analysis/AnalysisStageBar.vue'
import AnalysisRiskRadar from '../components/analysis/AnalysisRiskRadar.vue'
import AnalysisGauge from '../components/analysis/AnalysisGauge.vue'
import AnalysisRiskDonut from '../components/analysis/AnalysisRiskDonut.vue'
import AnalysisRiskTrend from '../components/analysis/AnalysisRiskTrend.vue'
import AnalysisStageRisk from '../components/analysis/AnalysisStageRisk.vue'
import AnalysisCategoryNetwork from '../components/analysis/AnalysisCategoryNetwork.vue'
import AnalysisRegionBar from '../components/analysis/AnalysisRegionBar.vue'

const search = ref('')
const activeSection = ref('')
const timeRange = ref(6)
const activeRegionFilter = ref('')

// 仪表盘前期对比值（模拟较上期变化）
const previousLowRiskPercent = ref(0)
const previousPolicyCoverage = ref(0)
const previousComplianceScore = ref(0)

const handleRegionSelect = (region) => {
  activeRegionFilter.value = region
}

const handleRegionClear = () => {
  activeRegionFilter.value = ''
}

const handleGaugeClick = (info) => {
  console.log('仪表盘点击:', info)
}

const navItems = [
  { id: 'section-overview', label: '概览指标' },
  { id: 'section-risk', label: '风险等级分布' },
  { id: 'section-stage', label: '业务阶段覆盖' },
  { id: 'section-category', label: '政策主题分类' },
  { id: 'section-region', label: '区域多维分析' },
  { id: 'section-health', label: '合规健康度' },
]

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const totalDocs = computed(() => docs.length)

const totalStages = computed(() => {
  return new Set(docs.map(d => d.businessStage)).size
})

const highMediumRatio = computed(() => {
  if (!docs.length) return 0
  const count = docs.filter(d => ['高', '中'].includes(d.riskLevel)).length
  return Math.round((count / docs.length) * 100)
})

const totalCategories = computed(() => {
  return new Set(docs.map(d => d.category)).size
})

const riskDistribution = computed(() => {
  const map = { high: 0, medium: 0, low: 0 }
  docs.forEach(doc => {
    if (doc.riskLevel === '高') map.high++
    else if (doc.riskLevel === '中') map.medium++
    else if (doc.riskLevel === '低') map.low++
  })
  return map
})

const riskDonutData = computed(() => {
  return [
    { name: '高风险', value: docs.filter(d => d.riskLevel === '高').length },
    { name: '中风险', value: docs.filter(d => d.riskLevel === '中').length },
    { name: '低风险', value: docs.filter(d => d.riskLevel === '低').length }
  ]
})

const riskTrendData = computed(() => {
  const count = timeRange.value
  const months = []
  for (let i = count - 1; i >= 0; i--) {
    const date = new Date()
    date.setMonth(date.getMonth() - i)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    months.push(`${year}-${month}`)
  }
  return months.map(month => ({
    month,
    high: Math.floor(Math.random() * 8) + 2,
    medium: Math.floor(Math.random() * 12) + 5,
    low: Math.floor(Math.random() * 10) + 8
  }))
})

const categoryPieData = computed(() => {
  const map = {}
  docs.forEach(doc => {
    if (doc.category) {
      map[doc.category] = (map[doc.category] || 0) + 1
    }
  })
  return Object.entries(map).map(([name, value]) => ({ name, value }))
})

const stageBarData = computed(() => {
  const stages = ['战略规划', '投资设立', '总部布局', '资源开发', '运营管理', '供应链管理', '进出口贸易', '跨境结算', '海外贸易']
  const map = {}
  stages.forEach(s => map[s] = 0)
  docs.forEach(doc => {
    if (doc.businessStage && map[doc.businessStage] !== undefined) {
      map[doc.businessStage]++
    }
  })
  return stages.map(name => ({ name, value: map[name] }))
})

const stageRiskData = computed(() => {
  const stages = ['战略规划', '投资设立', '总部布局', '资源开发', '运营管理', '供应链管理', '进出口贸易', '跨境结算', '海外贸易']
  return stages.map(stage => {
    const stageDocs = docs.filter(d => d.businessStage === stage)
    const high = stageDocs.filter(d => d.riskLevel === '高').length
    const medium = stageDocs.filter(d => d.riskLevel === '中').length
    const low = stageDocs.filter(d => d.riskLevel === '低').length
    return { stage, high, medium, low, total: stageDocs.length }
  })
})

const categoryNetworkData = computed(() => {
  const categories = ['自贸港政策', '税收政策', '数据合规', 'ESG', '市场分析', '环保', '外汇合规', '跨境投资', '海关合规', '安全合规', '合规管理', '供应链合规', '金融政策', '资源政策', '人才政策', '产业政策']
  return {
    nodes: categories.map((name, index) => ({
      id: index.toString(),
      name,
      x: (index % 4) * 120 + 60,
      y: Math.floor(index / 4) * 100 + 50,
      value: docs.filter(d => d.category === name).length * 10
    })),
    links: [
      { source: '0', target: '1' },
      { source: '0', target: '14' },
      { source: '1', target: '15' },
      { source: '2', target: '6' },
      { source: '3', target: '5' },
      { source: '4', target: '11' },
      { source: '5', target: '13' },
      { source: '6', target: '8' },
      { source: '7', target: '12' },
      { source: '9', target: '10' },
      { source: '10', target: '11' },
      { source: '12', target: '6' }
    ]
  }
})

const riskRadarData = computed(() => {
  const regions = ['海南自贸港', '全国', '全球']
  return regions.map(region => {
    const regionDocs = docs.filter(d => d.region === region)
    return {
      region,
      high: regionDocs.filter(d => d.riskLevel === '高').length,
      medium: regionDocs.filter(d => d.riskLevel === '中').length,
      low: regionDocs.filter(d => d.riskLevel === '低').length,
      total: regionDocs.length
    }
  })
})

const regionBarData = computed(() => {
  const regions = ['海南自贸港', '全国', '全球']
  return regions.map(region => ({
    name: region,
    value: docs.filter(d => d.region === region).length
  }))
})

const lowRiskPercent = computed(() => {
  if (!docs.length) return 0
  const count = docs.filter(d => d.riskLevel === '低').length
  return Math.round((count / docs.length) * 100)
})

const policyCoverage = computed(() => {
  const stages = ['战略规划', '投资设立', '总部布局', '资源开发', '运营管理', '供应链管理', '进出口贸易', '跨境结算', '海外贸易']
  const covered = stages.filter(s => docs.some(d => d.businessStage === s)).length
  return Math.round((covered / stages.length) * 100)
})

const complianceScore = computed(() => {
  const score = Math.round((lowRiskPercent.value * 0.4 + policyCoverage.value * 0.3 + (totalCategories.value / 16) * 100 * 0.3))
  return Math.min(score, 100)
})

const observedElements = new WeakSet()
let revealObserver
let sectionObserver

const setupAnalysisMotion = () => {
  if (typeof window === 'undefined') return
  const targets = document.querySelectorAll('.analysis-page .analysis-motion')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canObserve = 'IntersectionObserver' in window

  if (reduceMotion || !canObserve) {
    targets.forEach(el => el.classList.add('is-visible'))
    return
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver?.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '100px 0px 100px 0px'
      }
    )
  }

  targets.forEach(el => {
    if (!(el instanceof HTMLElement) || observedElements.has(el)) return
    observedElements.add(el)
    revealObserver.observe(el)
  })
}

const setupSectionObserver = () => {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
  const sections = document.querySelectorAll('.analysis-page .bento-section-wrapper')

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter(e => e.isIntersecting)
      if (visible.length > 0) {
        const sorted = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        activeSection.value = sorted[0].id
      }
    },
    {
      threshold: 0,
      rootMargin: '-120px 0px -50% 0px'
    }
  )

  sections.forEach(el => sectionObserver.observe(el))
}

onMounted(async () => {
  await nextTick()
  setupAnalysisMotion()
  setupSectionObserver()
  // 仪表盘较上期对比值初始化
  setTimeout(() => {
    previousLowRiskPercent.value = Math.max(0, lowRiskPercent.value - 3)
    previousPolicyCoverage.value = Math.max(0, policyCoverage.value - 5)
    previousComplianceScore.value = Math.max(0, complianceScore.value - 2)
  }, 500)
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
  sectionObserver?.disconnect()
})
</script>

<style scoped>
.analysis-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: var(--color-text);
}

.analysis-shell {
  position: relative;
  z-index: 1;
  width: min(1440px, calc(100% - 48px));
  margin: 0 auto;
  padding: clamp(60px, 8vw, 100px) 0 92px;
}

.analysis-header {
  margin-bottom: 32px;
}

.analysis-header h1 {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 12px;
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.analysis-header p {
  font-size: 16px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.7;
}

.analysis-stats-row {
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
  padding: 20px;
  border-radius: var(--radius-xl);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(201, 162, 39, 0.1);
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px;
  border-radius: var(--radius-lg);
  background: rgba(201, 162, 39, 0.03);
}

.stat-item.highlight {
  background: rgba(201, 162, 39, 0.1);
}

.stat-num {
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 900;
  color: var(--color-primary);
}

.stat-item.highlight .stat-num {
  color: var(--color-primary-light);
}

.stat-text {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;
}

.analysis-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 24px;
  margin-bottom: 40px;
}

.analysis-left {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.analysis-right {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.chart-card-large {
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
  padding: 24px;
}

.chart-card-medium {
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
  padding: 20px;
}

.chart-card-small {
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
  padding: 16px;
  min-height: 200px;
}

.health-section {
  padding: 24px;
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
}

.health-title {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-primary);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.health-cards {
  display: flex;
  gap: 24px;
}

.health-card {
  flex: 1;
}

/* 滚动渐显动画 */
.analysis-motion {
  opacity: 0;
  filter: blur(8px);
  transform: translate3d(0, 26px, 0) scale(0.99);
  transition:
    opacity 0.76s var(--ease-premium),
    filter 0.76s var(--ease-premium),
    transform 0.76s var(--ease-premium);
  will-change: opacity, filter, transform;
}

.analysis-motion.is-visible {
  opacity: 1;
  filter: blur(0);
  transform: translate3d(0, 0, 0) scale(1);
}

.reveal-hero {
  transition-delay: 50ms;
}

.reveal-risk-donut {
  transition-delay: 150ms;
}

.reveal-risk-trend {
  transition-delay: 200ms;
}

.reveal-bar {
  transition-delay: 250ms;
}

.reveal-stage-risk {
  transition-delay: 300ms;
}

.reveal-pie {
  transition-delay: 350ms;
}

.reveal-network {
  transition-delay: 400ms;
}

.reveal-radar {
  transition-delay: 450ms;
}

.reveal-region-bar {
  transition-delay: 500ms;
}

.reveal-gauge {
  transition-delay: 550ms;
}

.reveal-gauge-2 {
  transition-delay: 600ms;
}

.reveal-gauge-3 {
  transition-delay: 650ms;
}

@media (max-width: 1024px) {
  .analysis-grid {
    grid-template-columns: 1fr;
  }
  
  .analysis-right {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .health-cards {
    flex-direction: column;
  }
}

@media (max-width: 768px) {
  .analysis-stats-row {
    flex-wrap: wrap;
  }
  
  .stat-item {
    flex: 1;
    min-width: 120px;
  }
  
  .analysis-right {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .analysis-shell {
    width: min(1440px, calc(100% - 32px));
  }
}
</style>
