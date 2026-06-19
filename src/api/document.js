import { request } from './index'
import complianceDocs from '../data/complianceDocs.json'

const mockDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

export const documentApi = {
  async list(params = {}) {
    await mockDelay()
    let data = [...complianceDocs]
    
    if (params.keyword) {
      const keyword = params.keyword.toLowerCase()
      data = data.filter(item => 
        item.title.toLowerCase().includes(keyword) ||
        item.content.toLowerCase().includes(keyword) ||
        item.author.toLowerCase().includes(keyword)
      )
    }
    
    if (params.type) {
      data = data.filter(item => item.type === params.type)
    }
    
    if (params.region) {
      data = data.filter(item => item.region === params.region)
    }
    
    const page = parseInt(params.page) || 1
    const pageSize = parseInt(params.pageSize) || 10
    const start = (page - 1) * pageSize
    const end = start + pageSize
    
    return {
      data: data.slice(start, end),
      total: data.length,
      page,
      pageSize
    }
  },

  async get(id) {
    await mockDelay()
    return complianceDocs.find(item => item.id === parseInt(id))
  },

  async search(keyword) {
    await mockDelay()
    const lowerKeyword = keyword.toLowerCase()
    return complianceDocs.filter(item => 
      item.title.toLowerCase().includes(lowerKeyword) ||
      item.content.toLowerCase().includes(lowerKeyword)
    )
  },

  async create(data) {
    await mockDelay()
    const newDocument = {
      id: Date.now(),
      ...data,
      createdAt: new Date().toISOString(),
      views: 0
    }
    return newDocument
  },

  async update(id, data) {
    await mockDelay()
    const doc = complianceDocs.find(item => item.id === parseInt(id))
    if (doc) {
      return { ...doc, ...data }
    }
    return null
  },

  async delete(id) {
    await mockDelay()
    return { success: true, id }
  }
}
