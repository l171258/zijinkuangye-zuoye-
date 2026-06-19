<template>
  <div v-if="show" class="modal-mask" @click="$emit('close')">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>生成新报告</h3>
        <button class="modal-close" @click="$emit('close')">×</button>
      </div>

      <div v-if="step === 'select'" class="modal-body">
        <p class="modal-desc">选择要生成的报告类型：</p>
        <div class="generate-type-list">
          <div
            v-for="type in types"
            :key="type.value"
            class="generate-type-item"
            :class="{ active: selectedType === type.value }"
            @click="$emit('update:selectedType', type.value)"
          >
            <span class="type-icon">{{ type.icon }}</span>
            <div class="type-info">
              <strong>{{ type.label }}</strong>
              <span>{{ type.desc }}</span>
            </div>
          </div>
        </div>
        <button
          class="modal-confirm-btn"
          :disabled="!selectedType"
          @click="$emit('confirm')"
        >
          开始生成
        </button>
      </div>

      <div v-else-if="step === 'generating'" class="modal-body generating">
        <div class="progress-ring">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" />
            <circle
              cx="50" cy="50" r="42" fill="none"
              stroke="var(--color-primary)" stroke-width="6"
              stroke-linecap="round"
              :stroke-dasharray="`${2 * Math.PI * 42}`"
              :stroke-dashoffset="`${2 * Math.PI * 42 * (1 - progress / 100)}`"
              transform="rotate(-90 50 50)"
            />
          </svg>
          <span class="progress-value">{{ progress }}%</span>
        </div>
        <p class="generating-text">{{ generatingText }}</p>
      </div>

      <div v-else-if="step === 'done'" class="modal-body done">
        <div class="success-icon">✓</div>
        <h4>报告生成成功</h4>
        <p>《{{ reportTitle }}》已生成，正在等待审核。</p>
        <button class="modal-confirm-btn" @click="$emit('close')">确定</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  show: { type: Boolean, default: false },
  step: { type: String, default: 'select' },
  selectedType: { type: String, default: '' },
  progress: { type: Number, default: 0 },
  generatingText: { type: String, default: '' },
  reportTitle: { type: String, default: '' },
  types: { type: Array, default: () => [] }
})

defineEmits(['close', 'update:selectedType', 'confirm'])
</script>

<style scoped>
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: mask-fade-in 0.2s ease;
}

@keyframes mask-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  width: min(480px, calc(100% - 40px));
  max-height: calc(100vh - 80px);
  overflow-y: auto;
  border-radius: var(--radius-xl);
  background: linear-gradient(145deg, rgba(30, 30, 30, 0.98), rgba(20, 20, 20, 0.98));
  border: 1px solid rgba(201, 162, 39, 0.2);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6);
  animation: modal-scale-in 0.25s ease;
}

@keyframes modal-scale-in {
  from { opacity: 0; transform: scale(0.92); }
  to { opacity: 1; transform: scale(1); }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.modal-header h3 {
  font-size: 16px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: 22px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
  transition: all 0.2s;
}

.modal-close:hover {
  color: var(--color-primary);
  transform: rotate(90deg);
}

.modal-body {
  padding: 24px;
}

.modal-desc {
  font-size: 13px;
  color: var(--color-text-muted);
  margin: 0 0 16px;
}

.generate-type-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.generate-type-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: all 0.25s var(--ease-premium);
}

.generate-type-item:hover {
  border-color: rgba(201, 162, 39, 0.4);
  background: rgba(201, 162, 39, 0.05);
}

.generate-type-item.active {
  border-color: var(--color-primary);
  background: rgba(201, 162, 39, 0.1);
  box-shadow: 0 0 16px rgba(201, 162, 39, 0.1);
}

.type-icon {
  font-size: 22px;
  flex-shrink: 0;
}

.type-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.type-info strong {
  font-size: 14px;
  font-weight: 900;
  color: var(--color-text-light);
}

.type-info span {
  font-size: 12px;
  color: var(--color-text-muted);
}

.modal-confirm-btn {
  width: 100%;
  padding: 12px 24px;
  border: none;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-primary), rgba(201, 162, 39, 0.7));
  color: var(--color-bg);
  font-size: 14px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.modal-confirm-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(201, 162, 39, 0.3);
}

.modal-confirm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.modal-body.generating {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 40px 24px;
}

.progress-ring {
  position: relative;
  width: 100px;
  height: 100px;
}

.progress-ring svg {
  transform: rotate(-90deg);
}

.progress-value {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 20px;
  font-weight: 900;
  color: var(--color-primary);
}

.generating-text {
  font-size: 14px;
  color: var(--color-text-muted);
  margin: 0;
}

.modal-body.done {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 24px;
  text-align: center;
}

.success-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.15);
  border: 2px solid #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #10b981;
  margin-bottom: 4px;
}

.modal-body.done h4 {
  font-size: 16px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0;
}

.modal-body.done p {
  font-size: 13px;
  color: var(--color-text-muted);
  margin: 0 0 8px;
}
</style>
