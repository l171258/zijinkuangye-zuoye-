class WebSocketClient {
  constructor(url) {
    this.url = url
    this.connection = null
    this.reconnectAttempts = 0
    this.maxReconnectAttempts = 5
    this.listeners = new Map()
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.connection = new WebSocket(this.url)
      
      this.connection.onopen = () => {
        this.reconnectAttempts = 0
        this.emit('connected')
        resolve(this.connection)
      }
      
      this.connection.onerror = (error) => {
        this.emit('error', error)
        reject(error)
      }
      
      this.connection.onclose = (event) => {
        this.emit('disconnected', event)
        
        if (!event.wasClean && this.reconnectAttempts < this.maxReconnectAttempts) {
          this.reconnectAttempts++
          const delay = 1000 * this.reconnectAttempts
          setTimeout(() => this.connect(), delay)
        }
      }
      
      this.connection.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          this.emit('message', data)
        } catch (error) {
          this.emit('error', new Error('Failed to parse message'))
        }
      }
    })
  }

  send(data) {
    if (this.connection?.readyState === WebSocket.OPEN) {
      this.connection.send(JSON.stringify(data))
      return true
    }
    return false
  }

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
    }
    this.listeners.get(event).push(callback)
  }

  off(event, callback) {
    const callbacks = this.listeners.get(event)
    if (callbacks) {
      this.listeners.set(event, callbacks.filter(cb => cb !== callback))
    }
  }

  emit(event, ...args) {
    const callbacks = this.listeners.get(event)
    if (callbacks) {
      callbacks.forEach(callback => callback(...args))
    }
  }

  close(code = 1000, reason = 'Normal closure') {
    this.connection?.close(code, reason)
    this.reconnectAttempts = this.maxReconnectAttempts
  }

  get isConnected() {
    return this.connection?.readyState === WebSocket.OPEN
  }
}

export const createWebSocket = (url) => new WebSocketClient(url)