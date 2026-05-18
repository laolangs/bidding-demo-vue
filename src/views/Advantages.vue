<template>
  <div class="advantages-page">
    <div class="page-banner">
      <h1>核心优势</h1>
      <p>行业领先的技术实力与服务保障</p>
    </div>
    <div class="page-content">
      <div class="advantages-grid">
        <div v-for="(adv, i) in advantages" :key="i" class="advantage-item">
          <div class="advantage-number">{{ adv.number }}</div>
          <div class="advantage-label">{{ adv.label }}</div>
          <div class="advantage-desc">{{ adv.desc }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { advantagesData } from "../mock/data";
const advantages = advantagesData;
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
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 20px;
}
.advantages-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.advantage-item {
  text-align: center;
  padding: 40px 20px;
  border-radius: 16px;
  background: linear-gradient(135deg, #f8faff 0%, #fff 100%);
  border: 1px solid #e8f0fe;
  transition: all 0.3s;
}
.advantage-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(26, 115, 232, 0.1);
}
.advantage-number {
  font-size: 42px;
  font-weight: 800;
  background: linear-gradient(135deg, #1a73e8, #4facfe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
}
.advantage-label {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}
.advantage-desc {
  font-size: 13px;
  color: #888;
}
@media (max-width: 768px) {
  .advantages-grid {
    grid-template-columns: 1fr;
  }
  .page-banner h1 {
    font-size: 32px;
  }
}
</style>
