<template>
  <div class="ai-assistant-wrapper">
    <!-- AI助手触发按钮 -->
    <button 
      class="ai-trigger-btn"
      :class="{ 'active': isOpen }"
      @click="togglePanel"
      aria-label="AI助手"
    >
      <span class="ai-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
          <circle cx="8" cy="14" r="1.5" fill="currentColor"/>
          <circle cx="16" cy="14" r="1.5" fill="currentColor"/>
          <path d="M9 18c.83.67 1.83 1 3 1s2.17-.33 3-1"/>
        </svg>
      </span>
      <span class="ai-label">AI助手</span>
      <span v-if="unreadCount > 0" class="unread-badge">{{ unreadCount }}</span>
    </button>

    <!-- AI助手面板 -->
    <Transition name="ai-panel">
      <div v-if="isOpen" class="ai-panel">
        <!-- 面板头部 -->
        <div class="ai-panel-header">
          <div class="ai-avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
              <line x1="9" y1="9" x2="9.01" y2="9"/>
              <line x1="15" y1="9" x2="15.01" y2="9"/>
            </svg>
          </div>
          <div class="ai-info">
            <span class="ai-name">紫金合规助手</span>
            <span class="ai-status">
              <span class="status-dot"></span>
              在线
            </span>
          </div>
          <button class="ai-close-btn" @click="togglePanel" aria-label="关闭">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- 对话区域 -->
        <div class="ai-messages" ref="messagesRef">
          <!-- 欢迎消息 -->
          <div class="ai-message ai-bot">
            <div class="message-avatar">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
              </svg>
            </div>
            <div class="message-content">
              <p>您好！我是紫金合规智能助手，很高兴为您服务。</p>
              <p>我可以帮助您：</p>
              <ul class="feature-list">
                <li @click="handleQuickQuestion('功能介绍')">了解系统核心功能</li>
                <li @click="handleQuickQuestion('如何使用')">获取操作指引</li>
                <li @click="handleQuickQuestion('风险预警')">
                  查看最新风险预警
                  <span v-if="unreadRiskCount > 0" class="risk-badge">{{ unreadRiskCount }}条未读</span>
                </li>
                <li @click="handleQuickQuestion('合规查询')">查询合规文档</li>
              </ul>
              <p>请点击上方选项或直接输入您的问题。</p>
            </div>
          </div>

          <!-- 历史消息 -->
          <div 
            v-for="(msg, index) in messages" 
            :key="index"
            class="ai-message"
            :class="msg.type === 'user' ? 'ai-user' : 'ai-bot'"
          >
            <div v-if="msg.type === 'bot'" class="message-avatar">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
              </svg>
            </div>
            <div class="message-content">
              <p v-html="formatMessage(msg.content)"></p>
              <div v-if="msg.actions" class="message-actions">
                <button 
                  v-for="action in msg.actions" 
                  :key="action.label"
                  class="action-btn"
                  @click="handleAction(action)"
                >
                  {{ action.label }}
                </button>
              </div>
            </div>
            <div v-if="msg.type === 'user'" class="message-avatar user-avatar">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
          </div>

          <!-- 加载状态 -->
          <div v-if="isTyping" class="ai-message ai-bot">
            <div class="message-avatar">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
              </svg>
            </div>
            <div class="message-content typing">
              <span class="typing-dot"></span>
              <span class="typing-dot"></span>
              <span class="typing-dot"></span>
            </div>
          </div>
        </div>

        <!-- 快捷操作区 -->
        <div class="ai-quick-actions">
          <button 
            v-for="quick in quickActions" 
            :key="quick.label"
            class="quick-btn"
            @click="handleQuickQuestion(quick.query)"
          >
            {{ quick.label }}
          </button>
        </div>

        <!-- 输入区域 -->
        <div class="ai-input-area">
          <input 
            v-model="inputText"
            type="text"
            class="ai-input"
            placeholder="输入您的问题..."
            @keyup.enter="sendMessage"
            ref="inputRef"
          />
          <button 
            class="ai-send-btn"
            :disabled="!inputText.trim()"
            @click="sendMessage"
            aria-label="发送"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'

const isOpen = ref(false)
const inputText = ref('')
const messages = ref([])
const isTyping = ref(false)
const unreadCount = ref(0)
const messagesRef = ref(null)
const inputRef = ref(null)

const quickActions = [
  { label: '功能介绍', query: '功能介绍' },
  { label: '操作指引', query: '如何使用' },
  { label: '风险预警', query: '风险预警' },
  { label: '文档查询', query: '合规查询' }
]

