<template>
  <main class="keywords-page">
    <div class="keywords-shell">
      <div class="keywords-header">
        <h1>关键词分析</h1>
        <p>基于文本挖掘技术，自动提取并分析合规文本中的核心关键词，构建智能关联网络</p>
      </div>

      <div class="keywords-stats-bar">
        <div class="stat-box">
          <span class="stat-value">{{ totalKeywords }}</span>
          <span class="stat-label">提取关键词</span>
        </div>
        <div class="stat-box">
          <span class="stat-value">{{ avgKeywords }}</span>
          <span class="stat-label">平均关键词/文献</span>
        </div>
        <div class="stat-box">
          <span class="stat-value">{{ relatedDocs.length }}</span>
          <span class="stat-label">当前关联文献</span>
        </div>
      </div>

      <div class="keywords-main">
        <div class="keywords-cloud-section">
          <div class="section-title">
            <h2>关键词云</h2>
            <span class="hint">点击关键词查看详情</span>
          </div>
          <div class="cloud-container">
            <KeywordCloud
              class="keywords-motion reveal-cloud"
              :keywords="keywordsList"
              :active-keyword="activeKeyword"
              @select-keyword="handleKeywordSelect"
            />
          </div>

          <div class="cloud-footer">
            <div class="cloud-stats">
              <div class="cloud-stat">
                <span class="cs-value">{{ topKeywords.length }}</span>
                <span class="cs-label">热门关键词</span>
              </div>
              <div class="cloud-stat">
                <span class="cs-value">{{ totalKeywords }}</span>
                <span class="cs-label">总关键词数</span>
              </div>
              <div class="cloud-stat">
                <span class="cs-value">{{ docs.length }}</span>
                <span class="cs-label">关联文献</span>
              </div>
            </div>
          </div>
        </div>

        <div class="keywords-details">
          <div class="details-header">
            <h2>分析详情</h2>
            <div v-if="activeKeyword" class="active-keyword-tag">
              当前关键词: <strong>{{ activeKeyword }}</strong>
            </div>
          </div>
          
          <div class="details-grid">
            <div class="detail-card wide">
              <KeywordDashboard
                class="keywords-motion reveal-dashboard"
                :keyword="activeKeyword"
                :doc-count="dashboardData.docCount"
                :risk-levels="dashboardData.riskLevels"
                :business-stages="dashboardData.businessStages"
                :categories="dashboardData.categories"
              />
            </div>
            
            <!-- 只保留一个关键词趋势卡片，删除重复第二个 -->
            <div class="detail-card">
              <div class="card-title">关键词趋势</div>
              <div class="trend-chart">
                <div
                  v-for="(item, index) in keywordTrend"
                  :key="index"
                  class="trend-bar-container"
                >
                  <span class="trend-label">{{ item.month }}</span>
                  <div class="trend-bar-wrapper">
                    <!-- 增加最小高度兜底，避免0数值完全看不见 -->
                    <div
                      class="trend-bar"
                      :style="{ height: `${Math.max((item.count / maxTrendCount) * 100, 2)}%` }"
                    ></div>
                  </div>
                  <span class="trend-value">{{ item.count }}</span>
                </div>
              </div>
            </div>

            <div class="detail-card">
              <div class="card-title">高频关键词</div>
              <div class="top-keywords-list">
                <div
                  v-for="(kw, index) in topKeywords"
                  :key="kw.name"
                  class="top-kw-item"
                  :class="{ active: activeKeyword === kw.name }"
                  @click="handleKeywordSelect(kw.name)"
                >
                  <span class="kw-rank" :class="`rank-${index + 1}`">{{ index + 1 }}</span>
                  <span class="kw-text">{{ kw.name }}</span>
                  <span class="kw-freq">{{ kw.count }}次</span>
                </div>
              </div>
            </div>

            <div class="detail-card">
              <div class="card-title">相关关键词</div>
              <div class="related-keywords">
                <button
                  v-for="kw in relatedKeywords"
                  :key="kw.name"
                  class="related-kw-btn"
                  :class="{ active: activeKeyword === kw.name }"
                  @click="handleKeywordSelect(kw.name)"
                >
                  <span class="kw-name">{{ kw.name }}</span>
                  <span class="kw-count">{{ kw.count }}</span>
                </button>
              </div>
            </div>

            <div class="detail-card">
              <div class="card-title">来源类型分布</div>
              <div class="source-distribution">
                <div
                  v-for="source in sourceDistribution"
                  :key="source.name"
                  class="source-item"
                >
                  <span class="source-dot" :style="{ background: source.color }"></span>
                  <span class="source-name">{{ source.name }}</span>
                  <span class="source-count">{{ source.count }}</span>
                </div>
              </div>
            </div>

            <div class="detail-card">
              <div class="card-title">业务阶段覆盖</div>
              <div class="stage-coverage">
                <div
                  v-for="stage in stageCoverage"
                  :key="stage.name"
                  class="stage-item"
                >
                  <span class="stage-name">{{ stage.name }}</span>
                  <div class="stage-bar">
                    <div
                      class="stage-fill"
                      :style="{ width: `${stage.percentage}%` }"
                    ></div>
                  </div>
                  <span class="stage-percent">{{ stage.percentage }}%</span>
                </div>
              </div>
            </div>

            <div class="detail-card wide">
              <div class="card-title">关键词热度排行</div>
              <div class="keyword-ranking">
                <div
                  v-for="(kw, index) in keywordRanking"
                  :key="kw.name"
                  class="ranking-item"
                  :class="{ active: activeKeyword === kw.name }"
                  @click="handleKeywordSelect(kw.name)"
                >
                  <span class="ranking-num" :class="`rank-${index + 1}`">{{ index + 1 }}</span>
                  <div class="ranking-info">
                    <span class="ranking-name">{{ kw.name }}</span>
                    <div class="ranking-bar">
                      <div class="ranking-fill" :style="{ width: `${(kw.count / maxKeywordCount) * 100}%` }"></div>
                    </div>
                  </div>
                  <span class="ranking-count">{{ kw.count }}</span>
                </div>
              </div>
            </div>

            <div class="detail-card">
              <div class="card-title">合规分类分布</div>
              <div class="category-distribution">
                <div
                  v-for="cat in categoryDistribution"
                  :key="cat.name"
                  class="category-item"
                >
                  <div class="category-bar-wrapper">
                    <div class="category-bar" :style="{ width: `${(cat.count / maxCategoryCount) * 100}%` }"></div>
                  </div>
                  <span class="category-name">{{ cat.name }}</span>
                  <span class="category-count">{{ cat.count }}</span>
                </div>
              </div>
            </div>

            <div class="detail-card">
              <div class="card-title">区域分布</div>
              <div class="region-distribution">
                <div
                  v-for="region in regionDistribution"
                  :key="region.name"
                  class="region-item"
                >
                  <span class="region-name">{{ region.name }}</span>
                  <span class="region-count">{{ region.count }}</span>
                  <div class="region-progress">
                    <div class="region-fill" :style="{ width: `${(region.count / maxRegionCount) * 100}%` }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="related-section">
        <div class="section-title">
          <h2>关联文献</h2>
          <span class="count">{{ relatedDocs.length }} 篇</span>
        </div>
        <KeywordRelatedList
          class="keywords-motion reveal-list"
          :keyword="activeKeyword"
          :docs="relatedDocs"
        />
      </div>
    </div>

    <LibraryFooter />
  </main>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import docs from '../data/complianceDocs.json'
