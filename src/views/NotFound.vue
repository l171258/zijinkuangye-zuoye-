<template>
  <div class="not-found-page">
    <div class="not-found-container">
      <div class="not-found-content">
        <div class="not-found-icon">404</div>
        <h1>页面未找到</h1>
        <p>抱歉，您访问的页面不存在或已被删除</p>
        <div class="not-found-actions">
          <button class="action-btn" @click="$router.push('/')">返回首页</button>
          <button class="action-btn secondary" @click="$router.back()">返回上一页</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found-page {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.not-found-container {
  position: relative;
  z-index: 1;
  text-align: center;
}

.not-found-content {
  padding: 40px;
}

.not-found-icon {
  font-size: 72px;
  font-weight: 900;
  color: var(--color-primary);
  margin-bottom: 20px;
  text-shadow: 0 0 40px rgba(201, 162, 39, 0.3);
}

.not-found-content h1 {
  font-size: 28px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 12px;
}

.not-found-content p {
  font-size: 16px;
  color: var(--color-text-muted);
  margin: 0 0 24px;
}

.not-found-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.action-btn {
  padding: 12px 28px;
  border: none;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-primary), rgba(201, 162, 39, 0.7));
  color: var(--color-bg);
  font-size: 14px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s var(--ease-premium);
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(201, 162, 39, 0.3);
}

.action-btn.secondary {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text);
}

.action-btn.secondary:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
</style>
