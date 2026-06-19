<template>
  <aside class="library-sidebar">
    <div class="sidebar-header">
      <h3>合规文献分类</h3>
      <div class="insight-badge">
        <span class="insight-label">文献总数</span>
        <span class="insight-value">{{ insight.total }}</span>
      </div>
    </div>
    
    <nav class="category-nav">
      <button
        v-for="category in categories"
        :key="category.key"
        :class="['category-btn', { active: activeCategory === category.key }]"
        @click="$emit('select-category', category.key)"
      >
        <span class="category-label">{{ category.label }}</span>
        <span class="category-count">{{ category.count }}</span>
      </button>
    </nav>
    
    <div class="sidebar-insights">
      <div class="insight-item">
        <IconGlyph name="database" />
        <div>
          <span class="insight-desc">来源维度</span>
          <span class="insight-num">{{ insight.sourceTypes }} 种</span>
        </div>
      </div>
      <div class="insight-item insight-warning">
        <IconGlyph name="alert-triangle" />
        <div>
          <span class="insight-desc">高风险警示</span>
          <span class="insight-num">{{ insight.highRisk }} 篇</span>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import IconGlyph from './IconGlyph.vue'

defineProps({
  categories: {
    type: Array,
    required: true
  },
  activeCategory: {
    type: String,
    default: 'all'
  },
  insight: {
    type: Object,
    required: true
  }
})

defineEmits(['select-category'])
</script>

<style scoped>
.library-sidebar {
  flex: 0 0 240px;
  padding: 24px;
  border-radius: var(--radius-xl);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-deep);
}

.sidebar-header {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--color-border);
}

.sidebar-header h3 {
  font-size: 16px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 16px;
}

.insight-badge {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.15), rgba(180, 180, 180, 0.08));
}

.insight-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
}

.insight-value {
  font-size: 24px;
  font-weight: 900;
  color: var(--color-primary);
}

.category-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}

.category-btn {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 12px 14px;
  border: none;
  border-radius: var(--radius-md);
  background: transparent;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.category-btn:hover {
  background: rgba(201, 162, 39, 0.08);
}

.category-btn.active {
  background: rgba(201, 162, 39, 0.12);
  border-left: 3px solid var(--color-primary);
}

.category-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text);
  text-align: left;
}

.category-btn.active .category-label {
  color: var(--color-primary);
}

.category-count {
  font-size: 13px;
  font-weight: 900;
  color: var(--color-text-muted);
  min-width: 28px;
  text-align: right;
}

.category-btn.active .category-count {
  color: var(--color-primary);
}

.sidebar-insights {
  padding-top: 20px;
  border-top: 1px solid var(--color-border);
}

.insight-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
}

.insight-item:first-child {
  padding-top: 0;
}

.insight-item .icon-glyph {
  width: 20px;
  height: 20px;
  color: var(--color-primary);
}

.insight-warning .icon-glyph {
  color: var(--color-danger);
}

.insight-item div {
  flex: 1;
}

.insight-desc {
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: var(--color-text-muted);
  margin-bottom: 2px;
}

.insight-num {
  display: block;
  font-size: 18px;
  font-weight: 900;
  color: var(--color-text-light);
}

.insight-warning .insight-num {
  color: var(--color-danger);
}

@media (max-width: 980px) {
  .library-sidebar {
    flex: none;
  }
}
</style>
