<template>
  <div class="report-stats-grid">
    <div
      class="stat-card"
      :class="{ active: selectedFilter === 'all' }"
      @click="$emit('select', 'all')"
    >
      <div class="stat-icon reports">📋</div>
      <div class="stat-info">
        <span class="stat-value">{{ total }}</span>
        <span class="stat-label">已生成报告</span>
      </div>
    </div>
    <div
      class="stat-card"
      :class="{ active: selectedFilter === 'pending' }"
      @click="$emit('select', 'pending')"
    >
      <div class="stat-icon pending">⏳</div>
      <div class="stat-info">
        <span class="stat-value">{{ pending }}</span>
        <span class="stat-label">待审核</span>
      </div>
    </div>
    <div
      class="stat-card"
      :class="{ active: selectedFilter === 'approved' }"
      @click="$emit('select', 'approved')"
    >
      <div class="stat-icon approved">✓</div>
      <div class="stat-info">
        <span class="stat-value">{{ approved }}</span>
        <span class="stat-label">已通过</span>
      </div>
    </div>
    <div
      class="stat-card"
      :class="{ active: selectedFilter === 'issues' }"
      @click="$emit('select', 'issues')"
    >
      <div class="stat-icon issues">!</div>
      <div class="stat-info">
        <span class="stat-value">{{ issues }}</span>
        <span class="stat-label">发现问题</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  total: { type: Number, default: 0 },
  pending: { type: Number, default: 0 },
  approved: { type: Number, default: 0 },
  issues: { type: Number, default: 0 },
  selectedFilter: { type: String, default: 'all' }
})

defineEmits(['select'])
</script>

<style scoped>
.report-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 48px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.stat-card:hover {
  border-color: var(--color-primary);
  background: rgba(0, 0, 0, 0.35);
  transform: translateY(-2px);
}

.stat-card.active {
  border-color: var(--color-primary);
  background: rgba(201, 162, 39, 0.08);
  box-shadow: 0 0 20px rgba(201, 162, 39, 0.15);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-icon.reports { background: rgba(201, 162, 39, 0.15); }
.stat-icon.pending { background: rgba(251, 191, 36, 0.15); }
.stat-icon.approved { background: rgba(16, 185, 129, 0.15); }
.stat-icon.issues { background: rgba(239, 68, 68, 0.15); }

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value {
  font-size: 28px;
  font-weight: 900;
  color: var(--color-text-light);
}

.stat-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
}

@media (max-width: 1024px) {
  .report-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 700px) {
  .report-stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
