<template>
  <main class="policy-tracker-page">
    <div class="tracker-shell">
      <div class="tracker-header">
        <h1>政策追踪订阅</h1>
        <p>订阅关心的政策关键词，系统自动追踪最新政策动态，第一时间获取相关更新通知</p>
      </div>

      <!-- Toast提示 -->
      <Transition name="toast">
        <div v-if="showToast" class="toast-notification" :class="toastType">
          {{ toastMessage }}
        </div>
      </Transition>

      <!-- 添加订阅 -->
      <div class="subscription-form">
        <div class="form-group">
          <label>关键词</label>
          <div class="input-with-suggestions">
            <input 
              v-model="newKeyword"
              type="text"
              placeholder="输入要订阅的关键词，如：环保法规、矿业权..."
              @keydown.enter="addSubscription"
              @input="showSuggestions = true"
            />
            <Transition name="fade">
              <div v-if="showSuggestions && filteredSuggestions.length > 0" class="keyword-suggestions">
                <button
                  v-for="suggestion in filteredSuggestions"
                  :key="suggestion"
                  class="suggestion-item"
                  @click="selectSuggestion(suggestion)"
                >
                  {{ suggestion }}
                </button>
              </div>
            </Transition>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label>通知方式</label>
            <div class="notification-options">
              <button
                v-for="option in notificationOptions"
                :key="option.value"
                class="option-btn"
                :class="{ active: notificationType === option.value }"
                @click="notificationType = option.value"
              >
                <span class="option-icon">{{ option.icon }}</span>
                {{ option.label }}
              </button>
            </div>
          </div>
          
          <div class="form-group">
            <label>通知频率</label>
            <div class="frequency-options">
              <button
                v-for="freq in frequencyOptions"
                :key="freq.value"
                class="freq-btn"
                :class="{ active: frequency === freq.value }"
                @click="frequency = freq.value"
              >
                {{ freq.label }}
              </button>
            </div>
          </div>
        </div>
        
        <button class="subscribe-btn" @click="addSubscription" :disabled="!newKeyword.trim()">
          <span class="btn-icon">+</span>
          添加订阅
        </button>
      </div>

      <!-- 订阅统计 -->
      <div class="subscription-stats">
        <div class="stat-card">
          <div class="stat-icon">📌</div>
          <div class="stat-info">
            <span class="stat-value">{{ subscriptions.length }}</span>
            <span class="stat-label">订阅总数</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon active">🔔</div>
          <div class="stat-info">
            <span class="stat-value">{{ activeSubscriptions }}</span>
            <span class="stat-label">有效订阅</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon updates">📰</div>
          <div class="stat-info">
            <span class="stat-value">{{ totalUpdates }}</span>
            <span class="stat-label">政策更新</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon new">✨</div>
          <div class="stat-info">
            <span class="stat-value">{{ newUpdates }}</span>
            <span class="stat-label">本周新增</span>
          </div>
        </div>
      </div>

      <!-- 订阅列表 -->
      <div class="subscriptions-section">
        <div class="section-header">
          <h2>我的订阅</h2>
          <div class="section-actions">
            <div class="search-box">
              <span class="search-icon">🔍</span>
              <input 
                v-model="searchQuery" 
                type="text" 
                placeholder="搜索订阅关键词..."
                class="search-input"
              />
            </div>
            <button class="action-btn" @click="exportSubscriptions">
              <span>📤</span> 导出订阅
            </button>
            <button class="action-btn danger" @click="clearAll" v-if="subscriptions.length > 0">
              <span>🗑️</span> 清空全部
            </button>
          </div>
        </div>

        <!-- 批量操作栏 -->
        <div v-if="selectedIds.length > 0" class="batch-bar">
          <span>已选择 {{ selectedIds.length }} 项</span>
          <button class="batch-btn" @click="batchToggle">
            {{ allSelectedActive ? '暂停全部' : '启用全部' }}
          </button>
          <button class="batch-btn danger" @click="batchDelete">删除选中</button>
          <button class="batch-btn" @click="selectedIds = []">取消选择</button>
        </div>

        <div class="subscriptions-grid">
          <div
            v-for="sub in filteredSubscriptions"
            :key="sub.id"
            class="subscription-card"
            :class="{ paused: !sub.active, selected: selectedIds.includes(sub.id) }"
            @click="toggleSelect(sub.id)"
          >
            <div class="card-header">
              <div class="select-checkbox">
                <span v-if="selectedIds.includes(sub.id)">✓</span>
              </div>
              <div class="keyword-tag" :style="{ background: sub.color }">
                {{ sub.keyword }}
              </div>
              <div class="card-actions">
                <button
                  class="toggle-btn"
                  :class="{ active: sub.active }"
                  @click.stop="toggleSubscription(sub)"
                  :title="sub.active ? '暂停订阅' : '启用订阅'"
                >
                  {{ sub.active ? '🔔' : '🔕' }}
                </button>
                <button class="delete-btn" @click.stop="removeSubscription(sub.id)" title="删除订阅">
                  ✕
                </button>
              </div>
            </div>
            
            <div class="card-meta">
              <span class="meta-item">
                <span class="meta-icon">📅</span>
                {{ formatDate(sub.createdAt) }}
              </span>
              <span class="meta-item">
                <span class="meta-icon">{{ getFrequencyIcon(sub.frequency) }}</span>
                {{ getFrequencyLabel(sub.frequency) }}
              </span>
              <span class="meta-item">
                <span class="meta-icon">{{ getNotificationIcon(sub.notificationType) }}</span>
                {{ getNotificationLabel(sub.notificationType) }}
              </span>
            </div>
            
            <div class="card-stats">
              <div class="mini-stat">
                <span class="mini-value">{{ sub.updateCount }}</span>
                <span class="mini-label">更新</span>
              </div>
              <div class="mini-stat">
                <span class="mini-value">{{ sub.documentCount }}</span>
                <span class="mini-label">文献</span>
              </div>
              <div class="mini-stat">
                <span class="mini-value">{{ sub.alertCount }}</span>
                <span class="mini-label">预警</span>
              </div>
            </div>
            
            <div class="card-actions-bottom">
              <button class="view-btn" @click.stop="viewUpdates(sub)">查看更新</button>
              <button class="edit-btn" @click.stop="openEditModal(sub)">编辑</button>
            </div>
          </div>
        </div>

        <div v-if="subscriptions.length === 0" class="empty-state">
          <div class="empty-icon">📭</div>
          <h3>暂无订阅</h3>
          <p>添加关键词订阅，系统将自动追踪相关政策更新</p>
          <button class="empty-action" @click="focusInput">立即添加</button>
        </div>
      </div>

      <!-- 最新政策更新 -->
      <div class="updates-section">
        <div class="section-header">
          <h2>最新政策更新</h2>
          <div class="time-filter">
            <button
              v-for="period in timePeriods"
              :key="period.value"
              class="period-btn"
              :class="{ active: selectedPeriod === period.value }"
              @click="selectedPeriod = period.value"
            >
              {{ period.label }}
            </button>
          </div>
        </div>

        <!-- 独立滚动容器【新增】 -->
        <div 
          class="scroll-container"
          ref="scrollBoxRef"
          @wheel.prevent="handleWheelScroll"
          @touchstart="touchStart"
          @touchmove="touchMove"
          @touchend="touchEnd"
          @mousedown="mouseDown"
          @mousemove="mouseMove"
          @mouseup="mouseUp"
          @mouseleave="mouseUp"
        >
          <div class="updates-timeline" ref="listWrapRef">
            <div
              v-for="update in filteredUpdates"
              :key="update.id"
              class="update-card"
            >
              <div class="update-indicator">
                <span class="indicator-dot" :style="{ background: update.color }"></span>
                <span class="indicator-line"></span>
              </div>
              
              <div class="update-content">
                <div class="update-header">
                  <span class="update-source">{{ update.source }}</span>
                  <span class="update-time">{{ update.timeAgo }}</span>
                </div>
                <h4 class="update-title">{{ update.title }}</h4>
                <p class="update-summary">{{ update.summary }}</p>
                
                <div class="update-tags">
                  <span
                    v-for="keyword in update.keywords"
                    :key="keyword"
                    class="keyword-match"
                  >
                    {{ keyword }}
                  </span>
                </div>
                
                <div class="update-actions">
                  <button class="view-btn" @click="viewPolicy(update)">查看详情</button>
                  <button class="subscribe-match-btn" @click="subscribeKeyword(update.keywords[0])">
                    订阅
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 滚动分页指示器【新增】 -->
        <div class="scroll-indicator">
          <span class="page-text">当前 {{ currentPage }} / {{ totalPage }} 页</span>
          <div class="dot-group">
            <span 
              class="dot"
              v-for="(_, idx) in totalPage"
              :key="idx"
              :class="{ active: idx === currentPage - 1 }"
              @click="scrollToPage(idx)"
            ></span>
          </div>
        </div>
      </div>

      <!-- 推荐订阅 -->
      <div class="recommendations-section">
        <h2>热门政策主题</h2>
        <div class="recommendations-grid">
          <div
            v-for="rec in recommendations"
            :key="rec.keyword"
            class="recommendation-card"
            @click="quickSubscribe(rec)"
          >
            <div class="rec-icon" :style="{ background: rec.color }">{{ rec.icon }}</div>
            <div class="rec-content">
              <h4>{{ rec.keyword }}</h4>
              <p>{{ rec.description }}</p>
              <span class="rec-stat">{{ rec.subscriberCount }} 人订阅</span>
            </div>
            <button class="add-btn">+</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 编辑弹窗 -->
    <Transition name="modal">
      <div v-if="showEditModal" class="modal-overlay" @click="closeEditModal">
        <div class="modal-content" @click.stop>
          <div class="modal-header">
            <h3>{{ editingSub ? '编辑订阅' : '添加订阅' }}</h3>
            <button class="modal-close" @click="closeEditModal">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label>关键词</label>
              <input 
                v-model="editKeyword" 
                type="text" 
                class="modal-input"
                :disabled="!!editingSub"
                placeholder="输入关键词"
              />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>通知方式</label>
                <div class="notification-options">
                  <button
                    v-for="option in notificationOptions"
                    :key="option.value"
                    class="option-btn"
                    :class="{ active: editNotificationType === option.value }"
                    @click="editNotificationType = option.value"
                  >
                    <span class="option-icon">{{ option.icon }}</span>
                    {{ option.label }}
                  </button>
                </div>
              </div>
              <div class="form-group">
                <label>通知频率</label>
                <div class="frequency-options">
                  <button
                    v-for="freq in frequencyOptions"
                    :key="freq.value"
                    class="freq-btn"
                    :class="{ active: editFrequency === freq.value }"
                    @click="editFrequency = freq.value"
                  >
                    {{ freq.label }}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="modal-btn cancel" @click="closeEditModal">取消</button>
            <button class="modal-btn confirm" @click="saveEdit" :disabled="!editKeyword.trim()">保存</button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 详情弹窗 -->
    <Transition name="modal">
      <div v-if="showDetailModal" class="modal-overlay" @click="closeDetailModal">
        <div class="modal-content detail-modal" @click.stop>
          <div class="modal-header">
            <h3>{{ detailSub?.keyword }} - 订阅详情</h3>
            <button class="modal-close" @click="closeDetailModal">✕</button>
          </div>
          <div class="modal-body">
            <div class="detail-info">
              <div class="detail-row">
                <span class="detail-label">订阅状态</span>
                <span class="detail-value" :class="detailSub?.active ? 'active' : 'paused'">
                  {{ detailSub?.active ? '已启用' : '已暂停' }}
                </span>
              </div>
              <div class="detail-row">
                <span class="detail-label">创建时间</span>
                <span class="detail-value">{{ formatDateTime(detailSub?.createdAt) }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">通知方式</span>
                <span class="detail-value">{{ getNotificationLabel(detailSub?.notificationType) }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">通知频率</span>
                <span class="detail-value">{{ getFrequencyLabel(detailSub?.frequency) }}</span>
              </div>
            </div>
            
            <div class="detail-stats">
              <h4>统计数据</h4>
              <div class="stats-grid">
                <div class="detail-stat-card">
                  <span class="stat-number">{{ detailSub?.updateCount }}</span>
                  <span class="stat-text">政策更新</span>
                </div>
                <div class="detail-stat-card">
                  <span class="stat-number">{{ detailSub?.documentCount }}</span>
                  <span class="stat-text">关联文献</span>
                </div>
                <div class="detail-stat-card">
                  <span class="stat-number">{{ detailSub?.alertCount }}</span>
                  <span class="stat-text">风险预警</span>
                </div>
              </div>
            </div>
            
            <div class="detail-actions">
              <h4>快速操作</h4>
              <button class="detail-action-btn" @click="toggleSubscription(detailSub)">
                {{ detailSub?.active ? '暂停订阅' : '启用订阅' }}
              </button>
              <button class="detail-action-btn" @click="viewUpdates(detailSub)">查看更新</button>
              <button class="detail-action-btn" @click="openEditModal(detailSub)">编辑设置</button>
            </div>
          </div>
          <div class="modal-footer">
            <button class="modal-btn cancel" @click="closeDetailModal">关闭</button>
          </div>
        </div>
      </div>
    </Transition>

    <LibraryFooter />
  </main>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import LibraryFooter from '../components/library/LibraryFooter.vue'

// 关键词建议
const keywordSuggestions = [
  '环保法规', '矿业权', '安全生产', '税收优惠', '自贸港政策',
  'ESG披露', '数据合规', '跨境结算', '土地政策', '能源管理',
  '碳排放', '水资源保护', '矿山复垦', '尾矿处理', '安全评估'
]

const newKeyword = ref('')
const showSuggestions = ref(false)
const notificationType = ref('system')
const frequency = ref('realtime')
const searchQuery = ref('')
const selectedIds = ref([])

const showEditModal = ref(false)
const editingSub = ref(null)
const editKeyword = ref('')
const editNotificationType = ref('system')
const editFrequency = ref('realtime')

const showDetailModal = ref(false)
const detailSub = ref(null)

const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success')

const notificationOptions = [
  { label: '系统通知', value: 'system', icon: '💻' },
  { label: '邮件通知', value: 'email', icon: '📧' },
  { label: '短信通知', value: 'sms', icon: '📱' }
]

const frequencyOptions = [
  { label: '实时', value: 'realtime' },
  { label: '每日', value: 'daily' },
  { label: '每周', value: 'weekly' }
]

const timePeriods = [
  { label: '今天', value: 'today' },
  { label: '本周', value: 'week' },
  { label: '本月', value: 'month' },
  { label: '全部', value: 'all' }
]

const selectedPeriod = ref('week')

const filteredSuggestions = computed(() => {
  if (!newKeyword.value) return []
  return keywordSuggestions.filter(k =>
    k.includes(newKeyword.value) && !subscriptions.value.some(s => s.keyword === k)
  ).slice(0, 5)
})

const subscriptions = ref([])

const recommendations = ref([
  { keyword: '环保法规', description: '最新环境保护法律法规动态', icon: '🌿', color: 'rgba(16, 185, 129, 0.2)', subscriberCount: 128 },
  { keyword: '矿业权改革', description: '矿业权出让、转让政策变化', icon: '⛏️', color: 'rgba(96, 165, 250, 0.2)', subscriberCount: 95 },
  { keyword: '安全生产', description: '矿山安全生产标准更新', icon: '⚠️', color: 'rgba(239, 68, 68, 0.2)', subscriberCount: 156 },
  { keyword: '税收优惠', description: '海南自贸港税收优惠政策', icon: '💰', color: 'rgba(251, 191, 36, 0.2)', subscriberCount: 203 },
  { keyword: 'ESG披露', description: '环境、社会和治理信息披露', icon: '📊', color: 'rgba(201, 162, 39, 0.2)', subscriberCount: 87 },
  { keyword: '数据跨境', description: '数据出境安全评估要求', icon: '🌐', color: 'rgba(139, 92, 246, 0.2)', subscriberCount: 64 }
])

const policyUpdates = ref([
  {
    id: 1,
    title: '《矿产资源法实施条例》修订草案发布',
    summary: '自然资源部发布矿产资源法实施条例修订草案，涉及矿业权出让方式、开采许可程序等重大调整。',
    source: '自然资源部',
    timeAgo: '2小时前',
    keywords: ['矿业权', '矿产资源法'],
    color: '#60a5fa'
  },
  {
    id: 2,
    title: '海南省发布2026年生态环境保护工作要点',
    summary: '海南省生态环境厅发布年度环保工作要点，明确矿山生态修复、废水排放等具体要求。',
    source: '海南省生态环境厅',
    timeAgo: '5小时前',
    keywords: ['环保法规', '自贸港政策'],
    color: '#10b981'
  },
  {
    id: 3,
    title: '矿山安全生产标准化管理办法修订',
    summary: '应急管理部修订矿山安全生产标准化评审标准，新增双重预防机制考核指标。',
    source: '应急管理部',
    timeAgo: '1天前',
    keywords: ['安全生产'],
    color: '#ef4444'
  },
  {
    id: 4,
    title: '海南自贸港企业所得税优惠目录扩展',
    summary: '财政部扩展海南自贸港企业所得税优惠目录，矿业勘探服务纳入15%优惠范围。',
    source: '财政部',
    timeAgo: '2天前',
    keywords: ['税收优惠', '自贸港政策'],
    color: '#fbbf24'
  },
  {
    id: 5,
    title: '上市公司可持续发展信息披露指引发布',
    summary: '证监会发布可持续发展信息披露指引，要求上市公司加强ESG信息强制性披露。',
    source: '中国证监会',
    timeAgo: '3天前',
    keywords: ['ESG披露'],
    color: '#c9a227'
  },
  {
    id: 6,
    title: '矿山生态修复基金管理办法征求意见',
    summary: '生态环境部就矿山生态修复基金管理办法公开征求意见，明确基金计提和使用标准。',
    source: '生态环境部',
    timeAgo: '4天前',
    keywords: ['矿山复垦', '环保法规'],
    color: '#10b981'
  },
  {
    id: 7,
    title: '矿产资源储量评审备案管理办法更新',
    summary: '自然资源部更新储量评审备案管理要求，简化中小型矿山评审程序。',
    source: '自然资源部',
    timeAgo: '5天前',
    keywords: ['矿业权', '矿产资源法'],
    color: '#60a5fa'
  },
  {
    id: 8,
    title: '尾矿库安全监督管理规定修订',
    summary: '应急管理部修订尾矿库安全监管规定，强化在线监测和汛期安全防范要求。',
    source: '应急管理部',
    timeAgo: '6天前',
    keywords: ['尾矿处理', '安全生产'],
    color: '#ef4444'
  },
  {
    id: 9,
    title: '海南自贸港数据跨境流动试点扩围',
    summary: '海南省扩展数据跨境流动试点范围，新增矿业数据传输便利化政策。',
    source: '海南省发改委',
    timeAgo: '1周前',
    keywords: ['数据跨境', '自贸港政策'],
    color: '#8b5cf6'
  },
  {
    id: 10,
    title: '矿山建设项目安全设施设计审查规范',
    summary: '应急管理部发布安全设施设计审查规范，明确地下矿山和露天矿山差异化要求。',
    source: '应急管理部',
    timeAgo: '1周前',
    keywords: ['安全生产', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 11,
    title: '矿产资源节约与综合利用鼓励政策',
    summary: '工信部发布矿产资源综合利用激励政策，对低品位矿利用给予税收优惠。',
    source: '工信部',
    timeAgo: '1周前',
    keywords: ['税收优惠', '矿业权'],
    color: '#fbbf24'
  },
  {
    id: 12,
    title: '海洋矿产资源勘探开发管理规定发布',
    summary: '自然资源部发布深海采矿管理规定，明确海洋矿产资源勘查开发许可程序。',
    source: '自然资源部',
    timeAgo: '2周前',
    keywords: ['矿业权', '水资源保护'],
    color: '#60a5fa'
  },
  {
    id: 13,
    title: '矿山地质环境保护与土地复垦方案编制规范',
    summary: '自然资源部更新复垦方案编制技术要求，强化生态修复验收标准。',
    source: '自然资源部',
    timeAgo: '2周前',
    keywords: ['矿山复垦', '环保法规'],
    color: '#10b981'
  },
  {
    id: 14,
    title: '矿业权出让收益征收管理暂行办法',
    summary: '财政部完善矿业权出让收益征收机制，调整砂石土类矿种征收标准。',
    source: '财政部',
    timeAgo: '2周前',
    keywords: ['矿业权', '土地政策'],
    color: '#fbbf24'
  },
  {
    id: 15,
    title: '高危行业安全生产责任保险实施办法',
    summary: '应急管理部推行安全生产责任保险，矿山企业强制投保范围扩大。',
    source: '应急管理部',
    timeAgo: '2周前',
    keywords: ['安全生产', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 16,
    title: '矿产资源规划编制技术规程修订',
    summary: '自然资源部修订规划编制规程，优化矿产资源开发布局和总量调控。',
    source: '自然资源部',
    timeAgo: '3周前',
    keywords: ['矿业权', '矿产资源法'],
    color: '#60a5fa'
  },
  {
    id: 17,
    title: '碳排放权交易管理暂行条例发布',
    summary: '国务院发布碳排放权交易条例，涉矿企业碳排放核算要求更加严格。',
    source: '国务院',
    timeAgo: '3周前',
    keywords: ['碳排放', '环保法规'],
    color: '#10b981'
  },
  {
    id: 18,
    title: '水资源论证管理办法修订',
    summary: '水利部修订水资源论证管理办法，矿山取水许可审批程序简化。',
    source: '水利部',
    timeAgo: '3周前',
    keywords: ['水资源保护', '能源管理'],
    color: '#60a5fa'
  },
  {
    id: 19,
    title: '矿业权信息公示公开管理办法',
    summary: '自然资源部完善矿业权信息公开制度，强化社会监督和信用管理。',
    source: '自然资源部',
    timeAgo: '1月前',
    keywords: ['矿业权', '数据合规'],
    color: '#60a5fa'
  },
  {
    id: 20,
    title: '危险化学品安全生产许可证管理办法',
    summary: '应急管理部更新危化品许可证管理，矿区危化品仓储安全标准提高。',
    source: '应急管理部',
    timeAgo: '1月前',
    keywords: ['安全生产', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 21,
    title: '土地使用权出让收入征收使用管理办法',
    summary: '财政部规范土地使用权出让收入管理，采矿用地出让收益分配调整。',
    source: '财政部',
    timeAgo: '1月前',
    keywords: ['土地政策', '税收优惠'],
    color: '#fbbf24'
  },
  {
    id: 22,
    title: '绿色矿山建设规范发布实施',
    summary: '自然资源部发布绿色矿山建设国家标准，明确矿区生态修复考核指标。',
    source: '自然资源部',
    timeAgo: '1月前',
    keywords: ['矿山复垦', '环保法规', 'ESG披露'],
    color: '#10b981'
  },
  {
    id: 23,
    title: '矿业权评估机构监督管理规定',
    summary: '自然资源部加强评估机构监管，建立评估质量抽查和惩戒机制。',
    source: '自然资源部',
    timeAgo: '1月前',
    keywords: ['矿业权', '数据合规'],
    color: '#60a5fa'
  },
  {
    id: 24,
    title: '矿山特种作业人员安全技术培训考核办法',
    summary: '应急管理部规范特种作业培训，矿山爆破和通风作业要求提高。',
    source: '应急管理部',
    timeAgo: '1月前',
    keywords: ['安全生产', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 25,
    title: '环境保护税征收管理办法',
    summary: '税务总局完善环境保护税征管，矿山废水和固体废物排放税负调整。',
    source: '税务总局',
    timeAgo: '1月前',
    keywords: ['税收优惠', '环保法规', '水资源保护'],
    color: '#fbbf24'
  },
  {
    id: 26,
    title: '能源消费总量控制实施方案',
    summary: '发改委下达能源消费双控目标，矿业企业能耗考核指标更加严格。',
    source: '发改委',
    timeAgo: '1月前',
    keywords: ['能源管理', '碳排放'],
    color: '#8b5cf6'
  },
  {
    id: 27,
    title: '矿产资源开发利用水平评估办法',
    summary: '自然资源部建立开发利用水平评估制度，推广先进适用技术。',
    source: '自然资源部',
    timeAgo: '2月前',
    keywords: ['矿业权', '能源管理'],
    color: '#60a5fa'
  },
  {
    id: 28,
    title: '尾矿综合利用产品增值税即征即退政策',
    summary: '财政部延续尾矿综合利用税收优惠，废石和废渣利用产品享受退税。',
    source: '财政部',
    timeAgo: '2月前',
    keywords: ['税收优惠', '尾矿处理'],
    color: '#fbbf24'
  },
  {
    id: 29,
    title: '矿山粉尘危害防治工作规范',
    summary: '国家卫健委发布粉尘防治规范，矿山职业健康监护要求更加细化。',
    source: '国家卫健委',
    timeAgo: '2月前',
    keywords: ['安全生产', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 30,
    title: '矿业权出让网上交易规则',
    summary: '自然资源部推行矿业权网上出让，竞买人资格审核流程优化。',
    source: '自然资源部',
    timeAgo: '2月前',
    keywords: ['矿业权', '数据跨境'],
    color: '#60a5fa'
  },
  {
    id: 31,
    title: '矿山环境恢复治理基金计提使用办法',
    summary: '财政部完善矿山环境治理基金制度，明确基金计提比例和使用范围。',
    source: '财政部',
    timeAgo: '2月前',
    keywords: ['矿山复垦', '环保法规'],
    color: '#10b981'
  },
  {
    id: 32,
    title: '上市公司环境信息披露格式准则',
    summary: '证监会修订环境信息披露准则，矿业上市公司需披露污染物排放数据。',
    source: '中国证监会',
    timeAgo: '2月前',
    keywords: ['ESG披露', '环保法规'],
    color: '#c9a227'
  },
  {
    id: 33,
    title: '矿产资源储量统计管理办法',
    summary: '自然资源部规范储量统计工作，建立储量动态监测和信息共享机制。',
    source: '自然资源部',
    timeAgo: '2月前',
    keywords: ['矿业权', '数据合规'],
    color: '#60a5fa'
  },
  {
    id: 34,
    title: '生产安全事故应急救援条例',
    summary: '国务院完善应急救援制度，矿山事故应急救援预案要求更加具体。',
    source: '国务院',
    timeAgo: '2月前',
    keywords: ['安全生产', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 35,
    title: '土地复垦质量控制标准修订',
    summary: '自然资源部更新复垦质量标准，土壤重构和植被恢复要求更加严格。',
    source: '自然资源部',
    timeAgo: '3月前',
    keywords: ['矿山复垦', '土地政策'],
    color: '#10b981'
  },
  {
    id: 36,
    title: '矿业权抵押备案登记管理办法',
    summary: '自然资源部完善矿业权抵押制度，明确抵押登记程序和注销条件。',
    source: '自然资源部',
    timeAgo: '3月前',
    keywords: ['矿业权', '数据合规'],
    color: '#60a5fa'
  },
  {
    id: 37,
    title: '用能权交易试点方案扩展',
    summary: '发改委扩展用能权交易试点，高耗能矿山企业纳入交易范围。',
    source: '发改委',
    timeAgo: '3月前',
    keywords: ['能源管理', '碳排放'],
    color: '#8b5cf6'
  },
  {
    id: 38,
    title: '矿山隐蔽致灾因素普查规范',
    summary: '应急管理部发布致灾因素普查规范，水害和火灾隐患排查要求提高。',
    source: '应急管理部',
    timeAgo: '3月前',
    keywords: ['安全生产', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 39,
    title: '矿产资源节约与综合利用专项管理办法',
    summary: '自然资源部设立综合利用专项资金，支持低品位矿和共伴生矿利用项目。',
    source: '自然资源部',
    timeAgo: '3月前',
    keywords: ['矿业权', '能源管理'],
    color: '#fbbf24'
  },
  {
    id: 40,
    title: '企业环境信用评价管理办法',
    summary: '生态环境部完善信用评价制度，矿山企业环保信用等级直接影响融资。',
    source: '生态环境部',
    timeAgo: '3月前',
    keywords: ['ESG披露', '环保法规'],
    color: '#10b981'
  },
  {
    id: 41,
    title: '矿业权市场主体信用监管办法',
    summary: '自然资源部建立信用监管机制，严重失信企业限制参与矿业权出让。',
    source: '自然资源部',
    timeAgo: '3月前',
    keywords: ['矿业权', '数据合规'],
    color: '#60a5fa'
  },
  {
    id: 42,
    title: '矿山在用设备检测检验管理办法',
    summary: '应急管理部规范设备检测制度，提升运输和通风设备检验频次。',
    source: '应急管理部',
    timeAgo: '3月前',
    keywords: ['安全生产', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 43,
    title: '海域使用权出让管理办法',
    summary: '自然资源部完善海域使用管理，海底采矿用地出让程序更加规范。',
    source: '自然资源部',
    timeAgo: '4月前',
    keywords: ['土地政策', '水资源保护'],
    color: '#60a5fa'
  },
  {
    id: 44,
    title: '一般工业固体废物贮存处置场管理规范',
    summary: '生态环境部发布固废处置场规范，尾矿库纳入一般固废管理范畴。',
    source: '生态环境部',
    timeAgo: '4月前',
    keywords: ['尾矿处理', '环保法规'],
    color: '#10b981'
  },
  {
    id: 45,
    title: '矿业权竞争出让程序规定',
    summary: '自然资源部规范竞争出让程序，招标拍卖挂牌方式和评审标准明确。',
    source: '自然资源部',
    timeAgo: '4月前',
    keywords: ['矿业权', '数据合规'],
    color: '#60a5fa'
  },
  {
    id: 46,
    title: '矿山救护队资质认定管理办法',
    summary: '应急管理部规范救护队资质，中型和小型矿山救护力量配置要求明确。',
    source: '应急管理部',
    timeAgo: '4月前',
    keywords: ['安全生产', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 47,
    title: '矿业权人勘查开采信息公示办法',
    summary: '自然资源部完善信息公示制度，矿产资源和环境恢复信息需按期公开。',
    source: '自然资源部',
    timeAgo: '4月前',
    keywords: ['矿业权', 'ESG披露'],
    color: '#60a5fa'
  },
  {
    id: 48,
    title: '矿产资源权益金制度改革实施方案',
    summary: '国务院推进权益金改革，出让收益和占用费征收比例调整。',
    source: '国务院',
    timeAgo: '4月前',
    keywords: ['矿业权', '税收优惠'],
    color: '#fbbf24'
  },
  {
    id: 49,
    title: '矿业秩序专项整顿行动方案',
    summary: '自然资源部开展秩序整顿，打击无证开采和越界开采违法行为。',
    source: '自然资源部',
    timeAgo: '5月前',
    keywords: ['矿业权', '安全评估'],
    color: '#ef4444'
  },
  {
    id: 50,
    title: '矿产资源开发利用统计调查制度',
    summary: '自然资源部完善统计制度，矿山产量和产值报送要求更加规范。',
    source: '自然资源部',
    timeAgo: '5月前',
    keywords: ['矿业权', '数据合规'],
    color: '#60a5fa'
  }
])

const filteredUpdates = computed(() => {
  return policyUpdates.value
})

const filteredSubscriptions = computed(() => {
  if (!searchQuery.value) return subscriptions.value
  const query = searchQuery.value.toLowerCase()
  return subscriptions.value.filter(s => 
    s.keyword.toLowerCase().includes(query)
  )
})

const allSelectedActive = computed(() => {
  return selectedIds.value.every(id => {
    const sub = subscriptions.value.find(s => s.id === id)
    return sub?.active
  })
})

const activeSubscriptions = computed(() => {
  return subscriptions.value.filter(s => s.active).length
})

const totalUpdates = computed(() => {
  return subscriptions.value.reduce((sum, s) => sum + s.updateCount, 0)
})

const newUpdates = computed(() => {
  return policyUpdates.value.length
})

const colors = ['#c9a227', '#60a5fa', '#10b981', '#ef4444', '#fbbf24', '#8b5cf6', '#ec4899']

const showToastMessage = (message, type = 'success') => {
  toastMessage.value = message
  toastType.value = type
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 3000)
}

const addSubscription = () => {
  if (!newKeyword.value.trim()) return
  
  const isDuplicate = subscriptions.value.some(s => s.keyword === newKeyword.value)
  if (isDuplicate) {
    showToastMessage('该关键词已订阅', 'error')
    return
  }

  const newSub = {
    id: Date.now(),
    keyword: newKeyword.value,
    notificationType: notificationType.value,
    frequency: frequency.value,
    active: true,
    createdAt: new Date().toISOString(),
    updateCount: Math.floor(Math.random() * 50),
    documentCount: Math.floor(Math.random() * 100),
    alertCount: Math.floor(Math.random() * 10),
    color: colors[subscriptions.value.length % colors.length]
  }
  
  subscriptions.value.unshift(newSub)
  saveSubscriptions()
  newKeyword.value = ''
  showSuggestions.value = false
  showToastMessage('订阅添加成功')
}

const selectSuggestion = (suggestion) => {
  newKeyword.value = suggestion
  showSuggestions.value = false
  addSubscription()
}

const removeSubscription = (id) => {
  subscriptions.value = subscriptions.value.filter(s => s.id !== id)
  saveSubscriptions()
  selectedIds.value = selectedIds.value.filter(i => i !== id)
  showToastMessage('订阅已删除', 'error')
}

const toggleSubscription = (sub) => {
  sub.active = !sub.active
  saveSubscriptions()
  showToastMessage(sub.active ? '订阅已启用' : '订阅已暂停')
}

const toggleSelect = (id) => {
  const index = selectedIds.value.indexOf(id)
  if (index > -1) {
    selectedIds.value.splice(index, 1)
  } else {
    selectedIds.value.push(id)
  }
}

const batchToggle = () => {
  subscriptions.value.forEach(sub => {
    if (selectedIds.value.includes(sub.id)) {
      sub.active = !allSelectedActive.value
    }
  })
  saveSubscriptions()
  showToastMessage(allSelectedActive.value ? '已暂停选中订阅' : '已启用选中订阅')
}

const batchDelete = () => {
  if (confirm(`确定要删除 ${selectedIds.value.length} 个订阅吗？`)) {
    subscriptions.value = subscriptions.value.filter(sub => !selectedIds.value.includes(sub.id))
    saveSubscriptions()
    selectedIds.value = []
    showToastMessage('选中订阅已删除', 'error')
  }
}

const openEditModal = (sub) => {
  editingSub.value = sub
  editKeyword.value = sub.keyword
  editNotificationType.value = sub.notificationType
  editFrequency.value = sub.frequency
  showEditModal.value = true
}

const closeEditModal = () => {
  showEditModal.value = false
  editingSub.value = null
  editKeyword.value = ''
}

const saveEdit = () => {
  if (!editKeyword.value.trim()) return
  
  if (editingSub.value) {
    editingSub.value.notificationType = editNotificationType.value
    editingSub.value.frequency = editFrequency.value
    showToastMessage('订阅设置已更新')
  } else {
    addSubscription()
  }
  
  closeEditModal()
}

const viewUpdates = (sub) => {
  detailSub.value = sub
  showDetailModal.value = true
}

const closeDetailModal = () => {
  showDetailModal.value = false
  detailSub.value = null
}

const viewPolicy = (update) => {
  showToastMessage(`正在查看政策详情: ${update.title}`)
}

const subscribeKeyword = (keyword) => {
  if (!subscriptions.value.some(s => s.keyword === keyword)) {
    const newSub = {
      id: Date.now(),
      keyword,
      notificationType: 'system',
      frequency: 'realtime',
      active: true,
      createdAt: new Date().toISOString(),
      updateCount: 0,
      documentCount: 0,
      alertCount: 0,
      color: colors[subscriptions.value.length % colors.length]
    }
    subscriptions.value.unshift(newSub)
    saveSubscriptions()
    showToastMessage(`已订阅: ${keyword}`)
  } else {
    showToastMessage('该关键词已订阅', 'error')
  }
}

const quickSubscribe = (rec) => {
  subscribeKeyword(rec.keyword)
}

const exportSubscriptions = () => {
  const data = subscriptions.value.map(s => s.keyword).join('\n')
  const blob = new Blob([data], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'policy-subscriptions.txt'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  showToastMessage('订阅列表已导出')
}

const clearAll = () => {
  if (confirm('确定要清空所有订阅吗？')) {
    subscriptions.value = []
    saveSubscriptions()
    selectedIds.value = []
    showToastMessage('所有订阅已清空', 'error')
  }
}

const focusInput = () => {
  document.querySelector('.subscription-form input')?.focus()
}

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return `${date.getMonth() + 1}/${date.getDate()}`
}

const getFrequencyIcon = (freq) => {
  const icons = { realtime: '⚡', daily: '📅', weekly: '📆' }
  return icons[freq] || '⚡'
}

const getFrequencyLabel = (freq) => {
  const labels = { realtime: '实时', daily: '每日', weekly: '每周' }
  return labels[freq] || '实时'
}

const getNotificationIcon = (type) => {
  const icons = { system: '💻', email: '📧', sms: '📱' }
  return icons[type] || '💻'
}

const getNotificationLabel = (type) => {
  const labels = { system: '系统通知', email: '邮件通知', sms: '短信通知' }
  return labels[type] || '系统通知'
}

const formatDateTime = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hour}:${minute}`
}

const saveSubscriptions = () => {
  localStorage.setItem('policySubscriptions', JSON.stringify(subscriptions.value))
}

const loadSubscriptions = () => {
  const saved = localStorage.getItem('policySubscriptions')
  if (saved) {
    subscriptions.value = JSON.parse(saved)
  }
}

onMounted(() => {
  loadSubscriptions()
  
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.input-with-suggestions')) {
      showSuggestions.value = false
    }
  })
})
// ========== 滚动分页逻辑 新增开始 ==========

const scrollBoxRef = ref(null)
const listWrapRef = ref(null)
// 每页固定显示5条政策卡片
const pageSize = 3
const currentPage = ref(1)
const totalPage = computed(() => {
  return Math.ceil(filteredUpdates.value.length / pageSize)
})

// 拖拽、触摸变量
let isDragging = false
let startY = 0
let startScrollTop = 0
let debounceTimer = null

// 滚轮翻页
const handleWheelScroll = (e) => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    if (e.deltaY > 15 && currentPage.value < totalPage.value) {
      currentPage.value++
    } else if (e.deltaY < -15 && currentPage.value > 1) {
      currentPage.value--
    }
  }, 80)
}

// 移动端触摸滑动
const touchStart = (e) => {
  startY = e.touches[0].clientY
  startScrollTop = scrollBoxRef.value.scrollTop
}
const touchMove = (e) => {
  const moveY = e.touches[0].clientY
  const diff = startY - moveY
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    if (diff > 40 && currentPage.value < totalPage.value) {
      currentPage.value++
    } else if (diff < -40 && currentPage.value > 1) {
      currentPage.value--
    }
  }, 100)
}
const touchEnd = () => {}

// 鼠标拖拽滑动
const mouseDown = (e) => {
  isDragging = true
  startY = e.clientY
  startScrollTop = scrollBoxRef.value.scrollTop
  scrollBoxRef.value.style.cursor = 'grabbing'
}
const mouseMove = (e) => {
  if (!isDragging) return
  const diff = startY - e.clientY
  scrollBoxRef.value.scrollTop = startScrollTop + diff
}
const mouseUp = () => {
  if (!isDragging) return
  isDragging = false
  scrollBoxRef.value.style.cursor = 'grab'
  // 松手自动对齐分页
  const cardHeight = listWrapRef.value.children[0].offsetHeight + 16
  const pageIndex = Math.round(scrollBoxRef.value.scrollTop / (cardHeight * pageSize))
  currentPage.value = Math.max(1, Math.min(pageIndex + 1, totalPage.value))
}

// 跳转到指定页码
const scrollToPage = (pageIndex) => {
  nextTick(() => {
    const cardHeight = listWrapRef.value.children[0].offsetHeight + 16
    const targetTop = pageIndex * cardHeight * pageSize
    scrollBoxRef.value.scrollTo({
      top: targetTop,
      behavior: 'smooth'
    })
  })
}

// 切换时间筛选重置页码
watch(selectedPeriod, () => {
  currentPage.value = 1
  nextTick(() => scrollToPage(0))
})

// 页码变化自动滚动
watch(currentPage, () => {
  scrollToPage(currentPage.value - 1)
})
// ========== 滚动分页逻辑 新增结束 ==========
</script>

<style scoped>
.policy-tracker-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: var(--color-text);
}

.toast-notification {
  position: fixed;
  top: 80px;
  right: 24px;
  padding: 12px 24px;
  border-radius: var(--radius-lg);
  font-size: 14px;
  font-weight: 700;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 8px;
}

.toast-notification.success {
  background: rgba(16, 185, 129, 0.9);
  color: white;
}

.toast-notification.error {
  background: rgba(239, 68, 68, 0.9);
  color: white;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s var(--ease-premium);
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100px);
}

.tracker-shell {
  position: relative;
  z-index: 1;
  width: min(1440px, calc(100% - 48px));
  margin: 0 auto;
  padding: clamp(60px, 8vw, 100px) 0 92px;
}

.tracker-header {
  margin-bottom: 32px;
}

.tracker-header h1 {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 12px;
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.tracker-header p {
  font-size: 16px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.7;
}

.subscription-form {
  padding: 24px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
  margin-bottom: 32px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-light);
  margin-bottom: 10px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.input-with-suggestions {
  position: relative;
}

.subscription-form input {
  width: 100%;
  height: 50px;
  padding: 0 20px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: rgba(0, 0, 0, 0.3);
  color: var(--color-text);
  font-size: 15px;
  transition: all 0.3s var(--ease-premium);
}

.subscription-form input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 20px rgba(201, 162, 39, 0.15);
}

.keyword-suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 8px;
  border-radius: var(--radius-lg);
  background: rgba(26, 26, 26, 0.98);
  border: 1px solid rgba(201, 162, 39, 0.2);
  overflow: hidden;
  z-index: 10;
}

.suggestion-item {
  display: block;
  width: 100%;
  padding: 12px 20px;
  border: none;
  background: transparent;
  color: var(--color-text);
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s;
}

.suggestion-item:hover {
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
}

.notification-options,
.frequency-options {
  display: flex;
  gap: 12px;
}

.option-btn,
.freq-btn {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: transparent;
  color: var(--color-text-muted);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.option-btn:hover,
.freq-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.option-btn.active,
.freq-btn.active {
  background: rgba(201, 162, 39, 0.15);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.option-icon {
  margin-right: 6px;
}

.subscribe-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 14px 28px;
  border: none;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-primary), rgba(201, 162, 39, 0.7));
  color: var(--color-bg);
  font-size: 16px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.subscribe-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(201, 162, 39, 0.3);
}

.subscribe-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.subscription-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 48px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  background: rgba(201, 162, 39, 0.15);
}

.stat-icon.active { background: rgba(16, 185, 129, 0.15); }
.stat-icon.updates { background: rgba(96, 165, 250, 0.15); }
.stat-icon.new { background: rgba(139, 92, 246, 0.15); }

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value {
  font-size: 28px;
  font-weight: 900;
  color: var(--color-text-light);
}

.stat-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
}

.subscriptions-section,
.updates-section,
.recommendations-section {
  margin-bottom: 48px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.section-header h2 {
  font-size: 20px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0;
}

.section-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: transparent;
  color: var(--color-text);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.action-btn:hover {
  background: rgba(201, 162, 39, 0.1);
  border-color: var(--color-primary);
}

.action-btn.danger:hover {
  background: rgba(239, 68, 68, 0.1);
  border-color: #ef4444;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: rgba(0, 0, 0, 0.25);
}

.search-icon {
  font-size: 14px;
  color: var(--color-text-muted);
}

.search-input {
  border: none;
  background: transparent;
  color: var(--color-text);
  font-size: 13px;
  outline: none;
  width: 160px;
}

.search-input::placeholder {
  color: var(--color-text-muted);
}

.batch-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  border-radius: var(--radius-lg);
  background: rgba(201, 162, 39, 0.1);
  border: 1px solid rgba(201, 162, 39, 0.3);
  margin-bottom: 16px;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-primary);
}

.batch-btn {
  padding: 8px 16px;
  border: 1px solid rgba(201, 162, 39, 0.3);
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-text);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}

.batch-btn:hover {
  background: rgba(201, 162, 39, 0.15);
}

.batch-btn.danger:hover {
  background: rgba(239, 68, 68, 0.15);
  border-color: #ef4444;
  color: #ef4444;
}

.subscriptions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.subscription-card {
  padding: 20px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
  transition: all 0.3s var(--ease-premium);
}

.subscription-card:hover {
  transform: translateY(-4px);
  background: rgba(0, 0, 0, 0.3);
}

.subscription-card.paused {
  opacity: 0.6;
}

.subscription-card.selected {
  border-color: var(--color-primary);
  background: rgba(201, 162, 39, 0.08);
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  gap: 12px;
}

.select-checkbox {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(201, 162, 39, 0.3);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 900;
  color: var(--color-primary);
  flex-shrink: 0;
}

.subscription-card.selected .select-checkbox {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-bg);
}

.keyword-tag {
  padding: 6px 14px;
  border-radius: var(--radius-full);
  color: white;
  font-size: 14px;
  font-weight: 900;
}

.card-actions {
  display: flex;
  gap: 8px;
}

.toggle-btn,
.delete-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text-muted);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.toggle-btn:hover,
.delete-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.delete-btn:hover {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.card-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.card-stats {
  display: flex;
  gap: 16px;
  padding: 12px;
  border-radius: var(--radius-lg);
  background: rgba(0, 0, 0, 0.2);
  margin-bottom: 16px;
}

.mini-stat {
  flex: 1;
  text-align: center;
}

.mini-value {
  display: block;
  font-size: 18px;
  font-weight: 900;
  color: var(--color-primary);
}

.mini-label {
  font-size: 11px;
  color: var(--color-text-muted);
}

.card-actions-bottom {
  display: flex;
  gap: 12px;
}

.view-btn,
.edit-btn,
.subscribe-match-btn {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.view-btn,
.subscribe-match-btn {
  background: linear-gradient(135deg, var(--color-primary), rgba(201, 162, 39, 0.7));
  color: var(--color-bg);
}

.view-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(201, 162, 39, 0.25);
}

.subscribe-match-btn {
  background: rgba(96, 165, 250, 0.2);
  color: #60a5fa;
  border: 1px solid rgba(96, 165, 250, 0.3);
}

.edit-btn {
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
  border: 1px solid rgba(201, 162, 39, 0.2);
}

.edit-btn:hover {
  background: rgba(201, 162, 39, 0.1);
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px dashed var(--color-border);
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.empty-state h3 {
  font-size: 20px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 8px;
}

.empty-state p {
  font-size: 14px;
  color: var(--color-text-muted);
  margin: 0 0 24px;
}

.empty-action {
  padding: 12px 32px;
  border: none;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-primary), rgba(201, 162, 39, 0.7));
  color: var(--color-bg);
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.empty-action:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(201, 162, 39, 0.3);
}

.time-filter {
  display: flex;
  gap: 8px;
  padding: 6px;
  border-radius: var(--radius-lg);
  background: rgba(0, 0, 0, 0.25);
}

.period-btn {
  padding: 8px 16px;
  border: none;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-text-muted);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}

.period-btn:hover {
  color: var(--color-primary);
}

.period-btn.active {
  background: rgba(201, 162, 39, 0.2);
  color: var(--color-primary);
}

.updates-timeline {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.update-card {
  display: flex;
  gap: 20px;
  padding: 20px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
  transition: all 0.3s var(--ease-premium);
}

.update-card:hover {
  transform: translateX(4px);
  background: rgba(0, 0, 0, 0.3);
}

.update-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 20px;
  padding-top: 8px;
}

.indicator-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
}

.indicator-line {
  flex: 1;
  width: 2px;
  background: rgba(201, 162, 39, 0.2);
  margin-top: 8px;
}

.update-content {
  flex: 1;
}

.update-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.update-source {
  padding: 4px 10px;
  border-radius: var(--radius-full);
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 700;
}

.update-time {
  font-size: 12px;
  color: var(--color-text-muted);
}

.update-title {
  font-size: 16px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 8px;
}

.update-summary {
  font-size: 14px;
  color: var(--color-text-muted);
  margin: 0 0 12px;
  line-height: 1.6;
}

.update-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.keyword-match {
  padding: 4px 12px;
  border-radius: var(--radius-full);
  background: rgba(96, 165, 250, 0.15);
  color: #60a5fa;
  font-size: 12px;
  font-weight: 700;
}

.update-actions {
  display: flex;
  gap: 12px;
}

.recommendations-section h2 {
  font-size: 20px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 24px;
}

.recommendations-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.recommendation-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--color-border);
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.recommendation-card:hover {
  transform: translateY(-4px);
  background: rgba(0, 0, 0, 0.3);
  border-color: var(--color-primary);
}

.rec-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.rec-content {
  flex: 1;
}

.rec-content h4 {
  font-size: 15px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 4px;
}

.rec-content p {
  font-size: 12px;
  color: var(--color-text-muted);
  margin: 0 0 4px;
}

.rec-stat {
  font-size: 11px;
  color: var(--color-primary);
}

.add-btn {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: rgba(201, 162, 39, 0.2);
  color: var(--color-primary);
  font-size: 20px;
  cursor: pointer;
  transition: all 0.2s;
}

.add-btn:hover {
  background: var(--color-primary);
  color: var(--color-bg);
  transform: scale(1.1);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal-content {
  width: min(500px, calc(100% - 48px));
  border-radius: var(--radius-xl);
  background: rgba(26, 26, 26, 0.95);
  border: 1px solid var(--color-border);
  overflow: hidden;
}

.detail-modal {
  width: min(600px, calc(100% - 48px));
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--color-border);
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0;
}

.modal-close {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text-muted);
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.modal-close:hover {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.modal-body {
  padding: 24px;
}

.modal-input {
  width: 100%;
  height: 44px;
  padding: 0 16px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: rgba(0, 0, 0, 0.3);
  color: var(--color-text);
  font-size: 14px;
  transition: all 0.3s var(--ease-premium);
}

.modal-input:focus {
  outline: none;
  border-color: var(--color-primary);
}

.modal-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid var(--color-border);
}

.modal-btn {
  padding: 10px 24px;
  border: none;
  border-radius: var(--radius-lg);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.modal-btn.cancel {
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
  border: 1px solid rgba(201, 162, 39, 0.2);
}

.modal-btn.cancel:hover {
  background: rgba(201, 162, 39, 0.1);
}

.modal-btn.confirm {
  background: linear-gradient(135deg, var(--color-primary), rgba(201, 162, 39, 0.7));
  color: var(--color-bg);
}

.modal-btn.confirm:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(201, 162, 39, 0.25);
}

.modal-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.detail-info {
  margin-bottom: 24px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid rgba(201, 162, 39, 0.1);
}

.detail-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-muted);
}

.detail-value {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-light);
}

.detail-value.active {
  color: #10b981;
}

.detail-value.paused {
  color: #fbbf24;
}

.detail-stats {
  margin-bottom: 24px;
}

.detail-stats h4 {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 16px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.detail-stat-card {
  padding: 16px;
  border-radius: var(--radius-lg);
  background: rgba(0, 0, 0, 0.2);
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 24px;
  font-weight: 900;
  color: var(--color-primary);
  margin-bottom: 4px;
}

.stat-text {
  font-size: 12px;
  color: var(--color-text-muted);
}

.detail-actions {
  margin-bottom: 8px;
}

.detail-actions h4 {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 12px;
}

.detail-action-btn {
  display: block;
  width: 100%;
  padding: 12px;
  border: 1px solid rgba(201, 162, 39, 0.2);
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
  margin-bottom: 8px;
}

.detail-action-btn:last-child {
  margin-bottom: 0;
}

.detail-action-btn:hover {
  background: rgba(201, 162, 39, 0.1);
  border-color: var(--color-primary);
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s var(--ease-premium);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.95);
}

@media (max-width: 1024px) {
  .subscription-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .subscriptions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .recommendations-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .tracker-shell {
    width: min(1440px, calc(100% - 32px));
  }
  
  .subscription-stats {
    grid-template-columns: 1fr;
  }
  
  .subscriptions-grid,
  .recommendations-grid {
    grid-template-columns: 1fr;
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .update-card {
    flex-direction: column;
    gap: 12px;
  }
  
  .update-indicator {
    flex-direction: row;
    width: 100%;
    padding-top: 0;
  }
  
  .indicator-line {
    flex: 1;
    height: 2px;
    width: auto;
    margin-top: 0;
    margin-left: 8px;
  }
}
/* 最新政策更新 独立滚动容器样式 */
.scroll-container {
  max-height: calc((210px + 16px) * 3);
  overflow: hidden;
  overscroll-behavior: contain;
  cursor: grab;
  margin-top: 8px;
}
.scroll-container:active {
  cursor: grabbing;
}
.updates-timeline {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 分页指示器样式 */
.scroll-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 16px;
  color: var(--color-text-muted);
}
.page-text {
  font-size: 14px;
}
.dot-group {
  display: flex;
  gap: 8px;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #444;
  cursor: pointer;
  transition: all 0.2s ease;
}
.dot.active {
  background: var(--color-primary);
  width: 24px;
  border-radius: 4px;
}
</style>