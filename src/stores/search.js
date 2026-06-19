import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSearchStore = defineStore('search', () => {
  const currentKeyword = ref('')
  const searchHistory = ref([])
  const searchSuggestions = ref([
    '海南自贸港',
    '矿业权',
    '合规审查',
    '跨境数据',
    '环保法规',
    '风险评估',
    '安全生产',
    '政策追踪'
  ])

  const setKeyword = (keyword) => {
    currentKeyword.value = keyword
    if (keyword && !searchHistory.value.includes(keyword)) {
      searchHistory.value.unshift(keyword)
      if (searchHistory.value.length > 10) {
        searchHistory.value.pop()
      }
    }
  }

  const clearHistory = () => {
    searchHistory.value = []
  }

  return {
    currentKeyword,
    searchHistory,
    searchSuggestions,
    setKeyword,
    clearHistory
  }
}, {
  persist: {
    key: 'zijinkuangye-search',
    storage: localStorage,
    paths: ['searchHistory']
  }
})