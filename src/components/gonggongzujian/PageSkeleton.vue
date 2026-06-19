<template>
  <div class="skeleton-wrapper">
    <div class="skeleton-header">
      <div class="skeleton-logo"></div>
      <div class="skeleton-nav">
        <div class="skeleton-nav-item"></div>
        <div class="skeleton-nav-item"></div>
        <div class="skeleton-nav-item"></div>
        <div class="skeleton-nav-item"></div>
      </div>
    </div>

    <div class="skeleton-hero">
      <div class="skeleton-title"></div>
      <div class="skeleton-subtitle"></div>
      <div class="skeleton-buttons">
        <div class="skeleton-btn"></div>
        <div class="skeleton-btn"></div>
      </div>
    </div>

    <div class="skeleton-section">
      <div class="skeleton-section-title"></div>
      <div class="skeleton-cards">
        <div class="skeleton-card" v-for="i in 4" :key="i">
          <div class="skeleton-card-icon"></div>
          <div class="skeleton-card-title"></div>
          <div class="skeleton-card-desc"></div>
        </div>
      </div>
    </div>

    <div class="skeleton-section">
      <div class="skeleton-section-title"></div>
      <div class="skeleton-charts">
        <div class="skeleton-chart"></div>
        <div class="skeleton-chart"></div>
        <div class="skeleton-chart"></div>
        <div class="skeleton-chart"></div>
      </div>
    </div>

    <div class="skeleton-footer">
      <div class="skeleton-footer-content"></div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.skeleton-wrapper {
  padding: 40px;
  max-width: 1440px;
  margin: 0 auto;
}

.skeleton-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 60px;
}

.skeleton-logo {
  width: 120px;
  height: 40px;
  background: linear-gradient(90deg, rgba(201, 162, 39, 0.1) 25%, rgba(201, 162, 39, 0.2) 50%, rgba(201, 162, 39, 0.1) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-lg);
}

.skeleton-nav {
  display: flex;
  gap: 16px;
}

.skeleton-nav-item {
  width: 80px;
  height: 32px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.05) 25%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0.05) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}

.skeleton-hero {
  text-align: center;
  margin-bottom: 80px;
}

.skeleton-title {
  width: 60%;
  height: 48px;
  margin: 0 auto 16px;
  background: linear-gradient(90deg, rgba(201, 162, 39, 0.1) 25%, rgba(201, 162, 39, 0.2) 50%, rgba(201, 162, 39, 0.1) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-lg);
}

.skeleton-subtitle {
  width: 40%;
  height: 24px;
  margin: 0 auto 32px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.05) 25%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0.05) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}

.skeleton-buttons {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.skeleton-btn {
  width: 160px;
  height: 48px;
  background: linear-gradient(90deg, rgba(201, 162, 39, 0.2) 25%, rgba(201, 162, 39, 0.3) 50%, rgba(201, 162, 39, 0.2) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-lg);
}

.skeleton-section {
  margin-bottom: 60px;
}

.skeleton-section-title {
  width: 200px;
  height: 32px;
  margin-bottom: 24px;
  background: linear-gradient(90deg, rgba(201, 162, 39, 0.1) 25%, rgba(201, 162, 39, 0.2) 50%, rgba(201, 162, 39, 0.1) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}

.skeleton-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.skeleton-card {
  padding: 24px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
}

.skeleton-card-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
  background: linear-gradient(90deg, rgba(201, 162, 39, 0.1) 25%, rgba(201, 162, 39, 0.2) 50%, rgba(201, 162, 39, 0.1) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-lg);
}

.skeleton-card-title {
  width: 70%;
  height: 24px;
  margin-bottom: 8px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.05) 25%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0.05) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}

.skeleton-card-desc {
  width: 100%;
  height: 18px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.03) 25%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.03) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}

.skeleton-charts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.skeleton-chart {
  height: 200px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
}

.skeleton-chart::after {
  content: '';
  width: 80%;
  height: 80%;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.03) 25%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.03) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-lg);
}

.skeleton-footer {
  margin-top: 60px;
  padding-top: 40px;
  border-top: 1px solid var(--color-border);
}

.skeleton-footer-content {
  width: 100%;
  height: 60px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.03) 25%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.03) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-lg);
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@media (max-width: 1024px) {
  .skeleton-cards,
  .skeleton-charts {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 700px) {
  .skeleton-nav {
    display: none;
  }

  .skeleton-cards,
  .skeleton-charts {
    grid-template-columns: 1fr;
  }

  .skeleton-title {
    width: 100%;
  }

  .skeleton-subtitle {
    width: 100%;
  }
}
</style>
