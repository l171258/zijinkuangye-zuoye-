import { useNotificationStore } from '../stores/notification'

export const handleError = (error, options = {}) => {
  const { showNotification = true, logError = true, customMessage } = options
  
  if (logError) {
    console.error('[Error]', {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      name: error.name
    })
  }
  
  if (showNotification) {
    const notificationStore = useNotificationStore()
    const message = customMessage || error.message || '操作失败'
    notificationStore.error(message)
  }
  
  return Promise.reject(error)
}

export const catchAsync = (fn) => {
  return async (...args) => {
    try {
      return await fn(...args)
    } catch (error) {
      return handleError(error)
    }
  }
}

export const validateResponse = (response, schema) => {
  if (!response) {
    throw new Error('响应数据为空')
  }
  
  if (schema) {
    const missingFields = Object.keys(schema).filter(key => !(key in response))
    if (missingFields.length > 0) {
      throw new Error(`缺少必要字段: ${missingFields.join(', ')}`)
    }
  }
  
  return response
}