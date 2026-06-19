<template>
  <section class="about-standard">
    <div class="section-header">
      <h2>数据采集清洗标准</h2>
      <p>建立完善的数据采集与清洗流程，确保合规文献数据的准确性和可靠性</p>
    </div>
    
    <div class="standard-timeline">
      <div class="timeline-item" v-for="(step, index) in steps" :key="step.title">
        <div class="timeline-icon">
          <IconGlyph :name="step.icon" />
        </div>
        <div class="timeline-content">
          <span class="step-number">0{{ index + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
        </div>
        <div v-if="index < steps.length - 1" class="timeline-line"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import IconGlyph from '../library/IconGlyph.vue'

const steps = [
  {
    title: '数据来源采集',
    description: '从政府官网、行业报告、企业公告等多渠道采集公开合规文本资料',
    icon: 'download'
  },
  {
    title: '文本预处理',
    description: '对采集到的文本进行去噪、分词、实体识别等预处理操作',
    icon: 'file-text'
  },
  {
    title: '合规要素提取',
    description: '自动提取文本中的政策主题、关键词、风险等级等合规要素',
    icon: 'search'
  },
  {
    title: '数据标准化',
    description: '建立统一的数据格式和分类标准，确保数据的一致性',
    icon: 'database'
  }
]
</script>

<style scoped>
.about-standard {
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

.standard-timeline {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
  max-width: 1080px;
  margin: 0 auto;
}

.timeline-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  transition: all 0.3s var(--ease-premium);
}

.timeline-item:hover {
  border-color: var(--color-border-hover);
  transform: translateY(-4px);
}

.timeline-icon {
  display: flex;
  width: 56px;
  height: 56px;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.12), rgba(180, 180, 180, 0.06));
  color: var(--color-primary);
  transition: all 0.3s var(--ease-premium);
}

.timeline-item:hover .timeline-icon {
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.2), rgba(180, 180, 180, 0.1));
  transform: scale(1.05);
}

.timeline-content {
  flex: 1;
}

.step-number {
  display: inline-block;
  font-size: 12px;
  font-weight: 950;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.timeline-content h3 {
  font-size: 18px;
  font-weight: 800;
  color: var(--color-text-light);
  margin: 0 0 10px;
}

.timeline-content p {
  font-size: 14px;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.timeline-line {
  position: absolute;
  top: 50%;
  right: -16px;
  width: 32px;
  height: 1px;
  background: var(--color-border);
  transform: translateY(-50%);
}

@media (max-width: 768px) {
  .standard-timeline {
    grid-template-columns: 1fr;
  }
  
  .timeline-line {
    display: none;
  }
}
</style>
