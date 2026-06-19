import { request } from './index'

const mockDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

const mockUsers = [
  {
    id: 1,
    username: 'admin',
    name: '管理员',
    email: 'admin@example.com',
    role: 'admin',
    permissions: ['read', 'write', 'delete', 'admin']
  },
  {
    id: 2,
    username: 'analyst',
    name: '分析师',
    email: 'analyst@example.com',
    role: 'analyst',
    permissions: ['read', 'write']
  },
  {
    id: 3,
    username: 'viewer',
    name: '查看员',
    email: 'viewer@example.com',
    role: 'viewer',
    permissions: ['read']
  }
]

export const userApi = {
  async login(data) {
    await mockDelay()
    const user = mockUsers.find(u => u.username === data.username && data.password === '123456')
    if (user) {
      return {
        ...user,
        token: `token_${Date.now()}_${user.id}`
      }
    }
    throw new Error('用户名或密码错误')
  },

  async logout() {
    await mockDelay()
    return { success: true }
  },

  async getProfile() {
    await mockDelay()
    const saved = localStorage.getItem('user')
    if (saved) {
      return JSON.parse(saved)
    }
    throw new Error('未登录')
  },

  async updateProfile(data) {
    await mockDelay()
    return { success: true, data }
  },

  async changePassword(data) {
    await mockDelay()
    return { success: true }
  }
}
