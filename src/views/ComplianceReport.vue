<template>
  <main class="compliance-report-page">
    <div class="report-shell">
      <div class="report-header">
        <h1>合规报告中心</h1>
        <p>自动生成合规分析报告，追踪政策变化，提供合规建议与风险评估</p>
      </div>

      <div class="report-actions-bar">
        <button class="generate-btn" @click="openGenerateModal">
          <span class="btn-icon">+</span>
          生成新报告
        </button>
        <div class="report-type-select">
          <button
            v-for="type in reportTypes"
            :key="type.value"
            class="type-btn"
            :class="{ active: selectedType === type.value }"
            @click="selectedType = type.value"
          >
            {{ type.label }}
          </button>
        </div>
      </div>

      <ReportStatsCard
        :total="reports.length"
        :pending="pendingCount"
        :approved="approvedCount"
        :issues="issuesCount"
        :selected-filter="selectedFilter"
        @select="selectedFilter = $event"
      />

      <ReportList
        :reports="filteredReports"
        :sort-by="sortBy"
        @update:sort-by="sortBy = $event"
        @view="viewReport"
        @download="downloadReport"
        @share="shareReport"
      />

      <div class="report-templates-section">
        <h2>报告模板</h2>
        <div class="templates-grid">
          <div
            v-for="type in generateTypes"
            :key="type.value"
            class="template-card"
            @click="useTemplate(type.value)"
          >
            <div class="template-icon">{{ type.icon }}</div>
            <h4>{{ type.label }}</h4>
            <p>{{ type.desc }}</p>
          </div>
        </div>
      </div>

      <div class="report-analytics-section">
        <h2>报告分析统计</h2>
        <div class="analytics-grid">
          <div class="analytics-card">
            <h4>报告类型分布</h4>
            <div class="type-distribution">
              <div class="distribution-bar">
                <div class="bar-segment compliance" :style="{ width: '40%' }"></div>
                <div class="bar-segment policy" :style="{ width: '30%' }"></div>
                <div class="bar-segment risk" :style="{ width: '20%' }"></div>
                <div class="bar-segment quarterly" :style="{ width: '10%' }"></div>
              </div>
              <div class="distribution-legend">
                <span class="legend-item"><span class="legend-dot compliance"></span>合规检查 40%</span>
                <span class="legend-item"><span class="legend-dot policy"></span>政策分析 30%</span>
                <span class="legend-item"><span class="legend-dot risk"></span>风险评估 20%</span>
                <span class="legend-item"><span class="legend-dot quarterly"></span>季度总结 10%</span>
              </div>
            </div>
          </div>

          <div class="analytics-card">
            <h4>月度报告生成趋势</h4>
            <div class="monthly-trend">
              <div class="trend-chart">
                <div v-for="(val, idx) in monthlyTrend" :key="idx" class="trend-column">
                  <div class="column-bar" :style="{ height: `${val * 10}%` }"></div>
                  <span class="column-label">{{ idx + 1 }}月</span>
                </div>
              </div>
            </div>
          </div>

          <div class="analytics-card">
            <h4>问题发现率</h4>
            <div class="issue-rate">
              <div class="rate-circle">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="8" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#fbbf24" stroke-width="8"
                          stroke-dasharray="251" stroke-dashoffset="188" stroke-linecap="round" />
                </svg>
                <span class="rate-value">25%</span>
              </div>
              <p class="rate-desc">平均每份报告发现 2.5 个合规问题</p>
            </div>
          </div>

          <div class="analytics-card">
            <h4>审核通过率</h4>
            <div class="approval-rate">
              <div class="rate-circle success">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="8" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" stroke-width="8"
                          stroke-dasharray="251" stroke-dashoffset="50" stroke-linecap="round" />
                </svg>
                <span class="rate-value">80%</span>
              </div>
              <p class="rate-desc">大部分报告审核一次性通过</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <LibraryFooter />

    <GenerateReportModal
      :show="showGenerateModal"
      :step="generateStep"
      :selected-type="selectedGenerateType"
      :progress="generateProgress"
      :generating-text="generatingText"
      :report-title="generatedReportTitle"
      :types="generateTypes"
      @close="closeGenerateModal"
      @update:selected-type="selectedGenerateType = $event"
      @confirm="confirmGenerate"
    />

    <ViewReportModal
      :show="showViewModal"
      :report="viewingReport"
      @close="showViewModal = false"
    />
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useNotificationStore } from '../stores/notification'
import LibraryFooter from '../components/library/LibraryFooter.vue'
import ReportStatsCard from '../components/compliance/ReportStatsCard.vue'
import ReportList from '../components/compliance/ReportList.vue'
import GenerateReportModal from '../components/compliance/GenerateReportModal.vue'
import ViewReportModal from '../components/compliance/ViewReportModal.vue'

