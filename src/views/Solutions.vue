<template>
  <div class="solutions-page">
    <div class="page-banner">
      <h1>解决方案</h1>
      <p>基于 AI + 大数据的全链路城市治理方案</p>
    </div>
    <div class="page-content">
      <div
        class="solution-detail"
        v-for="s in solutions"
        :key="s.id"
        :id="`solution-${s.id}`"
      >
        <div class="solution-icon-lg">
          <SvgIcon :name="s.icon" size="48" />
        </div>
        <div class="solution-info">
          <h2>{{ s.title }}</h2>
          <p class="solution-short">{{ s.desc }}</p>
          <p class="solution-full">{{ s.detail }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { solutionsData } from "../mock/data";
import SvgIcon from "../components/SvgIcon.vue";

const solutions = solutionsData;
const route = useRoute();

onMounted(() => {
  const id = route.query.id;
  if (id) {
    const el = document.getElementById(`solution-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
});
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
.solution-detail {
  display: flex;
  gap: 32px;
  padding: 40px 0;
  border-bottom: 1px solid #f0f0f0;
}
.solution-detail:last-child {
  border-bottom: none;
}
.solution-icon-lg {
  flex-shrink: 0;
  width: 96px;
  height: 96px;
  background: linear-gradient(135deg, #e8f0fe, #d2e3fc);
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.solution-info h2 {
  font-size: 26px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
}
.solution-short {
  font-size: 16px;
  color: #555;
  margin-bottom: 12px;
  line-height: 1.8;
}
.solution-full {
  font-size: 14px;
  color: #888;
  line-height: 1.8;
}
@media (max-width: 768px) {
  .solution-detail {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .page-banner h1 {
    font-size: 32px;
  }
}
</style>
