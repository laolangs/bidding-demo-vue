<template>
  <div class="architecture-page">
    <div class="page-banner">
      <h1>{{ arch.title }}</h1>
      <p>{{ arch.subtitle }}</p>
    </div>
    <div class="page-content">
      <div class="arch-diagram">
        <div
          v-for="(layer, i) in arch.layers"
          :key="layer.name"
          class="arch-layer-wrap"
        >
          <div class="arch-layer" :class="`arch-layer-${layer.color}`">
            <div class="arch-layer-title">{{ layer.name }}</div>
            <div class="arch-layer-items">
              <div v-for="item in layer.items" :key="item" class="arch-item">
                {{ item }}
              </div>
            </div>
          </div>
          <div v-if="i < arch.layers.length - 1" class="arch-arrow"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { architectureData } from "../mock/data";
const arch = architectureData;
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
  max-width: 900px;
  margin: 0 auto;
  padding: 60px 20px;
}
.arch-diagram {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}
.arch-layer-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.arch-layer {
  width: 100%;
  border-radius: 12px;
  padding: 28px 32px;
  text-align: center;
}
.arch-layer-app {
  background: linear-gradient(135deg, #1a73e8, #4facfe);
}
.arch-layer-platform {
  background: linear-gradient(135deg, #3a7bd5, #6dd5ed);
  margin: 0 40px;
  width: calc(100% - 80px);
}
.arch-layer-sense {
  background: linear-gradient(135deg, #5b9bd5, #89d4ff);
  margin: 0 80px;
  width: calc(100% - 160px);
}
.arch-layer-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 12px;
  color: #fff;
}
.arch-layer-items {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}
.arch-item {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 8px 20px;
  font-size: 14px;
  color: #fff;
  font-weight: 500;
}
.arch-arrow {
  width: 2px;
  height: 24px;
  background: #ccc;
  position: relative;
  margin: 8px 0;
}
.arch-arrow::after {
  content: "";
  position: absolute;
  bottom: -4px;
  left: -4px;
  width: 10px;
  height: 10px;
  border-right: 2px solid #ccc;
  border-bottom: 2px solid #ccc;
  transform: rotate(45deg);
}
@media (max-width: 768px) {
  .arch-layer-platform,
  .arch-layer-sense {
    margin: 0 !important;
    width: 100% !important;
  }
  .arch-layer-items {
    flex-direction: column;
    align-items: center;
  }
  .page-banner h1 {
    font-size: 32px;
  }
}
</style>
