<template>
  <section class="keyword-related-list">
    <div class="list-header">
      <h3>关联文献列表</h3>
      <span class="doc-count">{{ docs.length }} 篇相关文献</span>
    </div>
    
    <div v-if="docs.length" class="doc-list">
      <article 
        v-for="doc in docs" 
        :key="doc.id" 
        class="related-doc-card"
      >
        <div class="doc-header">
          <span class="doc-type">{{ doc.sourceType }}</span>
          <span class="doc-risk" :class="`risk-${doc.riskLevel}`">{{ doc.riskLevel }}风险</span>
        </div>
        <h4>{{ doc.title }}</h4>
        <p class="doc-summary">{{ doc.summary }}</p>
        <div class="doc-footer">
          <span class="doc-date">{{ doc.publishDate }}</span>
          <a :href="doc.sourceUrl" target="_blank" rel="noreferrer" class="doc-link">
            查看原文 <IconGlyph name="external" />
          </a>
        </div>
      </article>
    </div>
    
    <div v-else class="empty-state">
      <IconGlyph name="search" />
      <p>暂无关联文献</p>
      <span>请选择一个关键词查看关联文献</span>
    </div>
  </section>
</template>

<script setup>
import IconGlyph from '../library/IconGlyph.vue'

defineProps({
  keyword: {
    type: String,
    default: ''
  },
  docs: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.keyword-related-list {
  margin-bottom: 32px;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.list-header h3 {
  font-size: 18px;
  font-weight: 900;
  color: var(--color-text);
  margin: 0;
}

.doc-count {
  font-size: 13px;
  color: var(--color-text-muted);
}

.doc-list {
  display: grid;
  gap: 16px;
}

.related-doc-card {
  padding: 20px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  transition: all 0.3s var(--ease-premium);
}

.related-doc-card:hover {
  border-color: var(--color-border-hover);
  transform: translateY(-2px);
}

.doc-header {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.doc-type {
  padding: 4px 10px;
  border-radius: var(--radius-full);
  background: rgba(0, 212, 255, 0.1);
  color: var(--color-primary);
  font-size: 11px;
  font-weight: 700;
}

.doc-risk {
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 11px;
  font-weight: 700;
}

.doc-risk.risk-高 {
  background: rgba(255, 107, 107, 0.1);
  color: var(--color-danger);
}

.doc-risk.risk-中 {
  background: rgba(255, 217, 61, 0.1);
  color: var(--color-warning);
}

.doc-risk.risk-低 {
  background: rgba(107, 203, 119, 0.1);
  color: var(--color-success);
}

.related-doc-card h4 {
  font-size: 16px;
  font-weight: 800;
  color: var(--color-text-light);
  margin: 0 0 10px;
}

.doc-summary {
  font-size: 14px;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0 0 14px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.doc-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.doc-date {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.doc-link {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  color: var(--color-primary);
  text-decoration: none;
  transition: color 0.3s var(--ease-premium);
}

.doc-link:hover {
  color: var(--color-accent);
}

.doc-link .icon-glyph {
  font-size: 14px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
}

.empty-state .icon-glyph {
  width: 48px;
  height: 48px;
  color: rgba(255, 255, 255, 0.2);
  margin-bottom: 16px;
}

.empty-state p {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 8px;
}

.empty-state span {
  font-size: 13px;
  color: var(--color-text-muted);
}
</style>
