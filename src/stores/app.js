import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  const theme = ref('dark')
  const sidebarCollapsed = ref(false)
  const breadcrumb = ref([])
  const currentPageTitle = ref('')
  const isLoading = ref(false)
  const loadingText = ref('加载中...')

  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', theme.value)
    localStorage.setItem('app-theme', theme.value)
  }

  const setTheme = (newTheme) => {
    theme.value = newTheme
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('app-theme', newTheme)
  }

  const loadTheme = () => {
    const saved = localStorage.getItem('app-theme')
    if (saved) {
      setTheme(saved)
    }
  }

  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  const setSidebar = (collapsed) => {
    sidebarCollapsed.value = collapsed
  }

  const setBreadcrumb = (items) => {
    breadcrumb.value = items
  }

  const setPageTitle = (title) => {
    currentPageTitle.value = title
    document.title = `${title} - 三亚紫金矿业文本分析平台`
  }

  const startLoading = (text = '加载中...') => {
    loadingText.value = text
    isLoading.value = true
  }

  const stopLoading = () => {
    isLoading.value = false
  }

  const formattedBreadcrumb = computed(() => {
    return breadcrumb.value.map((item, index) => ({
      ...item,
      isLast: index === breadcrumb.value.length - 1
    }))
  })

  return {
    theme,
    sidebarCollapsed,
    breadcrumb,
    currentPageTitle,
    isLoading,
    loadingText,
    formattedBreadcrumb,
    toggleTheme,
    setTheme,
    loadTheme,
    toggleSidebar,
    setSidebar,
    setBreadcrumb,
    setPageTitle,
    startLoading,
    stopLoading
  }
})