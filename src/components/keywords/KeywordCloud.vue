<template>
  <div class="tags-wrapper">
    <button
      v-for="kw in sortedKeywords"
      :key="kw.name"
      type="button"
      class="cloud-tag"
      :class="[
        `weight-${getWeightClass(kw.count)}`,
        { 'is-active': activeKeyword === kw.name }
      ]"
      @click="$emit('select-keyword', kw.name)"
    >
      {{ kw.name }}
      <span class="tag-count">{{ kw.count }}</span>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  keywords: {
    type: Array,
    required: true,
  },
  activeKeyword: {
    type: String,
    default: '',
  },
})

defineEmits(['select-keyword'])

const sortedKeywords = computed(() => {
  return [...props.keywords].sort((a, b) => b.count - a.count)
})

const getWeightClass = (count) => {
  if (count >= 5) return 'high-max'
  if (count === 4) return 'high'
  if (count === 3) return 'medium-high'
  if (count === 2) return 'medium'
  return 'low'
}
</script>

<style scoped>
.tags-wrapper {
  column-count: 3;
  column-gap: 10px;
  width: 100%;
  height: 100%;
  padding: 5px 0;
}

.cloud-tag {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(255, 255, 255, 0.02);
  border-radius: var(--radius-full);
  color: rgba(255, 255, 255, 0.72);
  cursor: pointer;
  padding: 5px 10px;
  font-family: inherit;
  font-size: 11px;
  transition: all 0.3s var(--ease-premium);
  will-change: transform, box-shadow;
  break-inside: avoid;
  margin-bottom: 8px;
}

.weight-high-max {
  font-size: 19px;
  font-weight: 900;
  color: var(--color-primary);
  border-color: rgba(0, 212, 255, 0.24);
  background: rgba(0, 212, 255, 0.05);
  padding: 11px 22px;
}

.weight-high {
  font-size: 17px;
  font-weight: 850;
  color: #ebd5a3;
  border-color: rgba(0, 212, 255, 0.16);
  background: rgba(0, 212, 255, 0.02);
  padding: 10px 19px;
}

.weight-medium-high {
  font-size: 15px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.9);
  padding: 9px 17px;
}

.weight-medium {
  font-size: 13.5px;
  font-weight: 750;
  color: rgba(255, 255, 255, 0.7);
  padding: 8px 15px;
}

.weight-low {
  font-size: 12.5px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.5);
  padding: 7px 13px;
}

.tag-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  font-size: 10px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.46);
  transition: all 0.3s;
}

.cloud-tag:hover {
  transform: translateY(-2px) scale(1.03);
  border-color: rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.06);
  color: var(--color-text-light);
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.36);
}

.cloud-tag:hover .tag-count {
  background: rgba(255, 255, 255, 0.15);
  color: rgba(255, 255, 255, 0.88);
}

.weight-high-max:hover,
.weight-high:hover {
  border-color: rgba(0, 212, 255, 0.55);
  background: rgba(0, 212, 255, 0.08);
  box-shadow: 0 14px 40px rgba(0, 212, 255, 0.18);
}

.cloud-tag.is-active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-bg);
  font-weight: 950;
  transform: translateY(-1px) scale(1.02);
  box-shadow: 0 18px 48px rgba(0, 212, 255, 0.3);
}

.cloud-tag.is-active .tag-count {
  background: rgba(10, 22, 40, 0.12);
  color: rgba(10, 22, 40, 0.65);
}
</style>