console.log('原始全部文档数组', docs)
import LibraryFooter from '../components/library/LibraryFooter.vue'
import KeywordHeader from '../components/keywords/KeywordHeader.vue'
import KeywordCloud from '../components/keywords/KeywordCloud.vue'
import KeywordDashboard from '../components/keywords/KeywordDashboard.vue'
import KeywordRelatedList from '../components/keywords/KeywordRelatedList.vue'

const search = ref('')
const activeKeyword = ref('')

const keywordsList = computed(() => {
  const map = {}
  docs.forEach(doc => {
    if (doc.keywords && Array.isArray(doc.keywords)) {
      doc.keywords.forEach(kw => {
        map[kw] = (map[kw] || 0) + 1
      })
    }
  })
  return Object.entries(map).map(([name, count]) => ({ name, count }))
})

const totalKeywords = computed(() => keywordsList.value.length)

const topKeywords = computed(() => {
  return [...keywordsList.value].sort((a, b) => b.count - a.count).slice(0, 3)
})

const avgKeywords = computed(() => {
  if (!docs.length) return '0.0'
  const total = docs.reduce((sum, doc) => sum + (doc.keywords ? doc.keywords.length : 0), 0)
  return (total / docs.length).toFixed(1)
})

const relatedDocs = computed(() => {
  if (!activeKeyword.value) return []
  const res = docs.filter(doc => doc.keywords && doc.keywords.includes(activeKeyword.value))
  console.log('筛选后的第一条完整文档', res[0])
  return res
})

