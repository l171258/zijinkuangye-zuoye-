<template>
  <div class="export-wrapper">
    <!-- 导出触发按钮 -->
    <button class="export-trigger-btn" @click="togglePanel" aria-label="导出数据">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
      <span class="export-label">导出</span>
    </button>

    <!-- 导出面板 -->
    <Transition name="export-panel">
      <div v-if="showPanel" class="export-panel">
        <div class="panel-header">
          <h3>数据导出</h3>
          <button class="panel-close" @click="togglePanel" aria-label="关闭">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div class="panel-content">
          <!-- 导出类型选择 -->
          <div class="export-section">
            <div class="section-title">导出类型</div>
            <div class="export-options">
              <button 
                class="export-option"
                :class="{ active: exportType === 'documents' }"
                @click="exportType = 'documents'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
                <span>合规文档</span>
              </button>
              <button 
                class="export-option"
                :class="{ active: exportType === 'analysis' }"
                @click="exportType = 'analysis'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="20" x2="18" y2="10"/>
                  <line x1="12" y1="20" x2="12" y2="4"/>
                  <line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
                <span>分析报告</span>
              </button>
              <button 
                class="export-option"
                :class="{ active: exportType === 'keywords' }"
                @click="exportType = 'keywords'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <span>关键词数据</span>
              </button>
            </div>
          </div>

          <!-- 数据筛选 -->
          <div class="export-section">
            <div class="section-title">数据范围</div>
            <div class="filter-options">
              <div class="filter-row">
                <label class="filter-label">风险等级</label>
                <div class="filter-selects">
                  <button 
                    class="filter-chip"
                    :class="{ active: riskFilter.includes('高') }"
                    @click="toggleRiskFilter('高')"
                  >高风险</button>
                  <button 
                    class="filter-chip"
                    :class="{ active: riskFilter.includes('中') }"
                    @click="toggleRiskFilter('中')"
                  >中风险</button>
                  <button 
                    class="filter-chip"
                    :class="{ active: riskFilter.includes('低') }"
                    @click="toggleRiskFilter('低')"
                  >低风险</button>
                </div>
              </div>
              <div class="filter-row">
                <label class="filter-label">时间范围</label>
                <select class="time-select" v-model="timeRange">
                  <option value="all">全部</option>
                  <option value="month">近一个月</option>
                  <option value="quarter">近三个月</option>
                  <option value="year">近一年</option>
                </select>
              </div>
            </div>
          </div>

          <!-- 导出格式 -->
          <div class="export-section">
            <div class="section-title">导出格式</div>
            <div class="format-options">
              <button 
                class="format-option"
                :class="{ active: exportFormat === 'excel' }"
                @click="exportFormat = 'excel'"
              >
                <span class="format-icon excel">XLS</span>
                <span>Excel表格</span>
              </button>
              <button 
                class="format-option"
                :class="{ active: exportFormat === 'csv' }"
                @click="exportFormat = 'csv'"
              >
                <span class="format-icon csv">CSV</span>
                <span>CSV文件</span>
              </button>
              <button 
                class="format-option"
                :class="{ active: exportFormat === 'pdf' }"
                @click="exportFormat = 'pdf'"
              >
                <span class="format-icon pdf">PDF</span>
                <span>PDF报告</span>
              </button>
            </div>
          </div>

          <!-- 数据预览 -->
          <div class="export-section preview-section">
            <div class="section-title">
              数据预览
              <span class="preview-count">{{ previewCount }} 条记录</span>
            </div>
            <div class="preview-table">
              <div class="preview-header">
                <span>标题</span>
                <span>风险等级</span>
                <span>来源</span>
              </div>
              <div class="preview-body">
                <div v-for="item in previewData" :key="item.id" class="preview-row">
                  <span class="preview-title">{{ item.title.slice(0, 30) }}...</span>
                  <span class="preview-risk" :class="item.riskLevel">{{ item.riskLevel }}</span>
                  <span class="preview-source">{{ item.sourceType }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 导出按钮 -->
        <div class="panel-footer">
          <button class="export-btn" @click="handleExport" :disabled="isExporting">
            <svg v-if="!isExporting" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            <span v-if="!isExporting">开始导出</span>
            <span v-if="isExporting">导出中...</span>
          </button>
        </div>

        <!-- 导出成功提示 -->
        <Transition name="success-toast">
          <div v-if="showSuccess" class="success-toast">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <span>导出成功！文件已下载</span>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import docs from '../../data/complianceDocs.json'

const showPanel = ref(false)
const exportType = ref('documents')
const exportFormat = ref('excel')
const timeRange = ref('all')
const riskFilter = ref(['高', '中', '低'])
const isExporting = ref(false)
const showSuccess = ref(false)

const togglePanel = () => {
  showPanel.value = !showPanel.value
}

const toggleRiskFilter = (level) => {
  if (riskFilter.value.includes(level)) {
    riskFilter.value = riskFilter.value.filter(l => l !== level)
  } else {
    riskFilter.value.push(level)
  }
}

// 预览数据
const filteredDocs = computed(() => {
  return docs.filter(doc => riskFilter.value.includes(doc.riskLevel))
})

const previewData = computed(() => filteredDocs.value.slice(0, 5))
const previewCount = computed(() => filteredDocs.value.length)

// 导出处理
const handleExport = () => {
  isExporting.value = true
  
  setTimeout(() => {
    // 生成导出数据
    const dataToExport = filteredDocs.value.map(doc => ({
      标题: doc.title,
      风险等级: doc.riskLevel,
      来源类型: doc.sourceType,
      业务阶段: doc.businessStage,
      主题分类: doc.category,
      关键词: doc.keywords?.join(', ') || '',
      发布日期: doc.publishDate,
      摘要: doc.summary
    }))
    
    // 根据格式导出
    if (exportFormat.value === 'csv') {
      exportCSV(dataToExport)
    } else if (exportFormat.value === 'excel') {
      exportExcel(dataToExport)
    } else {
      exportPDF(dataToExport)
    }
    
    isExporting.value = false
    showSuccess.value = true
    
    setTimeout(() => {
      showSuccess.value = false
    }, 3000)
  }, 1500)
}

// CSV导出
const exportCSV = (data) => {
  const headers = Object.keys(data[0] || {})
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(h => `"${row[h] || ''}"`).join(','))
  ].join('\n')
  
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8' })
  downloadBlob(blob, '合规文档数据.csv')
}

