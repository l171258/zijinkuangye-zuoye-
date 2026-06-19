<template>
  <div class="report-list-section">
    <div class="section-header">
      <h2>报告列表</h2>
      <div class="sort-options">
          <select :value="sortBy" @change="$emit('update:sortBy', $event.target.value)" class="sort-select">
            <option value="date">按时间排序</option>
            <option value="status">按状态排序</option>
            <option value="type">按类型排序</option>
          </select>
        </div>
    </div>

    <div class="report-list">
      <div
        v-for="report in reports"
        :key="report.id"
        class="report-card"
        :class="report.status"
      >
        <div class="report-card-header">
          <span class="report-type-badge" :class="report.type">{{ getTypeLabel(report.type) }}</span>
          <span class="report-status-badge" :class="report.status">{{ getStatusLabel(report.status) }}</span>
        </div>

        <h3 class="report-title">{{ report.title }}</h3>
        <p class="report-summary">{{ report.summary }}</p>

        <div class="report-meta">
          <span class="meta-item">
            <span class="meta-icon">📅</span>
            {{ report.date }}
          </span>
          <span class="meta-item">
            <span class="meta-icon">👤</span>
            {{ report.author }}
          </span>
          <span class="meta-item">
            <span class="meta-icon">📄</span>
            {{ report.pages }} 页
          </span>
        </div>

        <div class="report-findings">
          <div class="finding-item" v-if="report.issues > 0">
            <span class="finding-dot issue"></span>
            <span>{{ report.issues }} 个合规问题</span>
          </div>
          <div class="finding-item" v-if="report.risks > 0">
            <span class="finding-dot risk"></span>
            <span>{{ report.risks }} 个风险项</span>
          </div>
          <div class="finding-item" v-if="report.recommendations > 0">
            <span class="finding-dot recommendation"></span>
            <span>{{ report.recommendations }} 条建议</span>
          </div>
        </div>

        <div class="report-actions">
          <button class="action-btn view" @click="$emit('view', report)">查看详情</button>
          <button class="action-btn download" @click="$emit('download', report)">下载PDF</button>
          <button class="action-btn share" @click="$emit('share', report)">分享</button>
        </div>
      </div>
    </div>

    <div v-if="reports.length === 0" class="empty-state">
      <div class="empty-icon">📄</div>
      <p>暂无报告数据</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  reports: { type: Array, default: () => [] },
  sortBy: { type: String, default: 'date' }
})

defineEmits(['update:sortBy', 'view', 'download', 'share'])

const getTypeLabel = (type) => {
  const labels = {
    'compliance-check': '合规检查',
    'policy-impact': '政策分析',
    'risk-assessment': '风险评估',
    'quarterly-summary': '季度总结'
  }
  return labels[type] || type
}

const getStatusLabel = (status) => {
  const labels = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已驳回'
  }
  return labels[status] || status
}
</script>

<style scoped>
.report-list-section {
  margin-bottom: 48px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.section-header h2 {
  font-size: 20px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0;
}

.sort-select {
  padding: 10px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: rgba(0, 0, 0, 0.25);
  color: var(--color-text);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.report-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.report-card {
  padding: 24px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
  transition: all 0.3s var(--ease-premium);
}

.report-card:hover {
  transform: translateY(-4px);
  background: rgba(0, 0, 0, 0.3);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
}

.report-card.pending {
  border-color: rgba(251, 191, 36, 0.3);
}

.report-card.approved {
  border-color: rgba(16, 185, 129, 0.3);
}

.report-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.report-type-badge {
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 900;
}

.report-type-badge.compliance-check {
  background: rgba(201, 162, 39, 0.15);
  color: var(--color-primary);
}

.report-type-badge.policy-impact {
  background: rgba(96, 165, 250, 0.15);
  color: #60a5fa;
}

.report-type-badge.risk-assessment {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}

.report-type-badge.quarterly-summary {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.report-status-badge {
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 900;
}

.report-status-badge.pending {
  background: rgba(251, 191, 36, 0.15);
  color: #fbbf24;
}

.report-status-badge.approved {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.report-title {
  font-size: 18px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 8px;
}

.report-summary {
  font-size: 14px;
  color: var(--color-text-muted);
  margin: 0 0 16px;
  line-height: 1.6;
}

.report-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.meta-icon {
  font-size: 14px;
}

.report-findings {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.finding-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--color-text);
}

.finding-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.finding-dot.issue { background: #ef4444; }
.finding-dot.risk { background: #fbbf24; }
.finding-dot.recommendation { background: #10b981; }

.report-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  padding: 10px 20px;
  border: none;
  border-radius: var(--radius-lg);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.action-btn.view {
  background: linear-gradient(135deg, var(--color-primary), rgba(201, 162, 39, 0.7));
  color: var(--color-bg);
}

.action-btn.view:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(201, 162, 39, 0.25);
}

.action-btn.download {
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
  border: 1px solid rgba(201, 162, 39, 0.2);
}

.action-btn.download:hover {
  background: rgba(201, 162, 39, 0.1);
  border-color: var(--color-primary);
}

.action-btn.share {
  background: rgba(96, 165, 250, 0.1);
  color: #60a5fa;
  border: 1px solid rgba(96, 165, 250, 0.2);
}

.action-btn.share:hover {
  background: rgba(96, 165, 250, 0.2);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 12px;
}

.empty-icon {
  font-size: 48px;
  opacity: 0.5;
}

.empty-state p {
  color: var(--color-text-muted);
  font-size: 14px;
}

@media (max-width: 1024px) {
  .report-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .report-actions {
    flex-direction: column;
  }
}
</style>
