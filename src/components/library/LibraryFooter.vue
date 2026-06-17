<template>
  <footer class="library-footer">
    <div class="footer-inner">
      <div class="footer-brand">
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
import IconGlyph from './IconGlyph.vue'
</script>

<style scoped>
.library-footer {
  position: relative;
  padding: 60px clamp(20px, 5vw, 64px) 30px;
  background: 
    linear-gradient(180deg, var(--color-bg-soft) 0%, #060d18 100%);
  border-top: 1px solid var(--color-border);
  margin-top: 60px;
}

.footer-inner {
  display: grid;
  grid-template-columns: 1.5fr 2fr 1fr;
  gap: 48px;
  max-width: 1240px;
  margin: 0 auto 40px;
}

.footer-brand {
  padding-right: 20px;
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
}

.footer-nav {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.nav-group h4 {
  font-size: 13px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 16px;
  letter-spacing: 0.05em;
}

.nav-group ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-group li {
  margin-bottom: 10px;
}

.nav-group a {
  font-size: 14px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color 0.3s var(--ease-premium);
}

.nav-group a:hover {
  color: var(--color-primary);
}

.footer-contact {
  padding-left: 20px;
  border-left: 1px solid var(--color-border);
}

.footer-contact h4 {
  font-size: 13px;
  font-weight: 900;
  color: var(--color-text-light);
  margin: 0 0 16px;
  letter-spacing: 0.05em;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 14px;
  color: var(--color-text-muted);
}

.contact-item .icon-glyph {
  color: var(--color-primary);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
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
  gap: 24px;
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
    gap: 32px;
  }
  
  .footer-nav {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .footer-contact {
    border-left: none;
    padding-left: 0;
    padding-top: 20px;
    border-top: 1px solid var(--color-border);
  }
}

@media (max-width: 640px) {
  .footer-nav {
    grid-template-columns: 1fr;
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
  
  .footer-links {
    gap: 16px;
  }
}
</style>