// 风险预警数据（从RiskAlert迁移）
const riskAlerts = ref([
  {
    id: 1,
    title: '环保法规升级预警',
    description: '新环保法规对矿业企业提出更严格要求',
    level: 'high',
    time: '2026-06-18',
    timeAgo: '刚刚',
    message: '根据最新政策监测，环保法规即将升级，涉及废水处理、废气排放等多项标准调整，请及时关注合规要求变化。',
    status: 'unread'
  },
  {
    id: 2,
    title: '跨境数据合规提醒',
    description: '数据出境安全评估办法更新',
    level: 'medium',
    time: '2026-06-17',
    timeAgo: '1天前',
    message: '跨境数据流动安全评估办法已更新，涉及个人信息出境的合规要求有所调整。',
    status: 'unread'
  },
  {
    id: 3,
    title: 'ESG披露要求更新',
    description: '证监会发布新ESG信息披露指引',
    level: 'medium',
    time: '2026-06-15',
    timeAgo: '3天前',
    message: 'ESG信息披露指引已发布，上市公司需加强环境、社会和治理信息披露。',
    status: 'read'
  }
])

const unreadRiskCount = computed(() => riskAlerts.value.filter(a => a.status === 'unread').length)

// 预设问答库
const qaDatabase = {
  '功能介绍': {
    content: `<strong>紫金矿业合规智能分析系统</strong>包含以下核心功能模块：<br><br>
    <strong>1. 文档库</strong> - 收录跨境矿业相关政策、法规、行业报告等合规文献，支持多维度筛选与搜索<br><br>
    <strong>2. 数据可视化</strong> - 提供风险趋势分析、业务阶段覆盖、政策主题分类等多维度图表展示<br><br>
    <strong>3. 关键词分析</strong> - 自动提取合规文本核心关键词，构建智能关联网络<br><br>
    <strong>4. 风险评估</strong> - 综合分析高/中/低风险分布，生成合规健康度评分<br><br>
    您可以点击各模块深入了解。`,
    actions: [
      { label: '前往文档库', action: 'navigate', target: '/library' },
      { label: '查看数据分析', action: 'navigate', target: '/analysis' }
    ]
  },
  '如何使用': {
    content: `<strong>系统使用指引：</strong><br><br>
    <strong>步骤1：</strong>在<strong>首页</strong>查看系统概览和核心统计数据<br><br>
    <strong>步骤2：</strong>进入<strong>文档库</strong>，使用搜索框或筛选器查找合规文献<br><br>
    <strong>步骤3：</strong>在<strong>数据可视化</strong>页面，切换时间范围查看风险趋势变化<br><br>
    <strong>步骤4：</strong>访问<strong>关键词分析</strong>，点击关键词云中的词汇查看详情<br><br>
    <strong>步骤5：</strong>点击图表节点可查看详细信息，悬停显示数据提示<br><br>
    如有其他问题，请随时提问！`,
    actions: [
      { label: '开始探索', action: 'navigate', target: '/library' }
    ]
  },
  '风险分析': {
    content: `<strong>风险分析功能解读：</strong><br><br>
    系统对合规文献进行<strong>三级风险评估</strong>：<br><br>
    • <strong style="color:#ef4444">高风险</strong> - 需立即关注，如环保法规升级、市场波动等<br><br>
    • <strong style="color:#fbbf24">中风险</strong> - 需持续监控，如数据合规、ESG披露等<br><br>
    • <strong style="color:#10b981">低风险</strong> - 可常规管理，如税收优惠、自贸港政策等<br><br>
    <strong>风险趋势图</strong>展示近6/12个月的风险变化趋势，<strong>合规健康度</strong>综合评估企业合规状况。<br><br>
    您可以在分析页面查看详细数据。`,
    actions: [
      { label: '查看风险趋势', action: 'navigate', target: '/analysis' },
      { label: '了解高风险文档', action: 'filter', target: '高' }
    ]
  },
  '合规查询': {
    content: `<strong>合规文档查询方法：</strong><br><br>
    您可以通过以下方式查找合规文献：<br><br>
    <strong>1. 关键词搜索</strong> - 在文档库顶部搜索框输入关键词<br><br>
    <strong>2. 风险等级筛选</strong> - 点击左侧筛选器选择高/中/低风险<br><br>
    <strong>3. 来源类型筛选</strong> - 按政策文件、行业新闻、企业报告等分类<br><br>
    <strong>4. 业务阶段筛选</strong> - 按战略规划、投资设立、运营管理等阶段筛选<br><br>
    点击文档卡片可查看详细信息，包括政策摘要、风险分析和关联关键词。`,
    actions: [
      { label: '前往文档库', action: 'navigate', target: '/library' }
    ]
  },
  '业务阶段': {
    content: `<strong>业务阶段覆盖说明：</strong><br><br>
    系统覆盖跨境矿业<strong>9大业务阶段</strong>：<br><br>
    • 战略规划 • 投资设立 • 总部布局<br>
    • 资源开发 • 运营管理 • 供应链管理<br>
    • 进出口贸易 • 跨境结算 • 海外贸易<br><br>
    每个阶段对应不同的合规要求和风险类型，您可以在分析页面查看各阶段的合规覆盖情况。`,
    actions: [
      { label: '查看阶段分布', action: 'navigate', target: '/analysis' }
    ]
  },
  '政策主题': {
    content: `<strong>政策主题分类说明：</strong><br><br>
    系统将合规文献分为<strong>16个主题类别</strong>：<br><br>
    • 自贸港政策 • 税收政策 • 数据合规 • ESG<br>
    • 市场分析 • 环保 • 外汇合规 • 跨境投资<br>
    • 海关合规 • 安全合规 • 合规管理 • 供应链合规<br>
    • 金融政策 • 资源政策 • 人才政策 • 产业政策<br><br>
    政策主题关联图展示了各主题之间的关联关系。`,
    actions: [
      { label: '查看主题分类', action: 'navigate', target: '/analysis' }
    ]
  },
  '风险预警': {
    content: '', // 动态生成
    isRiskAlert: true
  }
}

