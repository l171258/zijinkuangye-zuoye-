import axios from 'axios'
import { useUserStore } from '../stores/user'
import { useNotificationStore } from '../stores/notification'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

const pendingRequests = new Map()

const getRequestKey = (config) => {
  return `${config.method}-${config.url}-${JSON.stringify(config.params)}`
}

const createInstance = () => {
  const instance = axios.create({
    baseURL: BASE_URL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json'
    }
  })

  instance.interceptors.request.use(
    (config) => {
      const userStore = useUserStore()
      
      if (userStore.isLoggedIn && userStore.userInfo.token) {
        config.headers.Authorization = `Bearer ${userStore.userInfo.token}`
      }
      
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content
      if (csrfToken) {
        config.headers['X-CSRF-Token'] = csrfToken
      }
      
      const requestKey = getRequestKey(config)
      if (pendingRequests.has(requestKey)) {
        pendingRequests.get(requestKey).cancel()
      }
      config.cancelToken = new axios.CancelToken(cancel => {
        pendingRequests.set(requestKey, { cancel })
      })
      
      return config
    },
    (error) => {
      return Promise.reject(error)
    }
  )

  instance.interceptors.response.use(
    (response) => {
      const requestKey = getRequestKey(response.config)
      pendingRequests.delete(requestKey)
      return response.data
    },
    (error) => {
      const requestKey = getRequestKey(error.config || {})
      pendingRequests.delete(requestKey)
      
      if (axios.isCancel(error)) {
        return Promise.reject(error)
      }
      
      const notificationStore = useNotificationStore()
      const userStore = useUserStore()

      if (error.response) {
        switch (error.response.status) {
          case 401:
            notificationStore.error('登录已过期，请重新登录')
            userStore.logout()
            break
          case 403:
            notificationStore.error('无权访问该资源')
            break
          case 404:
            notificationStore.error('请求资源不存在')
            break
          case 500:
            notificationStore.error('服务器内部错误')
            break
          default:
            const message = error.response.data?.message || '请求失败'
            notificationStore.error(message)
        }
      } else if (error.request) {
        notificationStore.error('网络连接失败，请检查网络')
      } else {
        notificationStore.error('请求配置错误')
      }

      return Promise.reject(error)
    }
  )

  return instance
}

const api = createInstance()

export const request = {
  get: (url, params = {}, options = {}) => api.get(url, { params, ...options }),
  post: (url, data = {}, options = {}) => api.post(url, data, options),
  put: (url, data = {}, options = {}) => api.put(url, data, options),
  delete: (url, params = {}, options = {}) => api.delete(url, { params, ...options })
}

export const cancelRequest = (url, method = 'get', params = {}) => {
  const requestKey = `${method}-${url}-${JSON.stringify(params)}`
  if (pendingRequests.has(requestKey)) {
    pendingRequests.get(requestKey).cancel()
    pendingRequests.delete(requestKey)
    return true
  }
  return false
}

export const cancelAllRequests = () => {
  pendingRequests.forEach(({ cancel }) => cancel())
  pendingRequests.clear()
}

export default api