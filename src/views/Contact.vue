<template>
  <div class="contact-page">
    <div class="page-banner">
      <h1>联系我们</h1>
      <p>期待与您携手，共建智慧城市</p>
    </div>
    <div class="page-content">
      <div class="contact-grid">
        <div class="contact-item">
          <SvgIcon name="phone" size="32" color="rgba(255,255,255,0.8)" />
          <h4>服务热线</h4>
          <p>{{ company.phone }}</p>
        </div>
        <div class="contact-item">
          <SvgIcon name="email" size="32" color="rgba(255,255,255,0.8)" />
          <h4>商务邮箱</h4>
          <p>{{ company.email }}</p>
        </div>
        <div class="contact-item">
          <SvgIcon name="location" size="32" color="rgba(255,255,255,0.8)" />
          <h4>公司地址</h4>
          <p>{{ company.address }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { companyInfo } from "../mock/data";
import SvgIcon from "../components/SvgIcon.vue";
const company = companyInfo;
</script>

<style scoped>
.page-banner {
  background: linear-gradient(135deg, #0a1628, #1a3a6c);
  padding: 100px 20px 60px;
  text-align: center;
  color: #fff;
}
.page-banner h1 {
  font-size: 42px;
  font-weight: 800;
  margin-bottom: 16px;
}
.page-banner p {
  font-size: 18px;
  opacity: 0.8;
}
.page-content {
  background: linear-gradient(135deg, #0a1628, #1a3a6c);
  padding: 0 20px 80px;
}
.contact-grid {
  max-width: 900px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.contact-item {
  text-align: center;
  padding: 32px 20px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.contact-item h4 {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin: 16px 0 8px;
}
.contact-item p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}
@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
  .page-banner h1 {
    font-size: 32px;
  }
}
</style>
