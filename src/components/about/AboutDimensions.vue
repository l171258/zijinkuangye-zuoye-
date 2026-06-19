<template>
  <section class="about-dimensions">
    <div class="section-header">
      <h2>合规分类体系</h2>
      <p>建立多层次的合规分类体系，覆盖跨境矿业运营的主要合规领域</p>
    </div>
    
    <div class="dimensions-grid">
      <div 
        v-for="dimension in dimensions" 
        :key="dimension.name" 
        class="dimension-card"
      >
        <div class="dimension-icon">
          <IconGlyph :name="dimension.icon" />
        </div>
        <h3>{{ dimension.name }}</h3>
        <p class="dimension-desc">{{ dimension.description }}</p>
        <div class="dimension-tags">
          <span v-for="tag in dimension.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import IconGlyph from '../library/IconGlyph.vue'

const dimensions = [
  {
    name: '自贸港政策',
    description: '海南自贸港相关政策法规，包括税收优惠、资金流动便利等',
    icon: 'shield',
    tags: ['税收', '资金', '贸易']
  },
  {
    name: '数据合规',
    description: '数据跨境流动、个人信息保护等数据安全合规要求',
    icon: 'database',
    tags: ['数据', '隐私', '安全']
  },
  {
    name: 'ESG合规',
    description: '环境、社会和治理方面的合规要求与披露标准',
    icon: 'activity',
    tags: ['环境', '社会责任', '治理']
  },
  {
    name: '跨境投资',
    description: '海外投资设立、资金结算、总部布局等跨境业务合规',
    icon: 'globe',
    tags: ['投资', '结算', '总部']
  },
  {
    name: '供应链合规',
    description: '供应链管理、进出口贸易、海关合规等要求',
    icon: 'link',
    tags: ['供应链', '海关', '进出口']
  },
  {
    name: '外汇合规',
    description: '跨境资金流动、外汇管理、汇率风险等合规要求',
    icon: 'trending-up',
    tags: ['外汇', '资金', '汇率']
  },
  {
    name: '环保合规',
    description: '环境保护、碳排放、绿色发展等合规要求',
    icon: 'star',
    tags: ['环保', '碳', '绿色']
  },
  {
    name: '税务合规',
    description: '企业所得税、关税、税收优惠等税务合规',
    icon: 'bar-chart-2',
    tags: ['税收', '关税', '优惠']
  }
]
</script>

<style scoped>
.about-dimensions {
  padding: 72px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 56px;
}

.section-header h2 {
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 900;
  color: var(--color-text);
  margin: 0 0 16px;
  background: linear-gradient(135deg, var(--color-text-light) 50%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.section-header p {
  font-size: 16px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.7;
}

.dimensions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.dimension-card {
  padding: 24px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  transition: all 0.3s var(--ease-premium);
}

.dimension-card:hover {
  border-color: var(--color-border-hover);
  transform: translateY(-4px);
}

.dimension-icon {
  display: flex;
  width: 52px;
  height: 52px;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.12), rgba(180, 180, 180, 0.06));
  color: var(--color-primary);
  margin-bottom: 18px;
  transition: all 0.3s var(--ease-premium);
}

.dimension-card:hover .dimension-icon {
  transform: scale(1.05);
}

.dimension-card h3 {
  font-size: 18px;
  font-weight: 800;
  color: var(--color-text-light);
  margin: 0 0 8px;
}

.dimension-desc {
  font-size: 14px;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0 0 16px;
}

.dimension-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  padding: 4px 10px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.7);
  font-size: 11px;
  font-weight: 700;
}

@media (max-width: 768px) {
  .dimensions-grid {
    grid-template-columns: 1fr;
  }
}
</style>