const notificationStore = useNotificationStore()

const selectedType = ref('all')
const sortBy = ref('date')
const selectedFilter = ref('all')

const showGenerateModal = ref(false)
const generateStep = ref('select')
const selectedGenerateType = ref('')
const generateProgress = ref(0)
const generatingText = ref('正在准备数据...')
const generatedReportTitle = ref('')

const showViewModal = ref(false)
const viewingReport = ref(null)

const reportTypes = [
  { label: '全部', value: 'all' },
  { label: '合规检查', value: 'compliance-check' },
  { label: '政策分析', value: 'policy-impact' },
  { label: '风险评估', value: 'risk-assessment' },
  { label: '季度总结', value: 'quarterly-summary' }
]

const generateTypes = [
  { label: '合规检查报告', value: 'compliance-check', icon: '🔍', desc: '全面检查企业合规状态，识别潜在风险' },
  { label: '政策影响分析', value: 'policy-impact', icon: '📊', desc: '分析新政策对企业运营的影响' },
  { label: '风险评估报告', value: 'risk-assessment', icon: '⚠️', desc: '评估合规风险等级，提供应对建议' },
  { label: '季度合规总结', value: 'quarterly-summary', icon: '📈', desc: '汇总季度合规工作进展与成果' },
]

const reports = ref([
  {
    id: 1,
    title: '2026年第二季度合规检查报告',
    summary: '对公司第二季度合规状况进行全面检查，涵盖环保、安全生产、税务等多个领域。',
    type: 'compliance-check',
    status: 'approved',
    date: '2026-06-15',
    author: '合规部',
    pages: 32,
    issues: 3,
    risks: 2,
    recommendations: 8
  },
  {
    id: 2,
    title: '矿产资源法修订影响分析报告',
    summary: '分析矿产资源法修订草案对公司矿业权出让、开采许可等方面的影响。',
    type: 'policy-impact',
    status: 'pending',
    date: '2026-06-14',
    author: '政策研究组',
    pages: 28,
    issues: 0,
    risks: 5,
    recommendations: 12
  },
  {
    id: 3,
    title: 'ESG合规风险评估报告',
    summary: '评估ESG信息披露合规风险，识别潜在披露不足和改进方向。',
    type: 'risk-assessment',
    status: 'approved',
    date: '2026-06-10',
    author: '风险管理部',
    pages: 24,
    issues: 4,
    risks: 3,
    recommendations: 6
  },
  {
    id: 4,
    title: '2026年第一季度合规总结报告',
    summary: '汇总第一季度合规工作进展，包括政策跟踪、风险预警处理、合规培训等。',
    type: 'quarterly-summary',
    status: 'approved',
    date: '2026-04-05',
    author: '合规部',
    pages: 45,
    issues: 2,
    risks: 1,
    recommendations: 5
  },
  {
    id: 5,
    title: '自贸港税收政策合规检查报告',
    summary: '检查公司是否符合海南自贸港税收优惠政策条件，评估合规风险。',
    type: 'compliance-check',
    status: 'pending',
    date: '2026-06-08',
    author: '税务合规组',
    pages: 18,
    issues: 1,
    risks: 2,
    recommendations: 4
  },
  {
    id: 6,
    title: '跨境数据合规风险评估',
    summary: '评估跨境数据流动合规风险，分析数据出境安全评估要求。',
    type: 'risk-assessment',
    status: 'approved',
    date: '2026-06-01',
    author: '数据合规部',
    pages: 22,
    issues: 2,
    risks: 4,
    recommendations: 7
  }
])

