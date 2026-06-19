<template>
  <main class="library-page">
    <div class="library-shell">
      <div class="library-header">
        <h1>合规文献库</h1>
        <p>汇聚跨境矿业相关政策法规、行业动态与企业公告，构建全面的合规知识体系</p>
      </div>

      <div class="library-toolbar-row">
        <div class="search-box">
          <input v-model="search" type="search" placeholder="搜索标题、关键词、地区或风险..." />
          <span class="search-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
        </div>
        <LibraryToolbar
          :total="normalizedDocs.length"
          :filtered-total="filteredDocs.length"
          :active-label="activeCategoryConfig.label"
          :sort-order="sortOrder"
          @reset="resetFilters"
          @toggle-sort="toggleSort"
        />
        <ExportButton />
      </div>

      <div class="category-tabs">
        <button
          v-for="category in categories"
          :key="category.key"
          type="button"
          class="category-tab"
          :class="{ active: activeCategory === category.key }"
          @click="selectCategory(category.key)"
        >
          {{ category.label }} <span class="category-count">{{ category.count }}</span>
        </button>
      </div>

      <div class="library-content">
        <aside class="library-sidebar">
          <div class="sidebar-section">
            <h3>风险等级分布</h3>
            <div class="risk-stats">
              <div class="risk-item high">
                <span class="risk-dot"></span>
                <span class="risk-label">高风险</span>
                <span class="risk-count">{{ insight.highRisk }}</span>
              </div>
              <div class="risk-item medium">
                <span class="risk-dot"></span>
                <span class="risk-label">中风险</span>
                <span class="risk-count">{{ Math.round(insight.total * 0.4) }}</span>
              </div>
              <div class="risk-item low">
                <span class="risk-dot"></span>
                <span class="risk-label">低风险</span>
                <span class="risk-count">{{ insight.total - insight.highRisk - Math.round(insight.total * 0.4) }}</span>
              </div>
            </div>
          </div>
          <div class="sidebar-section">
            <h3>来源类型</h3>
            <div class="source-stats">
              <div class="source-item">
                <span class="source-label">政策法规</span>
                <span class="source-count">{{ metrics.policies }}</span>
              </div>
              <div class="source-item">
                <span class="source-label">行业动态</span>
                <span class="source-count">{{ metrics.news }}</span>
              </div>
              <div class="source-item">
                <span class="source-label">企业公告</span>
                <span class="source-count">{{ metrics.company }}</span>
              </div>
            </div>
          </div>
        </aside>

        <div class="library-main">
          <div v-if="pagedDocs.length" :key="'list-' + listMotionKey" class="document-list">
            <div
              v-for="(doc, index) in pagedDocs"
              :key="doc.id"
              class="document-motion-item library-motion reveal-document"
              :style="{ '--library-delay': `${Math.min(index * 92, 260)}ms` }"
            >
              <LibraryCard :doc="doc" :expanded="expandedId === doc.id" @toggle-detail="toggleDetail" />
            </div>
          </div>

          <section v-else :key="'empty-' + listMotionKey" class="empty-state">
            <h2>没有找到匹配文本</h2>
            <p>可以换一个关键词，或者点击 Filter 回到全部资料。</p>
            <button type="button" @click="resetFilters">查看全部资料</button>
          </section>

          <LibraryPagination
            class="library-motion reveal-pagination"
            :current-page="currentPage"
            :total-pages="totalPages"
            @change="setPage"
          />
        </div>
      </div>
    </div>

    <span id="classification" class="anchor-target"></span>
    <span id="keyword-analysis" class="anchor-target"></span>
    <LibraryFooter />
  </main>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import docs from '../data/complianceDocs.json'
import LibraryCard from '../components/library/LibraryCard.vue'
import LibraryFooter from '../components/library/LibraryFooter.vue'
import LibraryPagination from '../components/library/LibraryPagination.vue'
import LibraryToolbar from '../components/library/LibraryToolbar.vue'
import ExportButton from '../components/library/ExportButton.vue'

const route = useRoute()
const search = ref(route.query.search || '')
const activeCategory = ref('all')
const sortOrder = ref('desc')
const currentPage = ref(1)
const expandedId = ref(null)
const pageSize = 3
const observedMotionElements = new WeakSet()
let libraryRevealObserver

