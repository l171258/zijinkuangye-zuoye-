<template>
  <section class="about-stack">
    <div class="section-header">
      <h2>技术架构</h2>
      <p>采用现代前端技术栈，构建高性能、可扩展的合规分析平台</p>
    </div>
    
    <div class="stack-grid">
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
        <h3>工具库</h3>
        <div class="stack-items">
          <div v-for="item in tools" :key="item.name" class="stack-item">
            <IconGlyph :name="item.icon" />
            <div>
              <span class="item-name">{{ item.name }}</span>
              <span class="item-desc">{{ item.description }}</span>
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

const tools = [
  { name: 'Axios', description: 'HTTP客户端', icon: 'download' },
]
</script>

<style scoped>
.about-stack {
  padding: 60px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-header h2 {
  font-size: clamp(28px, 3vw, 36px);
  font-weight: 900;
  color: var(--color-text);
  margin: 0 0 12px;
}

.section-header p {
  font-size: 15px;
  color: var(--color-text-muted);
  margin: 0;
}

.stack-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.stack-category {
  padding: 24px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-card);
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
  color: rgba(0, 212, 255, 0.7);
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

@media (max-width: 768px) {
  .stack-grid {
    grid-template-columns: 1fr;
  }
}
</style>
