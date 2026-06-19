<template>
  <section class="about-stack">
    <div class="section-header">
      <h2>技术架构</h2>
      <p>采用现代前端技术栈，构建高性能、可扩展的合规分析平台</p>
    </div>
    
    <div class="stack-content">
      <div class="stack-left">
        <div class="architecture-diagram">
          <div class="layer layer-1">
            <div class="layer-label">展示层</div>
            <div class="layer-items">
              <span>Vue 3</span>
              <span>Element Plus</span>
              <span>ECharts</span>
            </div>
          </div>
          <div class="layer-arrow"></div>
          <div class="layer layer-2">
            <div class="layer-label">应用层</div>
            <div class="layer-items">
              <span>路由管理</span>
              <span>状态管理</span>
              <span>API网关</span>
            </div>
          </div>
          <div class="layer-arrow"></div>
          <div class="layer layer-3">
            <div class="layer-label">数据层</div>
            <div class="layer-items">
              <span>文档数据库</span>
              <span>全文检索</span>
              <span>知识图谱</span>
            </div>
          </div>
          <div class="layer-arrow"></div>
          <div class="layer layer-4">
            <div class="layer-label">服务层</div>
            <div class="layer-items">
              <span>NLP分析</span>
              <span>实体识别</span>
              <span>风险评估</span>
            </div>
          </div>
        </div>
        
        <div class="feature-highlights">
          <h3>核心能力</h3>
          <div class="feature-list">
            <div v-for="feature in features" :key="feature.name" class="feature-item">
              <IconGlyph :name="feature.icon" />
              <span>{{ feature.name }}</span>
            </div>
          </div>
        </div>
        
        <div class="system-metrics">
          <h3>系统指标</h3>
          <div class="metrics-grid">
            <div class="metric-item">
              <span class="metric-value">50+</span>
              <span class="metric-label">合规文献</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">234</span>
              <span class="metric-label">核心关键词</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">4</span>
              <span class="metric-label">来源维度</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">99%</span>
              <span class="metric-label">政策覆盖率</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="stack-right">
        <div class="stack-category">
          <h3>前端框架</h3>
          <div class="stack-items">
            <div v-for="item in frontend" :key="item.name" class="stack-item">
              <IconGlyph :name="item.icon" />
              <div>
                <span class="item-name">{{ item.name }}</span>
                <span class="item-desc">{{ item.description }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="stack-category">
          <h3>UI组件库</h3>
          <div class="stack-items">
            <div v-for="item in ui" :key="item.name" class="stack-item">
              <IconGlyph :name="item.icon" />
              <div>
                <span class="item-name">{{ item.name }}</span>
                <span class="item-desc">{{ item.description }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="stack-category">
          <h3>数据可视化</h3>
          <div class="stack-items">
            <div v-for="item in visualization" :key="item.name" class="stack-item">
              <IconGlyph :name="item.icon" />
              <div>
                <span class="item-name">{{ item.name }}</span>
                <span class="item-desc">{{ item.description }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="stack-category">
          <h3>后端技术</h3>
          <div class="stack-items">
            <div v-for="item in backend" :key="item.name" class="stack-item">
              <IconGlyph :name="item.icon" />
              <div>
                <span class="item-name">{{ item.name }}</span>
                <span class="item-desc">{{ item.description }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="stack-category">
          <h3>数据库</h3>
          <div class="stack-items">
            <div v-for="item in database" :key="item.name" class="stack-item">
              <IconGlyph :name="item.icon" />
              <div>
                <span class="item-name">{{ item.name }}</span>
                <span class="item-desc">{{ item.description }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="stack-category">
          <h3>安全框架</h3>
          <div class="stack-items">
            <div v-for="item in security" :key="item.name" class="stack-item">
              <IconGlyph :name="item.icon" />
              <div>
                <span class="item-name">{{ item.name }}</span>
                <span class="item-desc">{{ item.description }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import IconGlyph from '../library/IconGlyph.vue'

const frontend = [
  { name: 'Vue 3', description: '渐进式JavaScript框架', icon: 'activity' },
  { name: 'Vue Router', description: '官方路由管理器', icon: 'link' },
  { name: 'Pinia', description: '状态管理库', icon: 'database' },
  { name: 'Vite', description: '下一代前端构建工具', icon: 'zap' },
]

const ui = [
  { name: 'Element Plus', description: '桌面端UI组件', icon: 'layout' },
  { name: 'Vant', description: '移动端UI组件', icon: 'smartphone' },
]

const visualization = [
  { name: 'ECharts', description: '数据可视化图表库', icon: 'bar-chart-2' },
  { name: 'Swiper', description: '轮播组件', icon: 'images' },
]

const backend = [
  { name: 'Node.js', description: '服务端运行时', icon: 'server' },
  { name: 'Express', description: 'Web应用框架', icon: 'globe' },
  { name: 'Socket.io', description: '实时通信', icon: 'wifi' },
]

const database = [
  { name: 'PostgreSQL', description: '关系型数据库', icon: 'database' },
  { name: 'MongoDB', description: '文档数据库', icon: 'folder' },
  { name: 'Redis', description: '缓存数据库', icon: 'hard-drive' },
]

const security = [
  { name: 'JWT', description: '身份认证', icon: 'lock' },
  { name: 'RBAC', description: '权限管理', icon: 'shield' },
  { name: 'HTTPS', description: '安全传输', icon: 'lock-open' },
]

const features = [
  { name: '文本分析', icon: 'file-text' },
  { name: '实体识别', icon: 'user-check' },
  { name: '风险评估', icon: 'alert-triangle' },
  { name: '智能搜索', icon: 'search' },
  { name: '合规检测', icon: 'check-circle' },
  { name: '知识图谱', icon: 'network' },
]
</script>

<style scoped>
.about-stack {
  padding: 36px;
  background: var(--color-bg-card);
}

.section-header {
  text-align: center;
  margin-bottom: 36px;
}

.section-header h2 {
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 900;
  color: var(--color-text);
  margin: 0 0 12px;
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.section-header p {
  font-size: 15px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.7;
}

.stack-content {
  display: flex;
  gap: 32px;
}

.stack-left {
  width: 360px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stack-right {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.architecture-diagram {
  padding: 20px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--color-border);
}

.layer {
  position: relative;
  padding: 16px;
  border-radius: var(--radius-md);
  background: rgba(201, 162, 39, 0.08);
  border: 1px solid rgba(201, 162, 39, 0.2);
}

.layer-label {
  font-size: 12px;
  font-weight: 900;
  color: var(--color-primary);
  letter-spacing: 0.08em;
  margin-bottom: 12px;
}

.layer-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.layer-items span {
  font-size: 12px;
  color: var(--color-text-muted);
  padding: 4px 10px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
}

.layer-arrow {
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.layer-arrow::after {
  content: '';
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 8px solid var(--color-primary);
  opacity: 0.4;
}

.feature-highlights {
  padding: 20px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--color-border);
}

.feature-highlights h3 {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-primary);
  margin: 0 0 16px;
  letter-spacing: 0.08em;
}

.feature-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.04);
  font-size: 13px;
  color: var(--color-text-light);
  transition: all 0.2s var(--ease-premium);
}

.feature-item:hover {
  background: rgba(201, 162, 39, 0.1);
}

.feature-item .icon-glyph {
  width: 18px;
  height: 18px;
  color: var(--color-primary);
}

.system-metrics {
  padding: 20px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--color-border);
}

.system-metrics h3 {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-primary);
  margin: 0 0 16px;
  letter-spacing: 0.08em;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.metric-item {
  text-align: center;
  padding: 16px;
  border-radius: var(--radius-md);
  background: rgba(201, 162, 39, 0.06);
}

.metric-value {
  display: block;
  font-size: 28px;
  font-weight: 900;
  color: var(--color-primary);
  margin-bottom: 4px;
}

.metric-label {
  font-size: 12px;
  color: var(--color-text-muted);
}

.stack-category {
  padding: 20px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--color-border);
}

.stack-category h3 {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-primary);
  margin: 0 0 16px;
  letter-spacing: 0.08em;
}

.stack-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stack-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.04);
  transition: all 0.2s var(--ease-premium);
}

.stack-item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.stack-item .icon-glyph {
  width: 24px;
  height: 24px;
  color: var(--color-primary);
}

.stack-item > div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.item-name {
  font-size: 14px;
  font-weight: 800;
  color: var(--color-text-light);
}

.item-desc {
  font-size: 12px;
  color: var(--color-text-muted);
}

@media (max-width: 1024px) {
  .stack-content {
    flex-direction: column;
  }
  
  .stack-left {
    width: 100%;
  }
  
  .stack-right {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stack-right {
    grid-template-columns: 1fr;
  }
  
  .feature-list {
    grid-template-columns: 1fr;
  }
  
  .metrics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