const dashboardData = computed(() => {
  if (!activeKeyword.value || !relatedDocs.value.length) {
    return {
      docCount: 0,
      riskLevels: { 高: 0, 中: 0, 低: 0 },
      businessStages: [],
      categories: []
    }
  }

  const list = relatedDocs.value
  const riskLevels = { 高: 0, 中: 0, 低: 0 }
  const stagesMap = {}
  const catsMap = {}

  list.forEach(doc => {
    if (doc.riskLevel in riskLevels) {
      riskLevels[doc.riskLevel]++
    } else {
      riskLevels[doc.riskLevel] = 1
    }

    if (doc.businessStage) {
      stagesMap[doc.businessStage] = (stagesMap[doc.businessStage] || 0) + 1
    }

    if (doc.category) {
      catsMap[doc.category] = (catsMap[doc.category] || 0) + 1
    }
  })

  const businessStages = Object.entries(stagesMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

  const categories = Object.entries(catsMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

  return {
    docCount: list.length,
    riskLevels,
    businessStages,
    categories
  }
})

const relatedKeywords = computed(() => {
  if (!activeKeyword.value || !relatedDocs.value.length) {
    return []
  }

  const kwMap = {}
  relatedDocs.value.forEach(doc => {
    if (doc.keywords && Array.isArray(doc.keywords)) {
      doc.keywords.forEach(kw => {
        if (kw !== activeKeyword.value) {
          kwMap[kw] = (kwMap[kw] || 0) + 1
        }
      })
    }
  })

  return Object.entries(kwMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
})

const keywordTrend = computed(() => {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月']
  if (!activeKeyword.value) {
    console.log('暂无选中关键词，全部置0')
    return months.map(m => ({ month: m, count: 0 }))
  }

  const monthMap = {}
  months.forEach(m => monthMap[m] = 0)
  console.log('当前选中关键词：', activeKeyword.value)
  console.log('该关键词关联文档数组：', relatedDocs.value)

  relatedDocs.value.forEach((doc, idx) => {
    console.log(`文档${idx+1}：完整文档`, doc)
    // 修正：匹配JSON真实字段 publishDate
    let dateStr = doc.publishDate ?? null
    console.log(`文档${idx+1}读取到的publishDate：`, dateStr)

    if (!dateStr) {
      console.log(`文档${idx+1}无日期，跳过`)
      return
    }
    // 兼容 2026-04-15 / 2026-04-15 12:00:00 两种格式
    if (dateStr.includes(' ')) {
      dateStr = dateStr.split(' ')[0]
    }
    if (!dateStr.includes('-')) {
      console.log(`文档${idx+1}日期格式不是横杠分隔，跳过`, dateStr)
      return
    }

    // 截取月份
    const monthStr = dateStr.substring(5, 7)
    const numMonth = parseInt(monthStr, 10)

    // 只统计 1~6 月
    if (numMonth >= 1 && numMonth <= 6) {
      const monthName = `${numMonth}月`
      monthMap[monthName]++
      console.log(`匹配月份${monthName}，计数+1`)
    } else {
      console.log(`月份${numMonth}超出1-6范围，跳过`)
    }
  })

  const result = months.map(m => ({ month: m, count: monthMap[m] || 0 }))
  console.log('最终趋势统计结果：', result)
  return result
})

const maxTrendCount = computed(() => {
  const max = Math.max(...keywordTrend.value.map(t => t.count), 1)
  return max
})

const sourceDistribution = computed(() => {
  if (!activeKeyword.value || !relatedDocs.value.length) {
    return []
  }

  const sourceColors = {
    '法律法规': '#c9a227',
    '政策文件': '#4ade80',
    '行业标准': '#60a5fa',
    '学术论文': '#f472b6',
    '新闻资讯': '#a78bfa'
  }

  const sourceMap = {}
  relatedDocs.value.forEach(doc => {
    if (doc.sourceType) {
      sourceMap[doc.sourceType] = (sourceMap[doc.sourceType] || 0) + 1
    }
  })

  return Object.entries(sourceMap)
    .map(([name, count]) => ({
      name,
      count,
      color: sourceColors[name] || '#c9a227'
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
})

const stageCoverage = computed(() => {
  if (!activeKeyword.value || !relatedDocs.value.length) {
    return []
  }

  const stages = ['投资决策', '勘查阶段', '开采阶段', '加工阶段', '销售阶段']
  const stageMap = {}
  stages.forEach(s => stageMap[s] = 0)

  relatedDocs.value.forEach(doc => {
    if (doc.businessStage && stageMap[doc.businessStage] !== undefined) {
      stageMap[doc.businessStage]++
    }
  })

  return stages.map(name => ({
    name,
    count: stageMap[name] || 0,
    percentage: Math.round((stageMap[name] / relatedDocs.value.length) * 100) || 0
  })).filter(s => s.count > 0)
})

const keywordRanking = computed(() => {
  return [...keywordsList.value]
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
})

const maxKeywordCount = computed(() => {
  const max = Math.max(...keywordsList.value.map(k => k.count), 1)
  return max
})

const categoryDistribution = computed(() => {
  if (!activeKeyword.value || !relatedDocs.value.length) {
    return []
  }

  const catMap = {}
  relatedDocs.value.forEach(doc => {
    if (doc.category) {
      catMap[doc.category] = (catMap[doc.category] || 0) + 1
    }
  })

  return Object.entries(catMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
})

const maxCategoryCount = computed(() => {
  const max = Math.max(...categoryDistribution.value.map(c => c.count), 1)
  return max
})

const regionDistribution = computed(() => {
  if (!activeKeyword.value || !relatedDocs.value.length) {
    return []
  }

  const regionMap = {}
  relatedDocs.value.forEach(doc => {
    if (doc.region) {
      regionMap[doc.region] = (regionMap[doc.region] || 0) + 1
    }
  })

  return Object.entries(regionMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
})

const maxRegionCount = computed(() => {
  const max = Math.max(...regionDistribution.value.map(r => r.count), 1)
  return max
})

const handleKeywordSelect = (kw) => {
  activeKeyword.value = kw
  console.log('手动切换关键词：', kw)
}

const observedElements = new WeakSet()
let revealObserver

const setupKeywordsMotion = () => {
  if (typeof window === 'undefined') return
  const targets = document.querySelectorAll('.keywords-page .keywords-motion')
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
  setupKeywordsMotion()

  if (topKeywords.value.length > 0) {
    activeKeyword.value = topKeywords.value[0].name
    await nextTick()
    keywordTrend.value
  }
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
})
</script>

<style scoped>
.keywords-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: var(--color-text);
}

.keywords-shell {
  position: relative;
  z-index: 1;
  width: min(1440px, calc(100% - 48px));
  margin: 0 auto;
  padding: clamp(60px, 8vw, 100px) 0 92px;
}

.keywords-header {
  margin-bottom: 32px;
}

.keywords-header h1 {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 12px;
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.keywords-header p {
  font-size: 16px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.7;
}

.keywords-stats-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
  padding: 20px;
  border-radius: var(--radius-xl);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(201, 162, 39, 0.1);
}

.stat-box {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.stat-value {
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 900;
  color: var(--color-primary);
}

.stat-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;
}

.keywords-main {
  display: grid;
  grid-template-columns: 1.6fr 0.9fr;
  gap: 32px;
  margin-bottom: 40px;
}

.keywords-cloud-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.section-title h2 {
  font-size: 18px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0;
}

.section-title .hint {
  font-size: 12px;
  color: var(--color-text-muted);
}

.section-title .count {
  font-size: 13px;
  font-weight: 900;
  color: var(--color-primary);
  padding: 4px 12px;
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.1);
}

.cloud-container {
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  padding: 20px;
  min-height: 300px;
}

.cloud-footer {
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  padding: 16px;
  margin-top: 16px;
}

.cloud-stats {
  display: flex;
  justify-content: space-around;
}

.cloud-stat {
  text-align: center;
}

.cs-value {
  display: block;
  font-size: 24px;
  font-weight: 900;
  color: var(--color-primary);
}

.cs-label {
  font-size: 11px;
  color: var(--color-text-muted);
}

.detail-card.small-card {
  padding: 14px;
}

.top-keywords-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.top-kw-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
  background: rgba(255, 255, 255, 0.03);
}

.top-kw-item:hover {
  background: rgba(201, 162, 39, 0.1);
  transform: translateX(4px);
}

.top-kw-item.active {
  background: rgba(201, 162, 39, 0.15);
}

.kw-rank {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 900;
  color: var(--color-text-muted);
  background: rgba(255, 255, 255, 0.1);
}

.kw-rank.rank-1 {
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  color: #000;
}

.kw-rank.rank-2 {
  background: linear-gradient(135deg, #9ca3af, #6b7280);
  color: #fff;
}

.kw-rank.rank-3 {
  background: linear-gradient(135deg, #d97706, #b45309);
  color: #fff;
}

.kw-text {
  flex: 1;
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-light);
}

.kw-freq {
  font-size: 11px;
  font-weight: 900;
  color: var(--color-primary);
}

.keywords-details {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.details-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.details-header h2 {
  font-size: 18px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0;
}

.active-keyword-tag {
  font-size: 13px;
  color: var(--color-text-muted);
  padding: 6px 14px;
  border-radius: var(--radius-lg);
  background: rgba(201, 162, 39, 0.1);
}

.active-keyword-tag strong {
  color: var(--color-primary);
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.detail-card {
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  padding: 16px;
}

.detail-card.wide {
  grid-column: span 2;
}

.detail-card.large {
  grid-column: span 2;
}

.card-title {
  font-size: 13px;
  font-weight: 900;
  color: var(--color-primary);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.risk-bars {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.risk-bar-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.risk-label {
  width: 60px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.risk-bar {
  flex: 1;
  height: 8px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.risk-fill {
  height: 100%;
  border-radius: var(--radius-full);
  transition: width 0.5s var(--ease-premium);
}

.risk-fill.high {
  background: var(--color-danger);
}

.risk-fill.medium {
  background: var(--color-warning);
}

.risk-fill.low {
  background: var(--color-success);
}

.risk-num {
  width: 30px;
  text-align: right;
  font-size: 13px;
  font-weight: 900;
  color: var(--color-text-light);
}

.related-keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.related-kw-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.03);
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.related-kw-btn:hover {
  border-color: var(--color-primary);
  background: rgba(201, 162, 39, 0.1);
  transform: translateY(-2px);
}

.related-kw-btn.active {
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.2), rgba(184, 134, 11, 0.1));
  border-color: var(--color-primary);
}

.kw-name {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-light);
}

.kw-count {
  font-size: 11px;
  font-weight: 900;
  color: var(--color-primary);
  padding: 2px 6px;
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.1);
}

.trend-chart {
  /* 关键：整体底部对齐，柱子从下往上生长 */
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
  height: 80px;
  padding-top: 8px;
}

.trend-bar-container {
  flex: 1;
  display: flex;
  /* 垂直方向排布：月份文字 → 柱状容器 → 数字 */
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.trend-label {
  font-size: 10px;
  color: var(--color-text-muted);
}

.trend-bar-wrapper {
  flex: 1;
  width: 100%;
  max-width: 24px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.05);
  /* 内部柱子底部对齐容器底部 */
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}

.trend-bar {
  width: 100%;
  border-radius: var(--radius-md);
  background: linear-gradient(180deg, var(--color-primary), rgba(201, 162, 39, 0.3));
  transition: height 0.5s var(--ease-premium);
  /* 最小高度兜底，杜绝完全消失 */
  min-height: 2px;
}

.trend-value {
  font-size: 10px;
  font-weight: 900;
  color: var(--color-primary);
}

.source-distribution {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.source-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.source-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.source-name {
  flex: 1;
  font-size: 12px;
  color: var(--color-text-light);
}

.source-count {
  font-size: 12px;
  font-weight: 900;
  color: var(--color-primary);
}

.stage-coverage {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.stage-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.stage-name {
  width: 60px;
  font-size: 11px;
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.stage-bar {
  flex: 1;
  height: 6px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.stage-fill {
  height: 100%;
  border-radius: var(--radius-full);
  background: linear-gradient(90deg, var(--color-primary), rgba(201, 162, 39, 0.5));
  transition: width 0.5s var(--ease-premium);
}

.stage-percent {
  width: 36px;
  font-size: 11px;
  font-weight: 900;
  color: var(--color-primary);
  text-align: right;
}

.keyword-ranking {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ranking-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
  background: rgba(255, 255, 255, 0.03);
}

.ranking-item:hover {
  background: rgba(201, 162, 39, 0.1);
}

.ranking-item.active {
  background: rgba(201, 162, 39, 0.15);
}

.ranking-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 900;
  color: var(--color-text-muted);
  background: rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

.ranking-num.rank-1 {
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  color: #000;
}

.ranking-num.rank-2 {
  background: linear-gradient(135deg, #9ca3af, #6b7280);
  color: #fff;
}

.ranking-num.rank-3 {
  background: linear-gradient(135deg, #d97706, #b45309);
  color: #fff;
}

.ranking-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ranking-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-text-light);
}

.ranking-bar {
  height: 4px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.ranking-fill {
  height: 100%;
  border-radius: var(--radius-full);
  background: linear-gradient(90deg, var(--color-primary), rgba(201, 162, 39, 0.5));
  transition: width 0.5s var(--ease-premium);
}

.ranking-count {
  font-size: 13px;
  font-weight: 900;
  color: var(--color-primary);
  width: 40px;
  text-align: right;
}

.category-distribution {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.category-bar-wrapper {
  flex: 1;
  height: 6px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.category-bar {
  height: 100%;
  border-radius: var(--radius-full);
  background: linear-gradient(90deg, var(--color-primary), rgba(201, 162, 39, 0.4));
  transition: width 0.5s var(--ease-premium);
}

.category-name {
  width: 50px;
  font-size: 11px;
  color: var(--color-text-light);
  flex-shrink: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-count {
  font-size: 11px;
  font-weight: 900;
  color: var(--color-primary);
  width: 24px;
  text-align: right;
}

.region-distribution {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.region-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.region-name {
  width: 50px;
  font-size: 11px;
  color: var(--color-text-light);
  flex-shrink: 0;
}

.region-count {
  font-size: 11px;
  font-weight: 900;
  color: var(--color-primary);
  width: 24px;
  text-align: right;
}

.region-progress {
  flex: 1;
  height: 4px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.region-fill {
  height: 100%;
  border-radius: var(--radius-full);
  background: linear-gradient(90deg, #60a5fa, #3b82f6);
  transition: width 0.5s var(--ease-premium);
}

.related-section {
  padding-top: 20px;
  border-top: 1px solid var(--color-border);
}

.keywords-motion {
  opacity: 0;
  filter: blur(8px);
  transform: translate3d(0, 26px, 0) scale(0.99);
  transition:
    opacity 0.76s var(--ease-premium),
    filter 0.76s var(--ease-premium),
    transform 0.76s var(--ease-premium);
  will-change: opacity, filter, transform;
}

.keywords-motion.is-visible {
  opacity: 1;
  filter: blur(0);
  transform: translate3d(0, 0, 0) scale(1);
}

.reveal-header {
  transition-delay: 50ms;
}

.reveal-cloud {
  transition-delay: 150ms;
}

.reveal-dashboard {
  transition-delay: 250ms;
}

.reveal-list {
  transition-delay: 350ms;
}

@media (max-width: 860px) {
  .keywords-columns {
    flex-direction: column;
  }

  .keywords-left,
  .keywords-right {
    width: 100%;
  }
}

@media (max-width: 700px) {
  .keywords-shell {
    width: min(1440px, calc(100% - 32px));
  }
}
</style>