// Excel导出（简化版CSV）
const exportExcel = (data) => {
  exportCSV(data) // 实际项目中应使用xlsx库
}

// PDF导出（简化版）
const exportPDF = (data) => {
  const content = data.map(row => 
    `标题: ${row['标题']}\n风险等级: ${row['风险等级']}\n来源: ${row['来源类型']}\n摘要: ${row['摘要']}\n\n`
  ).join('\n')
  
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  downloadBlob(blob, '合规分析报告.txt')
}

// 下载文件
const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.export-wrapper {
  position: relative;
}

.export-trigger-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: 1px solid rgba(201, 162, 39, 0.3);
  border-radius: var(--radius-lg);
  background: transparent;
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}

.export-trigger-btn:hover {
  background: rgba(201, 162, 39, 0.1);
  border-color: rgba(201, 162, 39, 0.5);
}

.export-trigger-btn svg {
  width: 16px;
  height: 16px;
}

.export-label {
  display: none;
}

.export-panel {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 360px;
  border-radius: var(--radius-xl);
  background: rgba(26, 26, 26, 0.98);
  border: 1px solid rgba(201, 162, 39, 0.2);
  backdrop-filter: blur(20px);
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.5);
  z-index: 100;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid rgba(201, 162, 39, 0.1);
}

.panel-header h3 {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-primary);
  margin: 0;
}

.panel-close {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all 0.2s;
}

.panel-close:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-text-light);
}

.panel-close svg {
  width: 16px;
  height: 16px;
}

.panel-content {
  padding: 16px;
}

.export-section {
  margin-bottom: 16px;
}

.section-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.preview-count {
  font-size: 11px;
  color: var(--color-primary);
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.1);
}

.export-options {
  display: flex;
  gap: 8px;
}

.export-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: transparent;
  color: var(--color-text-muted);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.export-option:hover {
  background: rgba(201, 162, 39, 0.05);
}

.export-option.active {
  border-color: rgba(201, 162, 39, 0.5);
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
}

.export-option svg {
  width: 20px;
  height: 20px;
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.filter-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.filter-label {
  font-size: 12px;
  color: var(--color-text-muted);
  width: 60px;
}

.filter-selects {
  display: flex;
  gap: 6px;
}

.filter-chip {
  padding: 6px 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-text-muted);
  font-size: 11px;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-chip.active {
  border-color: rgba(201, 162, 39, 0.5);
  background: rgba(201, 162, 39, 0.15);
  color: var(--color-primary);
}

.time-select {
  padding: 6px 12px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
  font-size: 12px;
  outline: none;
}

.format-options {
  display: flex;
  gap: 8px;
}

.format-option {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: transparent;
  color: var(--color-text-muted);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.format-option.active {
  border-color: rgba(201, 162, 39, 0.5);
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
}

.format-icon {
  padding: 4px 8px;
  border-radius: var(--radius-md);
  font-size: 10px;
  font-weight: 900;
}

.format-icon.excel {
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
}

.format-icon.csv {
  background: rgba(59, 130, 246, 0.2);
  color: #3b82f6;
}

.format-icon.pdf {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.preview-section {
  border-top: 1px solid rgba(201, 162, 39, 0.1);
  padding-top: 16px;
}

.preview-table {
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.03);
  overflow: hidden;
}

.preview-header {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  padding: 10px 12px;
  background: rgba(201, 162, 39, 0.08);
  font-size: 11px;
  font-weight: 700;
  color: var(--color-text-muted);
}

.preview-body {
  display: flex;
  flex-direction: column;
}

.preview-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  padding: 8px 12px;
  font-size: 11px;
  color: var(--color-text);
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}

.preview-row:last-child {
  border-bottom: none;
}

.preview-title {
  overflow: hidden;
  text-overflow: ellipsis;
}

.preview-risk {
  font-weight: 700;
}

.preview-risk.高 {
  color: #ef4444;
}

.preview-risk.中 {
  color: #fbbf24;
}

.preview-risk.低 {
  color: #10b981;
}

.preview-source {
  color: var(--color-text-muted);
}

.panel-footer {
  padding: 16px;
  border-top: 1px solid rgba(201, 162, 39, 0.1);
}

.export-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: none;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.9), rgba(184, 134, 11, 0.9));
  color: var(--color-bg);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}

.export-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(201, 162, 39, 0.4);
}

.export-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.export-btn svg {
  width: 18px;
  height: 18px;
}

.success-toast {
  position: absolute;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: var(--radius-lg);
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: #10b981;
  font-size: 13px;
  font-weight: 600;
}

.success-toast svg {
  width: 18px;
  height: 18px;
}

.export-panel-enter-active,
.export-panel-leave-active {
  transition: all 0.3s var(--ease-premium);
}

.export-panel-enter-from,
.export-panel-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}

.success-toast-enter-active,
.success-toast-leave-active {
  transition: all 0.3s var(--ease-premium);
}

.success-toast-enter-from,
.success-toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px);
}

@media (max-width: 480px) {
  .export-panel {
    width: calc(100vw - 32px);
    max-width: 360px;
  }
}
</style>