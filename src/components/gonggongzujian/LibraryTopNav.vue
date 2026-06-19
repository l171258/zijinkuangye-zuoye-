<template>
  <header :class="['library-topnav', { 'is-home': isHome }]">
    <div class="topnav-inner">
      <RouterLink class="brand" to="/">三亚紫金矿业文本分析平台</RouterLink>
      
      <nav class="main-nav" aria-label="导航菜单">
        <RouterLink to="/">首页</RouterLink>
        <RouterLink to="/library">文本库</RouterLink>
        <RouterLink to="/keywords">关键词分析</RouterLink>
        <RouterLink to="/analysis">数据可视化</RouterLink>
        <RouterLink to="/policy-tracker">政策追踪</RouterLink>
        <RouterLink to="/compliance-report">合规报告</RouterLink>
        <RouterLink to="/about">项目介绍</RouterLink>
      </nav>
      
      <div class="utility-zone">
        <label class="search-box">
          <span class="sr-only">搜索合规文本</span>
          <input 
            v-model="displaySearch" 
            type="search" 
            placeholder="搜索合规文本..." 
            @keydown.enter="handleSearchSubmit"
            @focus="showSearchSuggestions = true"
            @blur="hideSuggestions"
            ref="searchInputRef"
          />
          <IconGlyph name="search" style="cursor: pointer;" @click="handleSearchSubmit" />
          
          <!-- 搜索建议下拉 -->
          <Transition name="suggestion">
            <div v-if="showSearchSuggestions && (searchSuggestions.length > 0 || searchHistory.length > 0)" class="search-suggestions">
              <!-- 搜索历史 -->
              <div v-if="searchHistory.length > 0 && !displaySearch" class="suggestion-section">
                <div class="suggestion-header">
                  <span class="suggestion-title">搜索历史</span>
                  <button class="clear-history" @click="clearHistory">清除</button>
                </div>
                <div class="suggestion-list">
                  <button 
                    v-for="item in searchHistory.slice(0, 5)" 
                    :key="item"
                    class="suggestion-item history-item"
                    @mousedown.prevent="selectSuggestion(item)"
                  >
                    <IconGlyph name="history" />
                    <span>{{ item }}</span>
                  </button>
                </div>
              </div>
              
              <!-- 搜索建议 -->
              <div v-if="searchSuggestions.length > 0" class="suggestion-section">
                <div class="suggestion-header">
                  <span class="suggestion-title">热门搜索</span>
                </div>
                <div class="suggestion-list">
                  <button 
                    v-for="item in searchSuggestions" 
                    :key="item"
                    class="suggestion-item"
                    @mousedown.prevent="selectSuggestion(item)"
                  >
                    <IconGlyph name="search" />
                    <span>{{ item }}</span>
                  </button>
                </div>
              </div>
              
              <!-- 快捷筛选 -->
              <div class="quick-filters">
                <button 
                  v-for="filter in quickFilters" 
                  :key="filter.value"
                  class="filter-tag"
                  :class="filter.level"
                  @mousedown.prevent="applyQuickFilter(filter)"
                >
                  {{ filter.label }}
                </button>
              </div>
            </div>
          </Transition>
        </label>
        

      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import IconGlyph from '../library/IconGlyph.vue'

const props = defineProps({
  search: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:search'])

const route = useRoute()
const router = useRouter()

const localSearch = ref(props.search)
const searchInputRef = ref(null)
const showSearchSuggestions = ref(false)

// 搜索历史
const searchHistory = ref([])

// 热门搜索建议
const searchSuggestions = ref([
  '自贸港政策',
  'ESG披露',
  '数据合规',
  '跨境结算',
  '环保法规',
  '税收优惠'
])

// 快捷筛选
const quickFilters = ref([
  { label: '高风险', value: '高', level: 'high' },
  { label: '中风险', value: '中', level: 'medium' },
  { label: '低风险', value: '低', level: 'low' },
  { label: '政策文件', value: '政策文件', level: 'policy' },
  { label: '行业新闻', value: '行业新闻', level: 'news' }
])

// 从localStorage加载搜索历史
onMounted(() => {
  const savedHistory = localStorage.getItem('searchHistory')
  if (savedHistory) {
    searchHistory.value = JSON.parse(savedHistory)
  }
})

// 保存搜索历史
const saveToHistory = (keyword) => {
  if (!keyword.trim()) return
  const newHistory = [keyword, ...searchHistory.value.filter(h => h !== keyword)].slice(0, 10)
  searchHistory.value = newHistory
  localStorage.setItem('searchHistory', JSON.stringify(newHistory))
}

// 清除搜索历史
const clearHistory = () => {
  searchHistory.value = []
  localStorage.removeItem('searchHistory')
}

// 选择建议
const selectSuggestion = (item) => {
  displaySearch.value = item
  showSearchSuggestions.value = false
  handleSearchSubmit()
}

// 应用快捷筛选
const applyQuickFilter = (filter) => {
  showSearchSuggestions.value = false
  router.push({
    path: '/library',
    query: { risk: filter.value }
  })
}

// 隐藏建议
const hideSuggestions = () => {
  setTimeout(() => {
    showSearchSuggestions.value = false
  }, 200)
}

watch(() => props.search, (newVal) => {
  localSearch.value = newVal
})

const isHome = computed(() => route.path === '/')



const displaySearch = computed({
  get() {
    return route.path === '/library' ? props.search : localSearch.value
  },
  set(val) {
    localSearch.value = val
    if (route.path === '/library') {
      emit('update:search', val)
    }
  }
})

const handleSearchSubmit = () => {
  showSearchSuggestions.value = false
  if (localSearch.value.trim()) {
    saveToHistory(localSearch.value.trim())
  }
  if (route.path !== '/library') {
    router.push({
      path: '/library',
      query: { search: localSearch.value }
    })
  }
}
</script>

<style scoped>
.library-topnav {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--color-border);
  background: rgba(15, 10, 26, 0.9);
  backdrop-filter: blur(24px);
  transition: all 0.3s var(--ease-premium);
}

.library-topnav.is-home {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background: transparent;
  border-bottom: none;
  backdrop-filter: none;
}

.topnav-inner {
  display: flex;
  width: min(1440px, calc(100% - 48px));
  min-height: 72px;
  margin: 0 auto;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.brand {
  flex: 0 0 auto;
  color: var(--color-text-light);
  font-size: clamp(18px, 2vw, 24px);
  font-weight: 900;
  text-decoration: none;
  white-space: nowrap;
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-primary), rgba(180, 180, 180, 0.6));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: all 0.3s var(--ease-premium);
}

