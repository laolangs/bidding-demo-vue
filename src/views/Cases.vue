<template>
  <div class="cases-page">
    <div class="page-banner">
      <h1>成功案例</h1>
      <p>多城市落地验证，成效显著</p>
    </div>
    <div class="page-content">
      <div class="cases-list">
        <div
          v-for="c in cases"
          :key="c.id"
          class="case-card"
          :id="`case-${c.id}`"
        >
          <div class="case-header">
            <h3>{{ c.client }}</h3>
            <p>{{ c.project }}</p>
          </div>
          <div class="case-body">
            <div class="case-stats">
              <div v-for="(stat, j) in c.stats" :key="j" class="case-stat">
                <span class="case-stat-label">{{ stat.label }}</span>
                <span class="case-stat-value">{{ stat.value }}</span>
              </div>
            </div>
            <p class="case-desc">{{ c.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { casesData } from "../mock/data";

const cases = casesData;
const route = useRoute();

onMounted(() => {
  const id = route.query.id;
  if (id) {
    const el = document.getElementById(`case-${id}`);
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
.cases-list {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.case-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  display: flex;
}
.case-header {
  flex-shrink: 0;
  width: 280px;
  background: linear-gradient(135deg, #1a73e8, #4facfe);
  padding: 40px 28px;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.case-header h3 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 8px;
}
.case-header p {
  font-size: 14px;
  opacity: 0.85;
}
.case-body {
  flex: 1;
  padding: 32px;
}
.case-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}
.case-stat {
  text-align: center;
}
.case-stat-label {
  display: block;
  font-size: 12px;
  color: #888;
  margin-bottom: 4px;
}
.case-stat-value {
  font-size: 20px;
  font-weight: 700;
  color: #1a73e8;
}
.case-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
}
@media (max-width: 768px) {
  .case-card {
    flex-direction: column;
  }
  .case-header {
    width: 100%;
    padding: 28px 20px;
  }
  .case-stats {
    grid-template-columns: 1fr;
  }
  .page-banner h1 {
    font-size: 32px;
  }
}
</style>
