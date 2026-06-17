<template>
  <div class="library-pagination">
    <button 
      class="pagination-btn pagination-prev" 
      :disabled="currentPage <= 1"
      @click="$emit('change', currentPage - 1)"
    >
      <IconGlyph name="chevron-left" />
    </button>
    
    <div class="pagination-numbers">
      <button
        v-for="page in visiblePages"
        :key="page"
        :class="['page-btn', { active: page === currentPage, 'ellipsis': page === '...' }]"
        @click="page !== '...' && $emit('change', page)"
      >
        {{ page }}
      </button>
    </div>
    
    <button 
      class="pagination-btn pagination-next" 
      :disabled="currentPage >= totalPages"
      @click="$emit('change', currentPage + 1)"
    >
      <IconGlyph name="chevron-right" />
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import IconGlyph from './IconGlyph.vue'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true
  },
  totalPages: {
    type: Number,
    required: true
  }
})

defineEmits(['change'])

const visiblePages = computed(() => {
  const { currentPage, totalPages } = props
  const pages = []
  
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i)
    }
  } else {
    if (currentPage <= 4) {
      pages.push(1, 2, 3, 4, 5, '...', totalPages)
    } else if (currentPage >= totalPages - 3) {
      pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
    } else {
      pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages)
    }
  }
  
  return pages
})
</script>

<style scoped>
.library-pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 32px;
}

.pagination-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.pagination-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
  border-color: var(--color-border-hover);
}

.pagination-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.pagination-numbers {
  display: flex;
  gap: 4px;
}

.page-btn {
  min-width: 44px;
  height: 44px;
  padding: 0 12px;
  border: none;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-text-muted);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.page-btn:hover:not(.active) {
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
}

.page-btn.active {
  background: var(--color-primary);
  color: var(--color-bg);
  font-weight: 900;
}

.page-btn.ellipsis {
  cursor: default;
  color: rgba(255, 255, 255, 0.3);
}

.page-btn.ellipsis:hover {
  background: transparent;
}
</style>
