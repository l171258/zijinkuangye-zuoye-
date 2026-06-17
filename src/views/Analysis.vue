<template>
  <main class="analysis-page">
    <SubpageBgVideo src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4" />
    <LibraryTopNav v-model:search="search" />
    
    <div class="analysis-shell">
      <AnalysisHero 
        class="analysis-motion reveal-hero" 
        :total-docs="totalDocs" 
        :high-medium-ratio="highMediumRatio" 
        :total-categories="totalCategories"
        :total-stages="totalStages"
        :risk-distribution="riskDistribution"
      />
      
      <div class="charts-section">
        <div class="charts-section-header">
          <h2 class="charts-section-title">风险等级分布分析</h2>
          <p class="charts-section-desc">从多个维度分析合规风险等级分布情况</p>
        </div>
        
        <div class="charts-row">
          <AnalysisRiskDonut class="analysis-motion reveal-risk-donut" :data="riskDonutData" />
          <AnalysisRiskTrend class="analysis-motion reveal-risk-trend" :data="riskTrendData" />
        </div>
      </div>
      
      <div class="charts-section">
        <div class="charts-section-header">
          <h2 class="charts-section-title">业务阶段覆盖分析</h2>
          <p class="charts-section-desc">项目全生命周期各关键节点的合规文献分布</p>
        </div>
        
        <div class="charts-row">
          <AnalysisStageBar class="analysis-motion reveal-bar" :data="stageBarData" />
          <AnalysisStageRisk class="analysis-motion reveal-stage-risk" :data="stageRiskData" />
        </div>
      </div>
      
      <div class="charts-section">
        <div class="charts-section-header">
          <h2 class="charts-section-title">政策主题分类体系</h2>
          <p class="charts-section-desc">多层次政策主题分类与关联性分析</p>
        </div>
        
        <div class="charts-row">
          <AnalysisCategoryPie class="analysis-motion reveal-pie" :data="categoryPieData" />
          <AnalysisCategoryNetwork class="analysis-motion reveal-network" :data="categoryNetworkData" />
        </div>
      </div>
      
      <div class="charts-section">
        <div class="charts-section-header">
          <h2 class="charts-section-title">区域与风险多维分析</h2>
          <p class="charts-section-desc">不同区域的风险分布与政策覆盖情况</p>
        </div>
        
        <div class="charts-row">
          <AnalysisRiskRadar class="analysis-motion reveal-radar" :data="riskRadarData" />
          <AnalysisRegionBar class="analysis-motion reveal-region-bar" :data="regionBarData" />
        </div>
      </div>
      
      <div class="charts-section">
        <div class="charts-section-header">
          <h2 class="charts-section-title">合规健康度评估</h2>
          <p class="charts-section-desc">综合评估合规管理体系健康状态</p>
        </div>
        
        <div class="gauge-row">
          <AnalysisGauge class="analysis-motion reveal-gauge" :value="lowRiskPercent" title="低风险比例" />
          <AnalysisGauge class="analysis-motion reveal-gauge-2" :value="policyCoverage" title="政策覆盖率" />
          <AnalysisGauge class="analysis-motion reveal-gauge-3" :value="complianceScore" title="合规评分" />
        </div>
      </div>
    </div>
    
    <LibraryFooter />
  </main>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import docs from '../data/complianceDocs.json'
import LibraryTopNav from '../components/gonggongzujian/LibraryTopNav.vue'
import SubpageBgVideo from '../components/gonggongzujian/SubpageBgVideo.vue'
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
  const months = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06']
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

onMounted(async () => {
  await nextTick()
  setupAnalysisMotion()
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
})
</script>

<style scoped>
.analysis-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: var(--color-text);
}

.analysis-page::before {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.012) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.012) 1px, transparent 1px);
  background-size: 80px 80px;
  mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.76) 50%, transparent 100%);
  content: '';
}

.analysis-shell {
  position: relative;
  z-index: 1;
  width: min(1440px, calc(100% - 48px));
  margin: 0 auto;
  padding: clamp(60px, 8vw, 100px) 0 92px;
}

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

.charts-section {
  margin-top: clamp(30px, 4vw, 48px);
}

.charts-section-header {
  margin-bottom: clamp(20px, 2.6vw, 32px);
}

.charts-section-title {
  font-size: clamp(22px, 3vw, 32px);
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 8px;
}

.charts-section-desc {
  font-size: 15px;
  color: var(--color-text-muted);
  margin: 0;
}

.charts-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(20px, 2.6vw, 32px);
}

.gauge-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(20px, 2.6vw, 32px);
}

@media (min-width: 860px) {
  .charts-row {
    grid-template-columns: 1fr 1fr;
  }
  
  .gauge-row {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 700px) {
  .analysis-shell {
    width: min(1440px, calc(100% - 32px));
  }
}
</style>
