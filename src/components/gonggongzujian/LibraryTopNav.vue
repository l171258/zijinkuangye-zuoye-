<template>
  <header :class="['library-topnav', { 'is-home': isHome }]">
    <div class="topnav-inner">
      <RouterLink class="brand" to="/">三亚紫金矿业文本分析平台</RouterLink>
      
      <nav class="main-nav" aria-label="导航菜单">
        <RouterLink to="/">首页</RouterLink>
        <RouterLink to="/library">文本库</RouterLink>
        <RouterLink to="/keywords">关键词分析</RouterLink>
        <RouterLink to="/analysis">数据可视化</RouterLink>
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
          />
          <IconGlyph name="search" style="cursor: pointer;" @click="handleSearchSubmit" />
        </label>
        
        <button class="icon-button" type="button" aria-label="个人中心" @click.stop="toggleUserMenu">
          <IconGlyph name="user" />
        </button>
        <button class="icon-button" type="button" aria-label="设置" @click.stop="toggleSettings">
          <IconGlyph name="settings" />
        </button>
        
        <Transition name="dropdown">
          <div v-if="showUserMenu" class="dropdown-menu user-menu" @click.stop>
            <div class="dropdown-header">
              <div class="user-avatar">
                <IconGlyph name="user" />
              </div>
              <div class="user-info">
                <div class="user-name">管理员</div>
                <div class="user-role">系统管理员</div>
              </div>
            </div>
            <div class="dropdown-divider"></div>
            <button class="dropdown-item">
              <IconGlyph name="user" />
              <span>个人资料</span>
            </button>
            <button class="dropdown-item">
              <IconGlyph name="settings" />
              <span>账户设置</span>
            </button>
            <button class="dropdown-item">
              <IconGlyph name="help" />
              <span>帮助中心</span>
            </button>
            <div class="dropdown-divider"></div>
            <button class="dropdown-item logout">
              <IconGlyph name="logout" />
              <span>退出登录</span>
            </button>
          </div>
        </Transition>
        
        <Transition name="dropdown">
          <div v-if="showSettings" class="dropdown-menu settings-menu" @click.stop>
            <button class="dropdown-item">
              <IconGlyph name="palette" />
              <span>主题设置</span>
            </button>
            <button class="dropdown-item">
              <IconGlyph name="bell" />
              <span>通知设置</span>
            </button>
            <button class="dropdown-item">
              <IconGlyph name="shield" />
              <span>隐私设置</span>
            </button>
            <button class="dropdown-item">
              <IconGlyph name="database" />
              <span>数据管理</span>
            </button>
          </div>
        </Transition>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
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

watch(() => props.search, (newVal) => {
  localSearch.value = newVal
})

const isHome = computed(() => route.path === '/')

const showUserMenu = ref(false)
const showSettings = ref(false)

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
  showSettings.value = false
}

const toggleSettings = () => {
  showSettings.value = !showSettings.value
  showUserMenu.value = false
}

const closeMenus = (e) => {
  const target = e.target
  if (!target.closest('.icon-button') && !target.closest('.dropdown-menu')) {
    showUserMenu.value = false
    showSettings.value = false
  }
}

if (typeof window !== 'undefined') {
  document.addEventListener('click', closeMenus)
}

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
  background: rgba(10, 22, 40, 0.85);
  backdrop-filter: blur(22px);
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
  background: linear-gradient(135deg, var(--color-text-light), var(--color-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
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
  background: var(--color-primary);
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
  border: 1px solid rgba(255, 255, 255, 0.09);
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
  border-color: rgba(0, 212, 255, 0.62);
  background: rgba(255, 255, 255, 0.09);
}

.search-box .icon-glyph {
  position: absolute;
  right: 17px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 18px;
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
  background: rgba(0, 212, 255, 0.12);
  transform: translateY(-1px);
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

.dropdown-menu {
  position: fixed;
  right: 24px;
  top: calc(72px + 8px);
  min-width: 200px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: linear-gradient(145deg, rgba(45, 27, 61, 0.98), rgba(26, 10, 32, 0.98));
  backdrop-filter: blur(24px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 107, 157, 0.1);
  z-index: 1000;
  overflow: hidden;
}

.user-menu {
  min-width: 220px;
}

.dropdown-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid var(--color-border);
}

.user-avatar {
  display: flex;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: var(--color-bg);
  font-size: 20px;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
}

.user-role {
  font-size: 12px;
  color: var(--color-text-muted);
}

.dropdown-divider {
  height: 1px;
  background: var(--color-border);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 16px;
  border: none;
  background: transparent;
  color: var(--color-text);
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s var(--ease-premium);
}

.dropdown-item:hover {
  background: rgba(255, 255, 255, 0.05);
}

.dropdown-item .icon-glyph {
  font-size: 16px;
  color: var(--color-primary);
}

.dropdown-item.logout {
  color: var(--color-danger);
}

.dropdown-item.logout .icon-glyph {
  color: var(--color-danger);
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.25s var(--ease-premium);
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.95);
}

.dropdown-enter-to,
.dropdown-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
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
