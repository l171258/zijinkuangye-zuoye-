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
  padding: 16px 20px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  margin-bottom: 20px;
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
  padding: 6px 12px;
  border-radius: var(--radius-full);
  background: rgba(0, 212, 255, 0.1);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 700;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sort-btn,
.reset-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: none;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-text-muted);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.sort-btn:hover,
.reset-btn:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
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
