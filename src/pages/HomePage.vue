<script setup>
import { ref, computed, onMounted } from 'vue'
import MovieCard from '../components/MovieCard.vue'
import api from '../api.js'

const movies = ref([])

const featuredMovies = computed(() => movies.value.slice(0, 4))

onMounted(async () => {
  try {
    const { data } = await api.get('/movies/getMovies')
    movies.value = data.movies
  } catch (error) {
    console.error(error)
  }
})
</script>

<template>
  <div class="home-wrapper">

    <!-- Hero -->
    <div class="hero-section">
      <div class="hero-noise"></div>
      <div class="hero-content text-center hero-fade">
        <div class="hero-eyebrow">🎬 Your Streaming Destination</div>
        <h1 id="homebanner">
          Stream <span>Your</span> Story
        </h1>
        <p id="hometagline">
          Discover thousands of films. From blockbusters to hidden gems — all in one place.
        </p>
        <div class="hero-actions">
          <router-link id="homepagebutton" to="/movies" class="btn btn-lg">
            <i class="bi bi-play-fill me-2"></i>Browse Movies
          </router-link>
          <router-link to="/register" class="btn btn-ghost btn-lg ms-3">
            Join Free <i class="bi bi-arrow-right ms-1"></i>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Featured Section -->
    <div class="featured-section container-fluid px-4 px-md-5">
      <div class="section-header mb-4">
        <h2 class="section-title">
          <span class="accent-bar"></span>
          Featured Films
        </h2>
        <router-link to="/movies" class="section-link">
          View all <i class="bi bi-chevron-right"></i>
        </router-link>
      </div>

      <div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-md-4">
        <MovieCard
          v-for="movie in featuredMovies"
          :key="movie._id"
          :movieData="movie"
        />
      </div>

      <div class="text-center mt-5">
        <router-link id="homepagebutton" to="/movies" class="btn btn-lg px-5">
          Explore Full Library <i class="bi bi-arrow-right ms-2"></i>
        </router-link>
      </div>
    </div>

    <!-- Footer strip -->
    <div class="home-footer">
      <span>© 2026 101 Movies. All rights reserved.</span>
    </div>

  </div>
</template>

<style scoped>
.home-wrapper {
  min-height: 100vh !important;
  background: var(--c-bg) !important;
  position: relative !important;
  z-index: 1 !important;
}

/* Hero */
.hero-section {
  position: relative;
  padding: 140px 20px 80px;
  text-align: center;
  background: radial-gradient(ellipse 80% 60% at 50% -10%, rgba(229,9,20,0.18) 0%, transparent 70%),
              linear-gradient(180deg, #0f0008 0%, var(--c-bg) 100%);
  overflow: hidden;
}

.hero-noise {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
  opacity: 0.4;
}

.hero-eyebrow {
  display: inline-block;
  background: rgba(229,9,20,0.12);
  border: 1px solid rgba(229,9,20,0.3);
  color: var(--c-accent);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1px;
  padding: 6px 16px;
  border-radius: 100px;
  margin-bottom: 24px;
  text-transform: uppercase;
}

.hero-content {
  position: relative !important;
  z-index: 1 !important;
  max-width: 700px !important;
  margin: 0 auto !important;
}

#homebanner {
  font-family: 'Bebas Neue', sans-serif !important;
  font-size: clamp(3.5rem, 8vw, 7rem) !important;
  letter-spacing: 5px !important;
  line-height: 1 !important;
  color: #fff !important;
  text-shadow: 0 0 80px rgba(229,9,20,0.35) !important;
  margin-bottom: 20px !important;
  position: relative;
  z-index: 1 !important;
}

#homebanner span {
  color: var(--c-accent) !important;
}

.hero-actions {
  margin-top: 36px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-ghost {
  background: transparent !important;
  border: 1px solid rgba(255,255,255,0.2) !important;
  color: rgba(255,255,255,0.7) !important;
  font-weight: 500 !important;
  transition: 0.22s ease !important;
  border-radius: 8px !important;
}

.btn-ghost:hover {
  border-color: rgba(255,255,255,0.5) !important;
  color: #fff !important;
  background: rgba(255,255,255,0.05) !important;
}

/* Featured section */
.featured-section {
  padding: 60px 0 80px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--c-border);
}

.section-title {
  font-family: 'Outfit', sans-serif !important;
  font-size: 1.25rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.3px !important;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  color: var(--c-white) !important;
}

.accent-bar {
  display: inline-block;
  width: 4px;
  height: 20px;
  background: var(--c-accent);
  border-radius: 2px;
}

.section-link {
  color: var(--c-muted);
  font-size: 0.85rem;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.section-link:hover { color: var(--c-accent); }

/* Footer strip */
.home-footer {
  border-top: 1px solid var(--c-border);
  padding: 20px;
  text-align: center;
  color: var(--c-muted);
  font-size: 0.78rem;
}

/* Animation */
.hero-fade {
  animation: fadeDown 0.6s ease both;
}

@keyframes fadeDown {
  from { opacity: 0; transform: translateY(-24px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
