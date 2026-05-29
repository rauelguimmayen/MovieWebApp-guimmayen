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
  <div class="max-w-7xl mx-auto px-4 pb-8" style="padding-top: 70px;">

    <!-- Hero -->
    <div class="mb-10 text-center hero-fade">
      <h1 id="homebanner" class="text-4xl md:text-6xl font-black tracking-tight mb-3">
        Stream <span class="text-primary">Your</span> Story
      </h1>
      <p id="hometagline" class="text-muted text-lg max-w-xl mx-auto">
        Your gateway to the ultimate film collection.
      </p>
    </div>

    <!-- 4 Featured Moviess -->
    <div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4 mb-5">
      <MovieCard
        v-for="movie in featuredMovies"
        :key="movie._id"
        :movieData="movie"
      />
    </div>

    
    <div class="text-center">
      <router-link id="homepagebutton" to="/movies" class="btn btn-primary btn-lg px-5">
        View All Movies <i class="bi bi-arrow-right ms-2"></i>
      </router-link>
    </div>

  </div>
</template>

<style scoped>
.hero-fade {
  animation: fadeDown 0.5s ease both;
}
@keyframes fadeDown {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>