<template>
  <div class="row">
    <div class="col my-5">
      <h1 class="text-center text-primary py-1">Movie List</h1>
      <MovieSearch @searching="isSearching = $event" />
    </div>
  </div>

  <div class="row" v-if="!isSearching">
    <MovieCard 
      v-for="movie in props.moviesData" 
      :key="movie._id" 
      :movieData="movie" 
    />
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