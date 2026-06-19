<template>
  <footer class="home-footer">
    <div class="footer-decoration"></div>
    
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="brand-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon>
            <line x1="12" y1="22" x2="12" y2="15.5"></line>
            <polyline points="22 8.5 12 15.5 2 8.5"></polyline>
            <polyline points="2 15.5 12 8.5 22 15.5"></polyline>
            <line x1="12" y1="2" x2="12" y2="8.5"></line>
          </svg>
        </div>
        <span class="brand-name">三亚紫金矿业文本分析平台</span>
        <p class="brand-desc">跨境矿业合规智能分析系统</p>
      </div>
      
      <nav class="footer-nav">
        <div class="nav-group">
          <h4>导航</h4>
          <ul>
            <li><RouterLink to="/">首页</RouterLink></li>
            <li><RouterLink to="/library">文本库</RouterLink></li>
            <li><RouterLink to="/keywords">关键词分析</RouterLink></li>
            <li><RouterLink to="/analysis">数据可视化</RouterLink></li>
            <li><RouterLink to="/about">项目介绍</RouterLink></li>
          </ul>
        </div>
        
        <div class="nav-group">
          <h4>资源</h4>
          <ul>
            <li><a href="#classification">合规分类</a></li>
            <li><a href="#keyword-analysis">关键词分析</a></li>
            <li><a href="#risk-assessment">风险评估</a></li>
            <li><a href="#data-sources">数据来源</a></li>
          </ul>
        </div>
        
        <div class="nav-group">
          <h4>关于</h4>
          <ul>
            <li><a href="#project">项目背景</a></li>
            <li><a href="#team">开发团队</a></li>
            <li><a href="#contact">联系方式</a></li>
          </ul>
        </div>
      </nav>
      
      <div class="footer-contact">
        <h4>联系我们</h4>
        <div class="contact-item">
          <IconGlyph name="mail" />
          <span>contact@zijinkuangye.com</span>
        </div>
        <div class="contact-item">
          <IconGlyph name="phone" />
          <span>0898-12345678</span>
        </div>
        <div class="contact-item">
          <IconGlyph name="map-pin" />
          <span>海南省三亚市</span>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>&copy; 2026 三亚紫金矿业文本分析平台. All rights reserved.</p>
      <div class="footer-links">
        <a href="#privacy">隐私政策</a>
        <a href="#terms">服务条款</a>
        <a href="#cookies">Cookie设置</a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import IconGlyph from '../library/IconGlyph.vue'
</script>

<style scoped>
.home-footer {
  position: relative;
  z-index: 3;
  padding: 60px clamp(20px, 5vw, 64px) 30px;
  background: 
    linear-gradient(180deg, var(--color-bg) 0%, #0f0815 100%);
}

.footer-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(201, 162, 39, 0.3), transparent);
}

.footer-inner {
  display: grid;
  grid-template-columns: 1.5fr 2fr 1fr;
  gap: 56px;
  max-width: 1240px;
  margin: 0 auto 40px;
}

.footer-brand {
  padding-right: 24px;
}

.brand-icon {
  display: inline-flex;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  background: rgba(201, 162, 39, 0.1);
  color: var(--color-primary);
  margin-bottom: 16px;
  transition: all 0.3s var(--ease-premium);
}

.brand-icon:hover {
  background: rgba(201, 162, 39, 0.15);
  transform: scale(1.05);
}

.brand-icon svg {
  width: 22px;
  height: 22px;
}

.brand-name {
  display: block;
  font-size: 20px;
  font-weight: 900;
  color: var(--color-text-light);
  margin-bottom: 8px;
}

.brand-desc {
  font-size: 14px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.6;
}

.footer-nav {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.nav-group h4 {
  font-size: 13px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 16px;
  letter-spacing: 0.05em;
  position: relative;
  padding-bottom: 8px;
}

.nav-group h4::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 24px;
  height: 2px;
  background: var(--color-primary);
  border-radius: var(--radius-full);
}

.nav-group ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-group li {
  margin-bottom: 12px;
}

.nav-group a {
  font-size: 14px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: all 0.3s var(--ease-premium);
  display: inline-block;
}

.nav-group a:hover {
  color: var(--color-primary);
  transform: translateX(4px);
}

.footer-contact {
  padding-left: 28px;
  border-left: 1px solid var(--color-border);
}

.footer-contact h4 {
  font-size: 13px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 16px;
  letter-spacing: 0.05em;
  position: relative;
  padding-bottom: 8px;
}

.footer-contact h4::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 24px;
  height: 2px;
  background: var(--color-primary);
  border-radius: var(--radius-full);
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  font-size: 14px;
  color: var(--color-text-muted);
  transition: color 0.3s var(--ease-premium);
}

.contact-item:hover {
  color: var(--color-primary);
}

.contact-item .icon-glyph {
  color: var(--color-primary);
  flex-shrink: 0;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 24px;
  border-top: 1px solid var(--color-border);
  max-width: 1240px;
  margin: 0 auto;
}

.footer-bottom p {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.4);
  margin: 0;
}

.footer-links {
  display: flex;
  gap: 28px;
}

.footer-links a {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.4);
  text-decoration: none;
  transition: color 0.3s var(--ease-premium);
}

.footer-links a:hover {
  color: var(--color-primary);
}

@media (max-width: 860px) {
  .footer-inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .footer-brand {
    padding-right: 0;
    text-align: center;
  }
  
  .footer-nav {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .nav-group h4::after {
    left: 50%;
    transform: translateX(-50%);
  }
  
  .footer-contact {
    border-left: none;
    padding-left: 0;
    padding-top: 24px;
    border-top: 1px solid var(--color-border);
    text-align: center;
  }
  
  .footer-contact h4::after {
    left: 50%;
    transform: translateX(-50%);
  }
  
  .contact-item {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .home-footer {
    padding: 48px clamp(20px, 5vw, 64px) 24px;
  }
  
  .footer-nav {
    grid-template-columns: 1fr;
    gap: 32px;
    text-align: center;
  }
  
  .nav-group h4::after {
    left: 50%;
    transform: translateX(-50%);
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: 14px;
    text-align: center;
  }
  
  .footer-links {
    gap: 20px;
  }
}
</style>