watch(
  () => route.query.search,
  (newSearch) => {
    search.value = newSearch || ''
  },
)

const categoryDefinitions = [
  {
    key: 'all',
    label: '全部文献',
    match: () => true,
  },
  {
    key: 'policy',
    label: '政策法规',
    match: (doc) => doc.sourceType.includes('政策') || doc.sourceType === '法律法规',
  },
  {
    key: 'news',
    label: '行业动态',
    match: (doc) => doc.sourceType.includes('新闻'),
  },
  {
    key: 'corporate',
    label: '企业公告',
    match: (doc) => doc.sourceType.includes('企业'),
  },
  {
    key: 'mining',
    label: '矿业合规专题',
    match: (doc) =>
      ['环保', '供应链', '外汇', '关税', '数据'].some(
        (keyword) => doc.category.includes(keyword) || doc.keywords.join('').includes(keyword),
      ),
  },
  {
    key: 'cross-border',
    label: '跨境投资布局',
    match: (doc) => ['总部布局', '投资设立', '跨境结算', '海外贸易'].some((stage) => doc.businessStage.includes(stage)),
  },
  {
    key: 'esg',
    label: 'ESG与绿色贸易',
    match: (doc) =>
      ['ESG', '环保', '碳', 'CBAM', '社区'].some(
        (keyword) => doc.category.includes(keyword) || doc.keywords.join('').includes(keyword),
      ),
  },
]

const displayTypeMap = {
  政策文件: '政策文件',
  政策解读: '政策解读',
  法律法规: '法律法规',
  行业新闻: '行业新闻',
  企业新闻: '企业新闻',
  企业报告: '企业报告',
  国际规则: '国际规则',
}

const normalizedDocs = computed(() =>
  docs.map((doc) => ({
    ...doc,
    displayType: displayTypeMap[doc.sourceType] || doc.sourceType,
    tone: resolveTone(doc),
    tags: doc.keywords.slice(0, 3),
    keywordPreview: doc.keywords.slice(0, 4).join(', '),
    dateLabel: doc.publishDate,
    searchableText: [
      doc.title,
      doc.sourceType,
      doc.region,
      doc.country,
      doc.businessStage,
      doc.category,
      doc.riskLevel,
      doc.summary,
      doc.excerpt,
      doc.analysis,
      doc.sourceName,
      ...doc.keywords,
    ]
      .join(' ')
      .toLowerCase(),
  })),
)

const categories = computed(() =>
  categoryDefinitions.map((category) => ({
    ...category,
    count: normalizedDocs.value.filter(category.match).length,
  })),
)

const activeCategoryConfig = computed(
  () => categories.value.find((category) => category.key === activeCategory.value) || categories.value[0],
)

const filteredDocs = computed(() => {
  const query = search.value.trim().toLowerCase()

  return normalizedDocs.value
    .filter((doc) => activeCategoryConfig.value.match(doc))
    .filter((doc) => !query || doc.searchableText.includes(query))
    .sort((left, right) => {
      const leftTime = new Date(left.publishDate).getTime()
      const rightTime = new Date(right.publishDate).getTime()
      return sortOrder.value === 'desc' ? rightTime - leftTime : leftTime - rightTime
    })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredDocs.value.length / pageSize)))

const pagedDocs = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredDocs.value.slice(start, start + pageSize)
})

const listMotionKey = computed(() =>
  [activeCategory.value, sortOrder.value, currentPage.value, search.value.trim()].join('|'),
)

const insight = computed(() => ({
  total: normalizedDocs.value.length,
  sourceTypes: new Set(normalizedDocs.value.map((doc) => doc.sourceType)).size,
  highRisk: normalizedDocs.value.filter((doc) => doc.riskLevel === '高').length,
}))

const metrics = computed(() => {
  const policyCount = normalizedDocs.value.filter(
    (item) => item.sourceType.includes('政策') || item.sourceType === '法律法规',
  ).length
  const newsCount = normalizedDocs.value.filter((item) => item.sourceType.includes('新闻')).length
  const companyCount = normalizedDocs.value.filter((item) => ['企业报告', '企业新闻'].includes(item.sourceType)).length
  
  return {
    policies: policyCount,
    news: newsCount,
    company: companyCount,
  }
})