const togglePanel = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    unreadCount.value = 0
    nextTick(() => {
      inputRef.value?.focus()
      scrollToBottom()
    })
  }
}

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesRef.value) {
      messagesRef.value.scrollTop = messagesRef.value.scrollHeight
    }
  })
}

const formatMessage = (content) => {
  return content
}

const handleQuickQuestion = (query) => {
  inputText.value = query
  sendMessage()
}

// 生成风险预警回复内容
const generateRiskAlertContent = () => {
  const unread = riskAlerts.value.filter(a => a.status === 'unread')
  const all = riskAlerts.value

  if (all.length === 0) {
    return {
      content: '<strong>风险预警中心</strong><br><br>当前暂无风险预警信息，系统将持续监测政策变化并及时通知您。',
      actions: [{ label: '查看风险趋势', action: 'navigate', target: '/analysis' }]
    }
  }

  let content = '<strong>风险预警中心</strong><br><br>'

  if (unread.length > 0) {
    content += `您有 <strong style="color:#ef4444">${unread.length}</strong> 条未读预警：<br><br>`
  }

  all.forEach((alert, index) => {
    const levelColor = alert.level === 'high' ? '#ef4444' : '#fbbf24'
    const levelText = alert.level === 'high' ? '高风险' : '中风险'
    const unreadMark = alert.status === 'unread' ? ' <span style="color:#ef4444">●</span>' : ''
    content += `<strong style="color:${levelColor}">[${levelText}]</strong>${unreadMark} ${alert.title}<br>`
    content += `<span style="color:var(--color-text-muted);font-size:12px">${alert.description} · ${alert.timeAgo}</span><br><br>`
  })

  content += '点击"查看详情"可查看具体预警内容。'

  // 标记所有预警为已读
  riskAlerts.value.forEach(a => a.status = 'read')

  return {
    content,
    actions: [
      { label: '查看详情', action: 'query', target: '风险详情' },
      { label: '前往分析页', action: 'navigate', target: '/analysis' }
    ]
  }
}

// 生成风险详情回复
const generateRiskDetailContent = () => {
  const unread = riskAlerts.value.filter(a => a.status === 'unread')

  if (unread.length === 0 && riskAlerts.value.length === 0) {
    return {
      content: '当前暂无风险预警详情。',
      actions: []
    }
  }

  const targetAlerts = unread.length > 0 ? unread : riskAlerts.value
  const alert = targetAlerts[0]

  let content = `<strong style="color:${alert.level === 'high' ? '#ef4444' : '#fbbf24'}">${alert.title}</strong><br><br>`
  content += `<strong>风险等级：</strong>${alert.level === 'high' ? '高风险' : '中风险'}<br>`
  content += `<strong>预警时间：</strong>${alert.time}（${alert.timeAgo}）<br><br>`
  content += `<strong>详细说明：</strong><br>${alert.message}<br><br>`
  content += `<strong>建议措施：</strong><br>• 立即关注相关政策变化<br>• 评估对现有业务的影响<br>• 制定应对预案并跟踪落实`

  if (alert.status === 'unread') {
    alert.status = 'read'
  }

  return {
    content,
    actions: [
      { label: '查看相关文档', action: 'filter', target: alert.level === 'high' ? '高' : '中' },
      { label: '全部预警', action: 'query', target: '风险预警' }
    ]
  }
}

