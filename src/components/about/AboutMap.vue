<template>
  <div class="about-map-wrapper">
    <div class="map-header">
      <h2>业务版图</h2>
      <p>海南紫金矿业在全球的业务布局与战略规划</p>
    </div>
    
    <div class="map-body">
      <div class="main-area">
        <div class="core-card">
          <div class="core-icon">🏭</div>
          <div class="core-title">海南自贸港</div>
          <div class="core-desc">区域总部 · 核心基地</div>
          <div class="core-count">8</div>
          <div class="core-label">重点项目</div>
        </div>
        
        <div class="divider-line"></div>
        
        <div class="regions-grid">
          <div class="region-item" v-for="region in regions" :key="region.name">
            <div class="region-flag">{{ region.icon }}</div>
            <div class="region-name">{{ region.name }}</div>
            <div class="region-desc">{{ region.desc }}</div>
            <div class="region-count">{{ region.count }}</div>
          </div>
        </div>
      </div>
      
      <div class="side-area">
        <div class="stats-box">
          <div class="stat-row" v-for="stat in stats" :key="stat.label">
            <span class="stat-icon">{{ stat.icon }}</span>
            <span class="stat-value">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
        
        <div class="sectors-box">
          <h4>业务板块</h4>
          <div class="sector-row" v-for="sector in sectors" :key="sector.name">
            <span class="sector-icon">{{ sector.icon }}</span>
            <span class="sector-name">{{ sector.name }}</span>
            <span class="sector-num">{{ sector.value }}</span>
          </div>
        </div>
        
        <div class="legend-box">
          <h4>图例</h4>
          <div class="legend-row">
            <span class="dot primary"></span>
            <span>核心区域</span>
          </div>
          <div class="legend-row">
            <span class="dot secondary"></span>
            <span>海外区域</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const regions = [
  { name: '全国', icon: '🇨🇳', count: '25', desc: '国内矿业基地' },
  { name: '东南亚', icon: '🌏', count: '6', desc: '东盟市场' },
  { name: '欧洲', icon: '🇪🇺', count: '4', desc: '技术合作' },
  { name: '南美', icon: '🇧🇷', count: '3', desc: '资源开发' },
  { name: '非洲', icon: '🇿🇦', count: '5', desc: '矿产勘探' },
]

const sectors = [
  { name: '矿产开发', icon: '⛏️', value: '12' },
  { name: '贸易物流', icon: '🚢', value: '8' },
  { name: '技术合作', icon: '🔬', value: '6' },
  { name: '资源勘探', icon: '🔍', value: '5' },
  { name: '投资运营', icon: '💰', value: '7' },
]

const stats = [
  { icon: '🌍', value: '51', label: '全球项目' },
  { icon: '📍', value: '6', label: '覆盖地区' },
  { icon: '📊', value: '5', label: '业务板块' },
  { icon: '📈', value: '120%', label: '年增长率' },
]
</script>

<style scoped>
.about-map-wrapper {
  padding: 24px;
}

.map-header {
  text-align: center;
  margin-bottom: 24px;
}

.map-header h2 {
  font-size: 24px;
  font-weight: 900;
  color: #fff;
  margin: 0 0 8px;
}

.map-header p {
  font-size: 13px;
  color: #888;
  margin: 0;
}

.map-body {
  display: flex;
  gap: 24px;
}

.main-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.core-card {
  background: linear-gradient(135deg, rgba(201, 162, 39, 0.2) 0%, rgba(201, 162, 39, 0.05) 100%);
  border: 1px solid rgba(201, 162, 39, 0.3);
  border-radius: 16px;
  padding: 24px;
  text-align: center;
}

.core-icon {
  font-size: 40px;
  margin-bottom: 8px;
}

.core-title {
  font-size: 18px;
  font-weight: 900;
  color: #c9a227;
  margin-bottom: 4px;
}

.core-desc {
  font-size: 12px;
  color: #888;
  margin-bottom: 16px;
}

.core-count {
  font-size: 40px;
  font-weight: 900;
  color: #fff;
}

.core-label {
  font-size: 12px;
  color: #888;
}

.divider-line {
  height: 1px;
  background: rgba(201, 162, 39, 0.2);
}

.regions-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.region-item {
  background: rgba(20, 20, 20, 0.6);
  border: 1px solid rgba(201, 162, 39, 0.15);
  border-radius: 12px;
  padding: 16px;
  text-align: center;
}

.region-flag {
  font-size: 24px;
  margin-bottom: 8px;
}

.region-name {
  font-size: 12px;
  font-weight: 700;
  color: #c9a227;
  margin-bottom: 4px;
}

.region-desc {
  font-size: 10px;
  color: #888;
  margin-bottom: 8px;
}

.region-count {
  font-size: 20px;
  font-weight: 900;
  color: #fff;
}

.side-area {
  width: 280px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stats-box {
  background: rgba(20, 20, 20, 0.6);
  border: 1px solid rgba(201, 162, 39, 0.15);
  border-radius: 12px;
  padding: 16px;
}

.stat-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
}

.stat-icon {
  font-size: 16px;
}

.stat-value {
  font-size: 18px;
  font-weight: 900;
  color: #c9a227;
}

.stat-label {
  font-size: 11px;
  color: #888;
}

.sectors-box {
  background: rgba(20, 20, 20, 0.6);
  border: 1px solid rgba(201, 162, 39, 0.15);
  border-radius: 12px;
  padding: 16px;
}

.sectors-box h4 {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 12px;
}

.sector-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0;
}

.sector-icon {
  font-size: 14px;
}

.sector-name {
  font-size: 11px;
  color: #ccc;
  flex: 1;
  margin-left: 8px;
}

.sector-num {
  font-size: 14px;
  font-weight: 900;
  color: #c9a227;
}

.legend-box {
  background: rgba(20, 20, 20, 0.6);
  border: 1px solid rgba(201, 162, 39, 0.15);
  border-radius: 12px;
  padding: 16px;
}

.legend-box h4 {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 12px;
}

.legend-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 11px;
  color: #888;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.dot.primary {
  background: #c9a227;
}

.dot.secondary {
  background: rgba(201, 162, 39, 0.4);
  border: 1px solid #c9a227;
}

@media (max-width: 1024px) {
  .map-body {
    flex-direction: column;
  }
  
  .side-area {
    width: 100%;
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .stats-box, .sectors-box, .legend-box {
    flex: 1;
    min-width: 200px;
  }
}

@media (max-width: 768px) {
  .regions-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 560px) {
  .regions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .side-area {
    flex-direction: column;
  }
  
  .stats-box, .sectors-box, .legend-box {
    width: 100%;
    min-width: auto;
  }
}

@media (max-width: 400px) {
  .regions-grid {
    grid-template-columns: 1fr;
  }
}
</style>