watch([search, activeCategory, sortOrder], () => {
  currentPage.value = 1
  expandedId.value = null
})

watch(totalPages, (value) => {
  if (currentPage.value > value) {
    currentPage.value = value
  }
})

watch(
  listMotionKey,
  async () => {
    await nextTick()
    setupLibraryMotion()
  },
  { flush: 'post' },
)

onMounted(async () => {
  await nextTick()
  setupLibraryMotion()
})

onBeforeUnmount(() => {
  libraryRevealObserver?.disconnect()
})

function resolveTone(doc) {
  const keywordText = `${doc.category}${doc.keywords.join('')}`

  if (keywordText.includes('数据')) return 'data'
  if (['ESG', '环保', '碳', 'CBAM'].some((keyword) => keywordText.includes(keyword))) return 'esg'
  if (doc.sourceType === '国际规则') return 'global'
  if (doc.sourceType.includes('企业')) return 'corporate'
  if (doc.sourceType.includes('新闻')) return 'news'
  return 'policy'
}

function selectCategory(categoryKey) {
  activeCategory.value = categoryKey
}

function toggleSort() {
  sortOrder.value = sortOrder.value === 'desc' ? 'asc' : 'desc'
}

function resetFilters() {
  activeCategory.value = 'all'
  search.value = ''
}

function setPage(page) {
  currentPage.value = Math.min(Math.max(page, 1), totalPages.value)
  expandedId.value = null
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

function toggleDetail(id) {
  expandedId.value = expandedId.value === id ? null : id
}

function setupLibraryMotion() {
  if (typeof window === 'undefined') return

  const targets = document.querySelectorAll('.library-page .library-motion')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canObserve = 'IntersectionObserver' in window

  if (reduceMotion || !canObserve) {
    targets.forEach((element) => element.classList.add('is-visible'))
    return
  }

  if (!libraryRevealObserver) {
    libraryRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          libraryRevealObserver?.unobserve(entry.target)
        })
      },
      {
        threshold: 0.12,
        rootMargin: '80px 0px 80px 0px',
      },
    )
  }

  targets.forEach((element) => {
    if (!(element instanceof HTMLElement) || observedMotionElements.has(element)) return
    observedMotionElements.add(element)
    libraryRevealObserver.observe(element)
  })
}
</script>

<style scoped>
.library-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: var(--color-text);
}

.library-shell {
  position: relative;
  z-index: 1;
  width: min(1440px, calc(100% - 48px));
  margin: 0 auto;
  padding: clamp(54px, 7vw, 92px) 0 92px;
}

.library-header {
  margin-bottom: 32px;
}

.library-header h1 {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 12px;
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.library-header p {
  font-size: 16px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.7;
}

.library-toolbar-row {
  display: flex;
  gap: 24px;
  align-items: center;
  margin-bottom: 24px;
}

.search-box {
  flex: 1;
  position: relative;
  max-width: 400px;
}

.search-box input {
  width: 100%;
  min-height: 46px;
  border: 1px solid rgba(201, 162, 39, 0.15);
  border-radius: var(--radius-full);
  outline: none;
  background: rgba(201, 162, 39, 0.05);
  color: var(--color-text);
  padding: 0 48px 0 18px;
  transition: all 0.3s var(--ease-premium);
}

.search-box input:focus {
  border-color: rgba(201, 162, 39, 0.5);
  background: rgba(201, 162, 39, 0.08);
  box-shadow: 0 0 20px rgba(201, 162, 39, 0.15);
}

.search-icon {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  width: 20px;
  height: 20px;
  pointer-events: none;
}

.category-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 28px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: thin;
  scrollbar-color: rgba(201, 162, 39, 0.2) transparent;
}

.category-tabs::-webkit-scrollbar {
  height: 4px;
}

.category-tabs::-webkit-scrollbar-track {
  background: transparent;
}

.category-tabs::-webkit-scrollbar-thumb {
  background: rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-full);
}

.category-tab {
  flex-shrink: 0;
  padding: 8px 16px;
  border: 1px solid rgba(201, 162, 39, 0.15);
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.04);
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;
}

.category-count {
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.1);
  font-size: 11px;
}

