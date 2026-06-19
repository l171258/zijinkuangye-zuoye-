<template>
  <div class="app-container">
    <!-- 全局固定的背景 - 根据路由选择 -->
    <SubpageBgVideo v-if="!isHomePage" />
    
    <!-- 全局导航 -->
    <LibraryTopNav />
    
    <!-- 仅对页面内容应用过渡 -->
    <RouterView v-slot="{ Component, route }">
      <Transition name="page-fade" mode="out-in">
        <main :key="route.path" class="page-content">
          <component :is="Component" />
        </main>
      </Transition>
    </RouterView>
    
    <AIAssistant />
    <ToastNotification />
    
    <Transition name="fade">
      <div v-if="isLoading" class="global-loading">
        <div class="loading-spinner"></div>
        <span class="loading-text">加载中...</span>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import SubpageBgVideo from './components/gonggongzujian/SubpageBgVideo.vue'
import LibraryTopNav from './components/gonggongzujian/LibraryTopNav.vue'
import AIAssistant from './components/gonggongzujian/AIAssistant.vue'
import ToastNotification from './components/gonggongzujian/ToastNotification.vue'

const route = useRoute()
const isHomePage = computed(() => route.path === '/')

const isLoading = ref(true)

const handleResize = () => {
  document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`)
}

import { onMounted } from 'vue'
onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
  
  setTimeout(() => {
    isLoading.value = false
  }, 500)
})
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  position: relative;
}

/* 页面内容容器 - 应用过渡效果 */
.page-content {
  position: relative;
  z-index: 1;
}

/* 页面切换过渡动画 - 0.3秒 */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.3s ease;
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}

/* 加载动画过渡 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 全局加载遮罩 */
.global-loading {
  position: fixed;
  inset: 0;
  background: var(--color-bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 99999;
  gap: 16px;
}

.loading-spinner {
  width: 48px;
  height: 48px;
  border: 3px solid rgba(201, 162, 39, 0.1);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-text {
  color: var(--color-primary);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.05em;
}
</style>