const sendMessage = () => {
  const text = inputText.value.trim()
  if (!text) return

  // 添加用户消息
  messages.value.push({
    type: 'user',
    content: text
  })

  inputText.value = ''
  scrollToBottom()

  // 模拟AI响应
  isTyping.value = true

  setTimeout(() => {
    isTyping.value = false

    // 特殊处理风险预警查询
    if (text.includes('风险详情') || text.includes('详情')) {
      const detail = generateRiskDetailContent()
      messages.value.push({
        type: 'bot',
        content: detail.content,
        actions: detail.actions
      })
      scrollToBottom()
      return
    }

    // 查找匹配的答案
    let response = null
    for (const key in qaDatabase) {
      if (text.includes(key) || key.includes(text)) {
        response = qaDatabase[key]
        break
      }
    }

    // 处理风险预警动态内容
    if (response && response.isRiskAlert) {
      response = generateRiskAlertContent()
    }

    // 默认回复
    if (!response) {
      response = {
        content: `感谢您的提问！关于"<strong>${text}</strong>"，我正在为您整理相关信息。<br><br>
        您可以尝试以下方式获取帮助：<br><br>
        • 点击<strong>功能介绍</strong>了解系统核心功能<br><br>
        • 点击<strong>操作指引</strong>获取使用教程<br><br>
        • 输入<strong>风险预警</strong>查看最新预警信息<br><br>
        • 直接访问<strong>文档库</strong>或<strong>数据分析</strong>页面<br><br>
        如有其他问题，请继续提问！`,
        actions: [
          { label: '功能介绍', action: 'query', target: '功能介绍' },
          { label: '风险预警', action: 'query', target: '风险预警' },
          { label: '前往首页', action: 'navigate', target: '/' }
        ]
      }
    }

    messages.value.push({
      type: 'bot',
      content: response.content,
      actions: response.actions
    })

    scrollToBottom()

    if (!isOpen.value) {
      unreadCount.value++
    }
  }, 800 + Math.random() * 400)
}

const handleAction = (action) => {
  if (action.action === 'navigate') {
    window.location.href = action.target
  } else if (action.action === 'query') {
    handleQuickQuestion(action.target)
  } else if (action.action === 'filter') {
    window.location.href = `/library?risk=${action.target}`
  }
}

// 监听消息变化，自动滚动
watch(messages, () => {
  scrollToBottom()
}, { deep: true })

onMounted(() => {
  // 初始化时检测未读风险预警，主动推送
  setTimeout(() => {
    const unread = riskAlerts.value.filter(a => a.status === 'unread')
    if (unread.length > 0) {
      // 主动推送预警消息到对话中
      const firstAlert = unread[0]
      const levelColor = firstAlert.level === 'high' ? '#ef4444' : '#fbbf24'
      const levelText = firstAlert.level === 'high' ? '高风险' : '中风险'

      messages.value.push({
        type: 'bot',
        content: `<strong style="color:${levelColor}">⚠️ ${levelText}预警</strong><br><br>
        <strong>${firstAlert.title}</strong><br>
        ${firstAlert.description}<br><br>
        您共有 <strong style="color:#ef4444">${unread.length}</strong> 条未读预警，点击"查看全部"了解详情。`,
        actions: [
          { label: '查看全部', action: 'query', target: '风险预警' },
          { label: '查看详情', action: 'query', target: '风险详情' }
        ],
        isRiskPush: true
      })

      if (!isOpen.value) {
        unreadCount.value = unread.length
      }
    } else {
      // 无预警时显示普通欢迎提示
      if (!isOpen.value) {
        unreadCount.value = 1
      }
    }
  }, 3000)
})
</script>

<style scoped>
.ai-assistant-wrapper {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
}

/* 触发按钮 */
.ai-trigger-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: none;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.9), rgba(184, 134, 11, 0.9));
  color: var(--color-bg);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
  box-shadow: 0 4px 20px rgba(201, 162, 39, 0.4);
  position: relative;
}

.ai-trigger-btn:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 8px 30px rgba(201, 162, 39, 0.5);
}

.ai-trigger-btn.active {
  background: linear-gradient(135deg, rgba(26, 26, 26, 0.95), rgba(36, 36, 36, 0.95));
  color: var(--color-primary);
  border: 1px solid rgba(201, 162, 39, 0.3);
}

.ai-icon {
  width: 20px;
  height: 20px;
}

.ai-icon svg {
  width: 100%;
  height: 100%;
}

.unread-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ef4444;
  color: white;
  font-size: 11px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: badge-pulse 2s ease-in-out infinite;
}