.category-tab:hover {
  border-color: rgba(201, 162, 39, 0.35);
  background: rgba(201, 162, 39, 0.08);
  color: rgba(255, 255, 255, 0.9);
}

.category-tab.active {
  border-color: rgba(201, 162, 39, 0.5);
  background: rgba(201, 162, 39, 0.15);
  color: #c9a227;
  box-shadow: 0 0 16px rgba(201, 162, 39, 0.1);
}

.library-content {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 32px;
}

.library-sidebar {
  position: sticky;
  top: 120px;
  height: fit-content;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.sidebar-section {
  padding: 20px;
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  background: rgba(0, 0, 0, 0.25);
}

.sidebar-section h3 {
  font-size: 13px;
  font-weight: 900;
  color: var(--color-primary);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin: 0 0 16px;
}

.risk-stats {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.risk-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.risk-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.risk-item.high .risk-dot {
  background: var(--color-danger);
}

.risk-item.medium .risk-dot {
  background: var(--color-warning);
}

.risk-item.low .risk-dot {
  background: var(--color-success);
}

.risk-label {
  flex: 1;
  font-size: 13px;
  color: var(--color-text-muted);
}

.risk-count {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-text-light);
}

.source-stats {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.source-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.source-label {
  font-size: 13px;
  color: var(--color-text-muted);
}

.source-count {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-primary);
}

.library-main {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.document-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 24px;
}

.document-motion-item {
  min-width: 0;
}

.library-motion {
  opacity: 0;
  filter: blur(8px);
  transform: translate3d(0, 24px, 0) scale(0.99);
  transition:
    opacity 0.74s var(--ease-premium),
    filter 0.74s var(--ease-premium),
    transform 0.74s var(--ease-premium);
  transition-delay: var(--library-delay, 0ms);
  will-change: opacity, filter, transform;
}

.library-motion.is-visible {
  opacity: 1;
  filter: blur(0);
  transform: translate3d(0, 0, 0) scale(1);
}

.reveal-tabs {
  --library-delay: 100ms;
  transform: translate3d(0, 14px, 0);
}

.reveal-toolbar {
  --library-delay: 160ms;
  transform: translate3d(0, 18px, 0);
}

.reveal-mobile-search {
  --library-delay: 180ms;
}

.reveal-document {
  transform: translate3d(0, 34px, 0) scale(0.982);
}

.reveal-pagination {
  --library-delay: 120ms;
  transform: translate3d(0, 16px, 0) scale(0.99);
}

.mobile-search {
  display: none;
}

.empty-state {
  padding: 42px;
  border: 1px solid rgba(201, 162, 39, 0.1);
  border-radius: var(--radius-md);
  background: rgba(201, 162, 39, 0.03);
}

.empty-state h2 {
  margin: 0;
  color: var(--color-text);
}

.empty-state p {
  margin: 10px 0 24px;
  color: var(--color-text-muted);
}

.empty-state button {
  min-height: 44px;
  padding: 0 18px;
  border: 0;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: var(--color-bg);
  cursor: pointer;
  font-weight: 900;
  transition: all 0.3s var(--ease-premium);
}

.empty-state button:hover {
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-secondary));
  transform: translateY(-1px);
}

.anchor-target {
  position: relative;
  top: -80px;
  display: block;
  width: 1px;
  height: 1px;
}

@keyframes library-ambient {
  from {
    opacity: 0.16;
    transform: translate3d(-10%, -4%, 0);
  }
  to {
    opacity: 0.34;
    transform: translate3d(8%, 3%, 0);
  }
}

@media (max-width: 1024px) {
  .library-content {
    grid-template-columns: 1fr;
  }
  
  .library-sidebar {
    position: static;
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .sidebar-section {
    flex: 1;
    min-width: 200px;
  }
}

@media (max-width: 768px) {
  .document-list {
    grid-template-columns: 1fr;
  }
  
  .library-toolbar-row {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-box {
    max-width: 100%;
  }
}

@media (max-width: 700px) {
  .library-shell {
    width: min(1440px, calc(100% - 32px));
  }
  
  .library-sidebar {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .library-page::after {
    animation: none;
  }
  
  .library-motion {
    opacity: 1;
    filter: none;
    transform: none;
    transition: none;
  }
  
  .mobile-search input,
  .empty-state button {
    transition: none;
  }
}
</style>
