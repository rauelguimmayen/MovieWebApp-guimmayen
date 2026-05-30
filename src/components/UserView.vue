<template>
  <div style="padding-top: 90px; padding-bottom: 60px;">
    <div class="page-header mb-5">
      <h1 class="page-title">
        <span class="accent-bar"></span>Movie Library
      </h1>
      <p class="page-subtitle">Explore our complete film collection</p>
    </div>
    <MovieSearch @searching="isSearching = $event" />

    <div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 mt-2" v-if="!isSearching">
      <MovieCard 
        v-for="movie in props.moviesData" 
        :key="movie._id" 
        :movieData="movie" 
      />
    </div>
  </div>
</template>

<script setup>
    import { ref } from 'vue'
    import MovieCard from '../components/MovieCard.vue';
    import MovieSearch from '../components/MovieSearch.vue';
    const isSearching = ref(false)
    const props = defineProps({
        moviesData: Array
    });
</script>

<style scoped>
.page-header {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.page-title {
  font-size: 2rem !important;
  font-weight: 700 !important;
  color: var(--c-white) !important;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 !important;
}

.accent-bar {
  display: inline-block;
  width: 4px;
  height: 24px;
  background: var(--c-accent);
  border-radius: 2px;
}

.page-subtitle {
  color: var(--c-muted);
  font-size: 0.9rem;
  margin: 0;
  padding-left: 16px;
}
</style>