@keyframes badge-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

/* AI面板 */
.ai-panel {
  position: absolute;
  bottom: 60px;
  right: 0;
  width: 380px;
  max-height: 520px;
  border-radius: var(--radius-xl);
  background: rgba(26, 26, 26, 0.98);
  border: 1px solid rgba(201, 162, 39, 0.2);
  backdrop-filter: blur(20px);
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 面板头部 */
.ai-panel-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: rgba(201, 162, 39, 0.08);
  border-bottom: 1px solid rgba(201, 162, 39, 0.1);
}

.ai-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.3), rgba(184, 134, 11, 0.2));
  display: flex;
  align-items: center;
  justify-content: center;
}

.ai-avatar svg {
  width: 24px;
  height: 24px;
  color: var(--color-primary);
}

.ai-info {
  flex: 1;
}

.ai-name {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-primary);
}

.ai-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  animation: status-blink 2s ease-in-out infinite;
}

@keyframes status-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.ai-close-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ai-close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-text-light);
}

.ai-close-btn svg {
  width: 18px;
  height: 18px;
}

/* 消息区域 */
.ai-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ai-message {
  display: flex;
  gap: 10px;
  max-width: 90%;
}

.ai-bot {
  align-self: flex-start;
}

.ai-user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.message-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.2), rgba(184, 134, 11, 0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.message-avatar svg {
  width: 18px;
  height: 18px;
  color: var(--color-primary);
}

.user-avatar {
  background: rgba(201, 162, 39, 0.3);
}

.user-avatar svg {
  color: var(--color-bg);
}

.message-content {
  padding: 12px 16px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
  font-size: 14px;
  line-height: 1.6;
}

.ai-user .message-content {
  background: rgba(201, 162, 39, 0.15);
  color: var(--color-text-light);
}

.message-content p {
  margin: 0 0 8px;
}

.message-content p:last-child {
  margin-bottom: 0;
}

.message-content strong {
  color: var(--color-primary);
}

.message-content ul {
  margin: 8px 0;
  padding-left: 0;
  list-style: none;
}

.feature-list li {
  padding: 8px 12px;
  margin: 4px 0;
  border-radius: var(--radius-md);
  background: rgba(201, 162, 39, 0.08);
  color: var(--color-primary);
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

.feature-list li:hover {
  background: rgba(201, 162, 39, 0.15);
  transform: translateX(4px);
}

.risk-badge {
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
  font-size: 11px;
  font-weight: 700;
}

/* 消息操作按钮 */
.message-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.action-btn {
  padding: 8px 16px;
  border: 1px solid rgba(201, 162, 39, 0.3);
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  background: rgba(201, 162, 39, 0.1);
  border-color: rgba(201, 162, 39, 0.5);
}

/* 加载动画 */
.message-content.typing {
  display: flex;
  gap: 4px;
  padding: 16px;
}

.typing-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);
  animation: typing-bounce 1.4s ease-in-out infinite;
}

.typing-dot:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing-bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-8px); }
}

/* 快捷操作区 */
.ai-quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid rgba(201, 162, 39, 0.1);
}

.quick-btn {
  padding: 6px 12px;
  border: none;
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.08);
  color: var(--color-text-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.quick-btn:hover {
  background: rgba(201, 162, 39, 0.15);
  color: var(--color-primary);
}

/* 输入区域 */
.ai-input-area {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid rgba(201, 162, 39, 0.1);
  background: rgba(26, 26, 26, 0.5);
}

.ai-input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
}

.ai-input:focus {
  border-color: rgba(201, 162, 39, 0.4);
  background: rgba(255, 255, 255, 0.08);
}

.ai-input::placeholder {
  color: var(--color-text-muted);
}

.ai-send-btn {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.9), rgba(184, 134, 11, 0.9));
  color: var(--color-bg);
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ai-send-btn:hover:not(:disabled) {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(201, 162, 39, 0.4);
}

.ai-send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ai-send-btn svg {
  width: 18px;
  height: 18px;
}

/* 面板动画 */
.ai-panel-enter-active,
.ai-panel-leave-active {
  transition: all 0.3s var(--ease-premium);
}

.ai-panel-enter-from,
.ai-panel-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

/* 响应式 */
@media (max-width: 480px) {
  .ai-assistant-wrapper {
    bottom: 16px;
    right: 16px;
  }

  .ai-panel {
    width: calc(100vw - 32px);
    max-width: 380px;
    right: 0;
  }

  .ai-label {
    display: none;
  }

  .ai-trigger-btn {
    padding: 12px;
    border-radius: 50%;
  }
}
</style>