const monthlyTrend = [3, 4, 5, 6, 4, 5]

const filteredReports = computed(() => {
  let result = reports.value
  if (selectedType.value !== 'all') {
    result = result.filter(r => r.type === selectedType.value)
  }
  if (selectedFilter.value === 'pending') {
    result = result.filter(r => r.status === 'pending')
  } else if (selectedFilter.value === 'approved') {
    result = result.filter(r => r.status === 'approved')
  } else if (selectedFilter.value === 'issues') {
    result = result.filter(r => r.issues > 0)
  }
  if (sortBy.value === 'status') {
    const order = { pending: 0, approved: 1, rejected: 2 }
    result = [...result].sort((a, b) => order[a.status] - order[b.status])
  } else if (sortBy.value === 'type') {
    result = [...result].sort((a, b) => a.type.localeCompare(b.type))
  } else {
    result = [...result].sort((a, b) => new Date(b.date) - new Date(a.date))
  }
  return result
})

const pendingCount = computed(() => reports.value.filter(r => r.status === 'pending').length)
const approvedCount = computed(() => reports.value.filter(r => r.status === 'approved').length)
const issuesCount = computed(() => reports.value.reduce((sum, r) => sum + r.issues, 0))

const openGenerateModal = () => {
  showGenerateModal.value = true
  generateStep.value = 'select'
  selectedGenerateType.value = ''
  generateProgress.value = 0
}

const closeGenerateModal = () => {
  showGenerateModal.value = false
  setTimeout(() => {
    generateStep.value = 'select'
    selectedGenerateType.value = ''
    generateProgress.value = 0
  }, 300)
}

const confirmGenerate = () => {
  if (!selectedGenerateType.value) return
  generateStep.value = 'generating'
  generateProgress.value = 0
  generatingText.value = '正在准备数据...'

  const typeLabel = generateTypes.find(t => t.value === selectedGenerateType.value)?.label || '合规报告'
  const today = new Date().toISOString().split('T')[0]
  generatedReportTitle.value = `${today} ${typeLabel}`

  const texts = ['正在分析合规数据...', '正在生成报告内容...', '正在整理建议方案...', '正在完成最终校验...']
  let step = 0
  const interval = setInterval(() => {
    generateProgress.value += Math.floor(Math.random() * 15) + 5
    if (generateProgress.value >= 100) {
      generateProgress.value = 100
      clearInterval(interval)
      setTimeout(() => {
        generateStep.value = 'done'
        const newReport = {
          id: Date.now(),
          title: generatedReportTitle.value,
          summary: `自动生成的${typeLabel}，涵盖最新合规数据与分析结果。`,
          type: selectedGenerateType.value,
          status: 'pending',
          date: today,
          author: '系统自动',
          pages: Math.floor(Math.random() * 20) + 15,
          issues: Math.floor(Math.random() * 5),
          risks: Math.floor(Math.random() * 4),
          recommendations: Math.floor(Math.random() * 8) + 2
        }
        reports.value.unshift(newReport)
      }, 500)
    } else if (generateProgress.value > (step + 1) * 25 && step < texts.length - 1) {
      step++
      generatingText.value = texts[step]
    }
  }, 400)
}

const viewReport = (report) => {
  viewingReport.value = report
  showViewModal.value = true
}

const downloadReport = (report) => {
  notificationStore.success(`《${report.title}》PDF 下载已开始`)
}

const shareReport = (report) => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(`[合规报告] ${report.title} - ${window.location.origin}/reports/${report.id}`)
      .then(() => notificationStore.success('报告链接已复制到剪贴板'))
      .catch(() => notificationStore.error('分享链接生成失败'))
  } else {
    notificationStore.success(`已生成分享链接：${report.title}`)
  }
}

