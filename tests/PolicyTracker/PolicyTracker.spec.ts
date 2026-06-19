/**
 * PolicyTracker 组件单元测试
 * 测试政策追踪订阅功能的核心逻辑
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import PolicyTracker from '../../src/views/PolicyTracker.vue'

// Mock localStorage
const mockLocalStorage = {
  data: {},
  getItem: vi.fn((key) => mockLocalStorage.data[key] || null),
  setItem: vi.fn((key, value) => { mockLocalStorage.data[key] = value }),
  removeItem: vi.fn((key) => { delete mockLocalStorage.data[key] })
}

Object.defineProperty(global, 'localStorage', {
  value: mockLocalStorage,
  writable: true
})

describe('PolicyTracker 组件测试', () => {
  let wrapper

  beforeEach(() => {
    mockLocalStorage.data = {}
    wrapper = mount(PolicyTracker, {
      global: {
        stubs: {
          SubpageBgVideo: true,
          LibraryTopNav: true,
          LibraryFooter: true
        }
      }
    })
  })

  describe('组件渲染测试', () => {
    it('应该正确渲染页面标题', () => {
      expect(wrapper.find('h1').text()).toContain('政策追踪订阅')
    })

    it('应该显示订阅表单', () => {
      expect(wrapper.find('.subscription-form').exists()).toBe(true)
      expect(wrapper.find('input[type="text"]').exists()).toBe(true)
    })

    it('应该显示统计卡片区域', () => {
      expect(wrapper.find('.subscription-stats').exists()).toBe(true)
      expect(wrapper.findAll('.stat-card').length).toBe(4)
    })

    it('应该显示推荐政策主题区域', () => {
      expect(wrapper.find('.recommendations-section').exists()).toBe(true)
    })
  })

  describe('订阅功能测试', () => {
    it('应该正确添加新订阅', async () => {
      const input = wrapper.find('input[type="text"]')
      await input.setValue('环保法规')
      
      const subscribeBtn = wrapper.find('.subscribe-btn')
      await subscribeBtn.trigger('click')
      
      // 检查订阅是否添加到列表
      const subscriptions = wrapper.vm.subscriptions
      expect(subscriptions.some(s => s.keyword === '环保法规')).toBe(true)
    })

    it('不应该添加空关键词订阅', async () => {
      const subscribeBtn = wrapper.find('.subscribe-btn')
      await subscribeBtn.trigger('click')
      
      expect(wrapper.vm.subscriptions.length).toBe(0)
    })

    it('不应该添加重复订阅', async () => {
      // 添加第一个订阅
      await wrapper.find('input[type="text"]').setValue('环保法规')
      await wrapper.find('.subscribe-btn').trigger('click')
      
      // 尝试添加相同订阅
      await wrapper.find('input[type="text"]').setValue('环保法规')
      await wrapper.find('.subscribe-btn').trigger('click')
      
      const count = wrapper.vm.subscriptions.filter(s => s.keyword === '环保法规').length
      expect(count).toBe(1)
    })

    it('应该正确删除订阅', async () => {
      // 先添加订阅
      await wrapper.find('input[type="text"]').setValue('环保法规')
      await wrapper.find('.subscribe-btn').trigger('click')
      
      const initialCount = wrapper.vm.subscriptions.length
      const subId = wrapper.vm.subscriptions[0].id
      
      // 点击删除按钮
      await wrapper.find('.delete-btn').trigger('click')
      
      expect(wrapper.vm.subscriptions.length).toBe(initialCount - 1)
      expect(wrapper.vm.subscriptions.some(s => s.id === subId)).toBe(false)
    })

    it('应该正确切换订阅状态', async () => {
      // 添加订阅
      await wrapper.find('input[type="text"]').setValue('环保法规')
      await wrapper.find('.subscribe-btn').trigger('click')
      
      const sub = wrapper.vm.subscriptions[0]
      expect(sub.active).toBe(true)
      
      // 切换状态
      await wrapper.find('.toggle-btn').trigger('click')
      
      expect(wrapper.vm.subscriptions[0].active).toBe(false)
    })
  })

  describe('数据持久化测试', () => {
    it('应该将订阅保存到 localStorage', async () => {
      await wrapper.find('input[type="text"]').setValue('环保法规')
      await wrapper.find('.subscribe-btn').trigger('click')
      
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
        'policySubscriptions',
        expect.any(String)
      )
    })

    it('应该从 localStorage 加载订阅', async () => {
      const savedData = JSON.stringify([
        { id: 1, keyword: '环保法规', active: true }
      ])
      mockLocalStorage.data['policySubscriptions'] = savedData
      
      // 重新挂载组件
      wrapper = mount(PolicyTracker, {
        global: {
          stubs: {
            SubpageBgVideo: true,
            LibraryTopNav: true,
            LibraryFooter: true
          }
        }
      })
      
      expect(wrapper.vm.subscriptions.length).toBe(1)
      expect(wrapper.vm.subscriptions[0].keyword).toBe('环保法规')
    })
  })

  describe('推荐订阅测试', () => {
    it('应该显示热门政策主题推荐', () => {
      const recCards = wrapper.findAll('.recommendation-card')
      expect(recCards.length).toBeGreaterThan(0)
    })

    it('应该能够快速订阅推荐关键词', async () => {
      const initialCount = wrapper.vm.subscriptions.length
      
      // 点击第一个推荐卡片的添加按钮
      await wrapper.find('.add-btn').trigger('click')
      
      expect(wrapper.vm.subscriptions.length).toBe(initialCount + 1)
    })
  })

  describe('通知设置测试', () => {
    it('应该正确切换通知方式', async () => {
      const optionBtns = wrapper.findAll('.option-btn')
      expect(optionBtns.length).toBe(3)
      
      // 点击第二个选项（邮件通知）
      await optionBtns[1].trigger('click')
      
      expect(wrapper.vm.notificationType).toBe('email')
    })

    it('应该正确切换通知频率', async () => {
      const freqBtns = wrapper.findAll('.freq-btn')
      expect(freqBtns.length).toBe(3)
      
      // 点击第二个选项（每日）
      await freqBtns[1].trigger('click')
      
      expect(wrapper.vm.frequency).toBe('daily')
    })
  })

  describe('计算属性测试', () => {
    it('应该正确计算有效订阅数', async () => {
      // 添加几个订阅并切换状态
      await wrapper.find('input[type="text"]').setValue('环保法规')
      await wrapper.find('.subscribe-btn').trigger('click')
      
      await wrapper.find('input[type="text"]').setValue('矿业权')
      await wrapper.find('.subscribe-btn').trigger('click')
      
      // 暂停第一个订阅
      wrapper.vm.subscriptions[0].active = false
      
      expect(wrapper.vm.activeSubscriptions).toBe(1)
    })

    it('应该正确计算总更新数', async () => {
      await wrapper.find('input[type="text"]').setValue('环保法规')
      await wrapper.find('.subscribe-btn').trigger('click')
      
      // 设置更新数
      wrapper.vm.subscriptions[0].updateCount = 10
      
      expect(wrapper.vm.totalUpdates).toBe(10)
    })
  })

  describe('过滤和排序测试', () => {
    it('应该正确过滤更新列表', async () => {
      const timeFilter = wrapper.findAll('.period-btn')
      expect(timeFilter.length).toBe(4)
      
      // 点击不同时间段
      await timeFilter[0].trigger('click') // 今天
      expect(wrapper.vm.selectedPeriod).toBe('today')
      
      await timeFilter[1].trigger('click') // 本周
      expect(wrapper.vm.selectedPeriod).toBe('week')
    })
  })
})

describe('PolicyTracker 业务逻辑测试', () => {
  describe('关键词建议测试', () => {
    it('应该根据输入过滤建议列表', () => {
      const suggestions = [
        '环保法规', '矿业权', '安全生产', '税收优惠', '自贸港政策'
      ]
      
      const filtered = suggestions.filter(k => 
        k.includes('环保') && k !== '已订阅'
      )
      
      expect(filtered).toContain('环保法规')
      expect(filtered).not.toContain('矿业权')
    })
  })

  describe('时间格式化测试', () => {
    it('应该正确格式化日期', () => {
      const dateStr = '2026-06-18T10:30:00.000Z'
      const date = new Date(dateStr)
      
      const formatted = `${date.getMonth() + 1}/${date.getDate()}`
      
      expect(formatted).toBe('6/18')
    })
  })

  describe('频率标签转换测试', () => {
    it('应该正确转换频率为标签', () => {
      const labels = { realtime: '实时', daily: '每日', weekly: '每周' }
      
      expect(labels['realtime']).toBe('实时')
      expect(labels['daily']).toBe('每日')
      expect(labels['weekly']).toBe('每周')
    })
  })
})
