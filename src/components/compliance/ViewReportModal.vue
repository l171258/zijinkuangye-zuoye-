<template>
  <div v-if="show" class="modal-mask" @click="$emit('close')">
    <div class="modal-content view-modal" @click.stop>
      <div class="modal-header">
        <h3>{{ report?.title }}</h3>
        <button class="modal-close" @click="$emit('close')">×</button>
      </div>
      <div class="modal-body">
        <div class="report-detail-meta">
          <span class="detail-badge" :class="report?.type">{{ getTypeLabel(report?.type) }}</span>
          <span class="detail-badge" :class="report?.status">{{ getStatusLabel(report?.status) }}</span>
        </div>
        <p class="report-detail-summary">{{ report?.summary }}</p>
        <div class="report-detail-stats">
          <div class="detail-stat">
            <strong>{{ report?.pages }}</strong>
            <span>页</span>
          </div>
          <div class="detail-stat">
            <strong>{{ report?.issues }}</strong>
            <span>问题</span>
          </div>
          <div class="detail-stat">
            <strong>{{ report?.risks }}</strong>
            <span>风险</span>
          </div>
          <div class="detail-stat">
            <strong>{{ report?.recommendations }}</strong>
            <span>建议</span>
          </div>
        </div>
        <div class="report-detail-meta-row">
          <div class="meta-row-item">
            <span class="meta-row-label">📅 日期</span>
            <span class="meta-row-value">{{ report?.date }}</span>
          </div>
          <div class="meta-row-item">
            <span class="meta-row-label">👤 作者</span>
            <span class="meta-row-value">{{ report?.author }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  show: { type: Boolean, default: false },
  report: { type: Object, default: null }
})

defineEmits(['close'])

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
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: mask-fade-in 0.2s ease;
}

@keyframes mask-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  width: min(520px, calc(100% - 40px));
  max-height: calc(100vh - 80px);
  overflow-y: auto;
  border-radius: var(--radius-xl);
  background: linear-gradient(145deg, rgba(30, 30, 30, 0.98), rgba(20, 20, 20, 0.98));
  border: 1px solid rgba(201, 162, 39, 0.2);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6);
  animation: modal-scale-in 0.25s ease;
}

@keyframes modal-scale-in {
  from { opacity: 0; transform: scale(0.92); }
  to { opacity: 1; transform: scale(1); }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.modal-header h3 {
  font-size: 16px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: 22px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
  transition: all 0.2s;
}

.modal-close:hover {
  color: var(--color-primary);
  transform: rotate(90deg);
}

.modal-body {
  padding: 24px;
}

.report-detail-meta {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.detail-badge {
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 900;
}

.detail-badge.compliance-check { background: rgba(201, 162, 39, 0.15); color: var(--color-primary); }
.detail-badge.policy-impact { background: rgba(96, 165, 250, 0.15); color: #60a5fa; }
.detail-badge.risk-assessment { background: rgba(239, 68, 68, 0.15); color: #ef4444; }
.detail-badge.quarterly-summary { background: rgba(16, 185, 129, 0.15); color: #10b981; }
.detail-badge.pending { background: rgba(251, 191, 36, 0.15); color: #fbbf24; }
.detail-badge.approved { background: rgba(16, 185, 129, 0.15); color: #10b981; }

.report-detail-summary {
  font-size: 14px;
  color: var(--color-text-muted);
  line-height: 1.7;
  margin: 0 0 20px;
}

.report-detail-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  padding: 16px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: var(--radius-lg);
  margin-bottom: 16px;
}

.detail-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.detail-stat strong {
  font-size: 22px;
  font-weight: 900;
  color: var(--color-text-light);
}

.detail-stat span {
  font-size: 11px;
  color: var(--color-text-muted);
}

.report-detail-meta-row {
  display: flex;
  gap: 24px;
}

.meta-row-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.meta-row-label {
  font-size: 12px;
  color: var(--color-text-muted);
}

.meta-row-value {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-light);
}
</style>