.brand:hover {
  filter: brightness(1.1);
}

.main-nav {
  display: flex;
  align-items: center;
  margin-left: auto;
  margin-right: clamp(34px, 5vw, 68px);
  gap: clamp(28px, 2.6vw, 44px);
}

.main-nav a {
  position: relative;
  padding: 26px 0 22px;
  color: rgba(255, 255, 255, 0.68);
  font-size: 14px;
  font-weight: 850;
  text-decoration: none;
  transition: color 0.32s var(--ease-premium);
}

.main-nav a::after {
  position: absolute;
  right: 0;
  bottom: 17px;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.32s var(--ease-premium);
  content: "";
}

.main-nav a:hover,
.main-nav a.router-link-active {
  color: var(--color-primary);
}

.main-nav a:hover::after,
.main-nav a.router-link-active::after {
  transform: scaleX(1);
}

.utility-zone {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 10px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-box input {
  width: min(300px, 24vw);
  height: 44px;
  border: 1px solid rgba(201, 162, 39, 0.15);
  border-radius: var(--radius-full);
  outline: none;
  background: rgba(255, 255, 255, 0.06);
  color: var(--color-text);
  font-size: 14px;
  font-weight: 700;
  padding: 0 46px 0 20px;
  transition: all 0.3s var(--ease-premium);
}

.search-box input::placeholder {
  color: rgba(255, 255, 255, 0.48);
}

.search-box input:focus {
  border-color: rgba(201, 162, 39, 0.5);
  background: rgba(255, 255, 255, 0.09);
  box-shadow: 0 0 20px rgba(201, 162, 39, 0.15);
}

.search-box .icon-glyph {
  position: absolute;
  right: 17px;
  color: var(--color-primary);
  font-size: 18px;
  transition: color 0.3s var(--ease-premium);
}

.search-box input:focus + .icon-glyph {
  color: var(--color-primary-light);
}

.icon-button {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--color-primary);
  cursor: pointer;
  font-size: 20px;
  transition: all 0.3s var(--ease-premium);
}

.icon-button:hover {
  background: rgba(201, 162, 39, 0.12);
  color: var(--color-primary-light);
  transform: translateY(-1px);
}

.icon-button:active {
  transform: translateY(0) scale(0.95);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* 搜索建议样式 */
.search-suggestions {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  min-width: 300px;
  border-radius: var(--radius-xl);
  background: rgba(26, 26, 26, 0.98);
  border: 1px solid rgba(201, 162, 39, 0.2);
  backdrop-filter: blur(20px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
  z-index: 100;
  overflow: hidden;
}

.suggestion-section {
  padding: 12px;
}

.suggestion-section:not(:last-child) {
  border-bottom: 1px solid rgba(201, 162, 39, 0.1);
}

.suggestion-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.suggestion-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;
}

.clear-history {
  font-size: 11px;
  color: var(--color-text-muted);
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
}

.clear-history:hover {
  color: var(--color-primary);
}

.suggestion-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.suggestion-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: none;
  border-radius: var(--radius-lg);
  background: transparent;
  color: var(--color-text);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  width: 100%;
}

.suggestion-item:hover {
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
}

.suggestion-item .icon-glyph {
  font-size: 14px;
  color: var(--color-text-muted);
}

.suggestion-item:hover .icon-glyph {
  color: var(--color-primary);
}

.history-item .icon-glyph {
  color: rgba(180, 180, 180, 0.5);
}

.quick-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px;
  background: rgba(201, 162, 39, 0.05);
}

.filter-tag {
  padding: 6px 12px;
  border: none;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-tag.high {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}

.filter-tag.medium {
  background: rgba(251, 191, 36, 0.15);
  color: #fbbf24;
}

.filter-tag.low {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.filter-tag.policy {
  background: rgba(201, 162, 39, 0.15);
  color: var(--color-primary);
}

.filter-tag.news {
  background: rgba(180, 180, 180, 0.15);
  color: rgba(180, 180, 180, 0.8);
}

.filter-tag:hover {
  transform: scale(1.05);
}

.suggestion-enter-active,
.suggestion-leave-active {
  transition: all 0.25s var(--ease-premium);
}

.suggestion-enter-from,
.suggestion-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.95);
}

@media (max-width: 1060px) {
  .main-nav {
    display: none;
  }
  .search-box input {
    width: 260px;
  }
}

@media (max-width: 700px) {
  .topnav-inner {
    width: min(1440px, calc(100% - 32px));
    min-height: 68px;
  }
  .search-box {
    display: none;
  }
  .brand {
    font-size: 17px;
  }
}
</style>
