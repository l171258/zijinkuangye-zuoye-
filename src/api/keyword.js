import { request } from './index'
import complianceDocs from '../data/complianceDocs.json'

const mockDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

export const keywordApi = {
  async getTopKeywords(params = {}) {
    await mockDelay()
    const countMap = {}
    const limit = parseInt(params.limit) || 50

    complianceDocs.forEach(doc => {
      if (doc.keywords) {
        doc.keywords.forEach(kw => {
          countMap[kw] = (countMap[kw] || 0) + 1
        })
      }
    })

    const keywords = Object.entries(countMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit)

    return keywords
  },

  async getKeywordStats(keyword) {
    await mockDelay()
    const docs = complianceDocs.filter(doc => 
      doc.keywords && doc.keywords.includes(keyword)
    )

    const typeStats = {}
    docs.forEach(doc => {
      typeStats[doc.type] = (typeStats[doc.type] || 0) + 1
    })

    return {
      keyword,
      totalCount: docs.length,
      typeStats,
      recentDocs: docs.slice(0, 5)
    }
  },

  async searchByKeyword(keyword) {
    await mockDelay()
    return complianceDocs.filter(doc => 
      doc.keywords && doc.keywords.includes(keyword)
    )
  },

  async getTrendingKeywords() {
    await mockDelay()
    const keywords = [
      { name: '海南自贸港', count: 45, trend: 'up' },
      { name: '矿业权', count: 38, trend: 'up' },
      { name: '合规审查', count: 32, trend: 'stable' },
      { name: '跨境数据', count: 28, trend: 'up' },
      { name: '环保法规', count: 25, trend: 'down' },
      { name: '风险评估', count: 22, trend: 'stable' },
      { name: '安全生产', count: 20, trend: 'up' },
      { name: '政策追踪', count: 18, trend: 'up' }
    ]
    return keywords
  }
}
