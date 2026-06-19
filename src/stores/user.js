import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const isLoggedIn = ref(false)
  const userInfo = ref({
    id: '',
    name: '',
    avatar: '',
    role: '',
    permissions: [],
    token: ''
  })

  const login = (user) => {
    isLoggedIn.value = true
    userInfo.value = { ...userInfo.value, ...user }
  }

  const logout = () => {
    isLoggedIn.value = false
    userInfo.value = { id: '', name: '', avatar: '', role: '', permissions: [], token: '' }
  }

  const checkAuth = () => {
    const saved = localStorage.getItem('user')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        userInfo.value = parsed
        isLoggedIn.value = true
      } catch {
        logout()
      }
    }
  }

  const hasPermission = (permission) => {
    if (!isLoggedIn.value) return false
    if (userInfo.value.role === 'admin') return true
    return userInfo.value.permissions.includes(permission)
  }

  const updateUserInfo = (info) => {
    userInfo.value = { ...userInfo.value, ...info }
  }

  return {
    isLoggedIn,
    userInfo,
    login,
    logout,
    checkAuth,
    hasPermission,
    updateUserInfo
  }
}, {
  persist: {
    key: 'zijinkuangye-user',
    storage: localStorage,
    paths: ['isLoggedIn', 'userInfo']
  }
})