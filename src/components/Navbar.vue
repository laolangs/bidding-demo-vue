<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="navbar-inner">
      <router-link to="/" class="logo">XX<span>科技</span></router-link>
      <ul class="nav-links" v-show="!isMobile || menuOpen">
        <li v-for="link in navLinks" :key="link.path">
          <router-link
            :to="link.path"
            :class="{ active: currentPath === link.path }"
            @click="menuOpen = false"
          >
            {{ link.label }}
          </router-link>
        </li>
      </ul>
      <button
        v-if="isMobile"
        class="mobile-menu-btn"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? "✕" : "☰" }}
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { navLinks } from "../mock/data";

const route = useRoute();
const currentPath = computed(() => route.path);
const isScrolled = ref(false);
const isMobile = ref(window.innerWidth <= 768);
const menuOpen = ref(false);

const onScroll = () => {
  isScrolled.value = window.pageYOffset > 50;
};
const onResize = () => {
  isMobile.value = window.innerWidth <= 768;
  if (!isMobile.value) menuOpen.value = false;
};

onMounted(() => {
  window.addEventListener("scroll", onScroll);
  window.addEventListener("resize", onResize);
});
onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onResize);
});
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  transition: box-shadow 0.3s;
}
.navbar.scrolled {
  box-shadow: 0 2px 30px rgba(0, 0, 0, 0.12);
}
.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}
.logo {
  font-size: 22px;
  font-weight: 700;
  color: #1a73e8;
  letter-spacing: 2px;
}
.logo span {
  color: #333;
}
.nav-links {
  display: flex;
  gap: 28px;
  list-style: none;
}
.nav-links a {
  font-size: 15px;
  font-weight: 500;
  color: #555;
  transition: color 0.3s;
  position: relative;
  padding-bottom: 4px;
}
.nav-links a:hover,
.nav-links a.active {
  color: #1a73e8;
}
.nav-links a.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: #1a73e8;
}
.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #333;
}
@media (max-width: 768px) {
  .nav-links {
    position: absolute;
    top: 70px;
    left: 0;
    right: 0;
    flex-direction: column;
    background: #fff;
    padding: 20px;
    gap: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  }
  .mobile-menu-btn {
    display: block;
  }
}
</style>