const useTemplate = (template) => {
  showGenerateModal.value = true
  generateStep.value = 'select'
  selectedGenerateType.value = template
}
</script>

<style scoped>
.compliance-report-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: var(--color-text);
}

.report-shell {
  position: relative;
  z-index: 1;
  width: min(1440px, calc(100% - 48px));
  margin: 0 auto;
  padding: clamp(60px, 8vw, 100px) 0 92px;
}

.report-header {
  margin-bottom: 32px;
}

.report-header h1 {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 12px;
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.report-header p {
  font-size: 16px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.7;
}

.report-actions-bar {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
}

.generate-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border: none;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-primary), rgba(201, 162, 39, 0.7));
  color: var(--color-bg);
  font-size: 16px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.generate-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(201, 162, 39, 0.3);
}

.btn-icon {
  font-size: 18px;
}

.report-type-select {
  display: flex;
  gap: 12px;
  padding: 8px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
}

.type-btn {
  padding: 10px 20px;
  border: none;
  border-radius: var(--radius-lg);
  background: transparent;
  color: var(--color-text-muted);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.type-btn:hover {
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
}

.type-btn.active {
  background: rgba(201, 162, 39, 0.2);
  color: var(--color-primary);
}

.report-templates-section {
  margin-bottom: 48px;
}

.report-templates-section h2 {
  font-size: 20px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 24px;
}

.templates-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.template-card {
  padding: 20px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.template-card:hover {
  border-color: var(--color-primary);
  background: rgba(201, 162, 39, 0.08);
  transform: translateY(-2px);
}

.template-icon {
  font-size: 28px;
  margin-bottom: 12px;
}

.template-card h4 {
  font-size: 16px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 8px;
}

.template-card p {
  font-size: 13px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.6;
}

.report-analytics-section {
  margin-bottom: 48px;
}

.report-analytics-section h2 {
  font-size: 20px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 24px;
}

.analytics-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.analytics-card {
  padding: 20px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
}

.analytics-card h4 {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 16px;
}

.type-distribution {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.distribution-bar {
  display: flex;
  height: 8px;
  border-radius: var(--radius-full);
  overflow: hidden;
}

.bar-segment {
  flex-shrink: 0;
}

.bar-segment.compliance { background: var(--color-primary); }
.bar-segment.policy { background: #60a5fa; }
.bar-segment.risk { background: #ef4444; }
.bar-segment.quarterly { background: #10b981; }

.distribution-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.legend-item {
  font-size: 11px;
  color: var(--color-text-muted);
  display: flex;
  align-items: center;
  gap: 6px;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.legend-dot.compliance { background: var(--color-primary); }
.legend-dot.policy { background: #60a5fa; }
.legend-dot.risk { background: #ef4444; }
.legend-dot.quarterly { background: #10b981; }

.monthly-trend {
  padding-top: 16px;
}

.trend-chart {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 80px;
  gap: 8px;
}

.trend-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.column-bar {
  width: 100%;
  max-width: 24px;
  background: linear-gradient(180deg, var(--color-primary), rgba(201, 162, 39, 0.3));
  border-radius: var(--radius-full) var(--radius-full) 0 0;
  min-height: 4px;
}

.column-label {
  font-size: 10px;
  color: var(--color-text-muted);
}

.issue-rate,
.approval-rate {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.rate-circle {
  position: relative;
  width: 80px;
  height: 80px;
}

.rate-circle svg {
  transform: rotate(-90deg);
}

.rate-value {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 18px;
  font-weight: 900;
  color: #fbbf24;
}

.rate-circle.success .rate-value {
  color: #10b981;
}

.rate-desc {
  font-size: 12px;
  color: var(--color-text-muted);
  margin: 0;
  text-align: center;
}

@media (max-width: 1024px) {
  .templates-grid,
  .analytics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 700px) {
  .report-actions-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .templates-grid,
  .analytics-grid {
    grid-template-columns: 1fr;
  }
}
</style>
