<template>
  <div class="library-toolbar">
    <div class="toolbar-left">
      <span class="result-count">
        <strong>{{ filteredTotal }}</strong>
        <span> / {{ total }} 篇</span>
      </span>
      <span class="active-filter">
        {{ activeLabel }}
      </span>
    </div>
    
    <div class="toolbar-right">
      <button class="sort-btn" @click="$emit('toggle-sort')">
        <IconGlyph :name="sortOrder === 'desc' ? 'arrow-down' : 'arrow-up'" />
        <span>{{ sortOrder === 'desc' ? '最新优先' : '最早优先' }}</span>
      </button>
      <button class="reset-btn" @click="$emit('reset')">
        <IconGlyph name="refresh-cw" />
        <span>重置筛选</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import IconGlyph from './IconGlyph.vue'

defineProps({
  total: {
    type: Number,
    required: true
  },
  filteredTotal: {
    type: Number,
    required: true
  },
  activeLabel: {
    type: String,
    required: true
  },
  sortOrder: {
    type: String,
    required: true
  }
})

defineEmits(['reset', 'toggle-sort'])
</script>

<style scoped>
.library-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, rgba(26, 26, 26, 0.9), rgba(36, 36, 36, 0.8));
  border: 1px solid rgba(201, 162, 39, 0.15);
  margin-bottom: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.toolbar-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.result-count {
  font-size: 14px;
  color: var(--color-text-muted);
}

.result-count strong {
  font-size: 18px;
  font-weight: 900;
  color: var(--color-primary);
}

.active-filter {
  padding: 6px 16px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.2), rgba(184, 134, 11, 0.1));
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 700;
  border: 1px solid rgba(201, 162, 39, 0.3);
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sort-btn,
.reset-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  border: none;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.03);
  color: var(--color-text-muted);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.sort-btn:hover,
.reset-btn:hover {
  background: rgba(201, 162, 39, 0.15);
  color: var(--color-primary);
  transform: translateY(-1px);
}

.sort-btn .icon-glyph,
.reset-btn .icon-glyph {
  font-size: 14px;
}

@media (max-width: 640px) {
  .library-toolbar {
    flex-direction: column;
    gap: 12px;
  }
  
  .toolbar-left {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
