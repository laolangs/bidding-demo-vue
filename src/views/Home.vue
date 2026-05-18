<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero">
      <canvas ref="heroCanvas" class="hero-canvas"></canvas>
      <div class="hero-content">
        <h1 class="hero-title">{{ hero.title }}</h1>
        <p class="hero-subtitle">{{ hero.subtitle }}</p>
        <router-link :to="hero.ctaPath" class="hero-btn">{{
          hero.ctaText
        }}</router-link>
      </div>
      <div class="hero-scroll-hint">向下滚动</div>
    </section>

    <!-- Solutions Preview -->
    <section class="section solutions-preview">
      <div class="section-inner">
        <h2 class="section-title">解决方案</h2>
        <div class="section-title-line"></div>
        <p class="section-desc">基于 AI + 大数据的全链路城市治理方案</p>
        <div class="solutions-grid">
          <div
            v-for="s in solutions"
            :key="s.id"
            class="solution-card"
            @click="$router.push(`/solutions?id=${s.id}`)"
          >
            <div class="solution-icon">
              <SvgIcon :name="s.icon" />
            </div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.desc }}</p>
          </div>
        </div>
        <div class="section-more">
          <router-link to="/solutions">查看全部方案 →</router-link>
        </div>
      </div>
    </section>

    <!-- Advantages Preview -->
    <section class="section advantages-preview">
      <div class="section-inner">
        <h2 class="section-title">核心优势</h2>
        <div class="section-title-line"></div>
        <p class="section-desc">行业领先的技术实力与服务保障</p>
        <div class="advantages-grid">
          <div v-for="(adv, i) in advantages" :key="i" class="advantage-item">
            <div class="advantage-number">{{ adv.number }}</div>
            <div class="advantage-label">{{ adv.label }}</div>
            <div class="advantage-desc">{{ adv.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Cases Preview -->
    <section class="section cases-preview">
      <div class="section-inner">
        <h2 class="section-title">成功案例</h2>
        <div class="section-title-line"></div>
        <p class="section-desc">多城市落地验证，成效显著</p>
        <div class="cases-grid">
          <div
            v-for="c in cases"
            :key="c.id"
            class="case-card"
            @click="$router.push(`/cases?id=${c.id}`)"
          >
            <div class="case-header">
              <h3>{{ c.client }}</h3>
              <p>{{ c.project }}</p>
            </div>
            <div class="case-body">
              <div v-for="(stat, j) in c.stats" :key="j" class="case-stat">
                <span class="case-stat-label">{{ stat.label }}</span>
                <span class="case-stat-value">{{ stat.value }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="section-more">
          <router-link to="/cases">查看全部案例 →</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import {
  heroData,
  solutionsData,
  advantagesData,
  casesData,
} from "../mock/data";
import SvgIcon from "../components/SvgIcon.vue";

const hero = heroData;
const solutions = solutionsData;
const advantages = advantagesData;
const cases = casesData;

const heroCanvas = ref(null);
let particles = [];
let animFrameId = null;

const initParticles = () => {
  const canvas = heroCanvas.value;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = (canvas.width = canvas.offsetWidth);
  const h = (canvas.height = canvas.offsetHeight);
  particles = [];
  const count = Math.min(80, Math.floor((w * h) / 15000));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2 + 1,
    });
  }
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.fill();
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255,255,255,${(1 - dist / 150) * 0.3})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    animFrameId = requestAnimationFrame(draw);
  };
  draw();
};

onMounted(() => {
  initParticles();
  window.addEventListener("resize", initParticles);
});
onUnmounted(() => {
  if (animFrameId) cancelAnimationFrame(animFrameId);
  window.removeEventListener("resize", initParticles);
});
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: linear-gradient(135deg, #0a1628 0%, #1a3a6c 40%, #1a73e8 100%);
  overflow: hidden;
}
.hero-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.4;
}
.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 0 20px;
}
.hero-title {
  font-size: 64px;
  font-weight: 800;
  color: #fff;
  margin-bottom: 20px;
  letter-spacing: 6px;
  animation: fadeInUp 1s ease;
}
.hero-subtitle {
  font-size: 26px;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 40px;
  animation: fadeInUp 1s ease 0.2s both;
}
.hero-btn {
  display: inline-block;
  padding: 14px 48px;
  background: #fff;
  color: #1a73e8;
  border-radius: 30px;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s;
  animation: fadeInUp 1s ease 0.4s both;
}
.hero-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}
.hero-scroll-hint {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  animation: bounce 2s infinite;
  z-index: 2;
}
.hero-scroll-hint::after {
  content: "";
  display: block;
  width: 20px;
  height: 20px;
  border-right: 2px solid rgba(255, 255, 255, 0.6);
  border-bottom: 2px solid rgba(255, 255, 255, 0.6);
  transform: rotate(45deg);
  margin: 10px auto 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes bounce {
  0%,
  100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(10px);
  }
}

.section {
  padding: 100px 20px;
}
.section-inner {
  max-width: 1200px;
  margin: 0 auto;
}
.section-title {
  text-align: center;
  font-size: 36px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 8px;
}
.section-title-line {
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #1a73e8, #4facfe);
  margin: 12px auto 0;
  border-radius: 2px;
}
.section-desc {
  text-align: center;
  font-size: 16px;
  color: #888;
  margin-bottom: 60px;
}
.section-more {
  text-align: center;
  margin-top: 40px;
}
.section-more a {
  color: #1a73e8;
  font-weight: 600;
  font-size: 15px;
  transition: opacity 0.3s;
}
.section-more a:hover {
  opacity: 0.7;
}

.solutions-preview,
.cases-preview {
  background: #f8faff;
}

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.solution-card {
  background: #fff;
  border-radius: 16px;
  padding: 40px 28px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition: all 0.3s;
  border: 1px solid #f0f0f0;
  cursor: pointer;
}
.solution-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(26, 115, 232, 0.15);
  border-color: #1a73e8;
}
.solution-icon {
  width: 72px;
  height: 72px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #e8f0fe, #d2e3fc);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.solution-card h3 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #1a1a2e;
}
.solution-card p {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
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

.cases-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.case-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition: all 0.3s;
  cursor: pointer;
}
.case-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 40px rgba(26, 115, 232, 0.12);
}
.case-header {
  background: linear-gradient(135deg, #1a73e8, #4facfe);
  padding: 32px 28px;
  color: #fff;
}
.case-header h3 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 6px;
}
.case-header p {
  font-size: 13px;
  opacity: 0.85;
}
.case-body {
  padding: 28px;
}
.case-stat {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}
.case-stat:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}
.case-stat-label {
  font-size: 13px;
  color: #888;
}
.case-stat-value {
  font-size: 15px;
  font-weight: 700;
  color: #1a73e8;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 36px;
    letter-spacing: 2px;
  }
  .hero-subtitle {
    font-size: 16px;
  }
  .solutions-grid,
  .advantages-grid,
  .cases-grid {
    grid-template-columns: 1fr;
  }
  .section {
    padding: 60px 16px;
  }
  .section-title {
    font-size: 28px;
  }
}
</style>
