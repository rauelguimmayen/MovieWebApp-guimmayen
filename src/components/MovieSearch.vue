<template>
  <div class="container py-4">
    <button v-if="hasSearched" :to="{ name: 'Movies'}" class="btn btn-outline-secondary btn-sm mb-3" @click="clearSearch">
  ✕ Clear Search </button>
    <!-- Search by Name -->
    <form @submit.prevent="searchByName" class="mb-4">
      <div class="input-group">
        <input type="text" v-model="movieName" class="form-control" placeholder="Search Movies..." required/>
        <button class="btn btn-primary" type="submit" :disabled="isLoading">
          {{ isLoading ? "Searching..." : "Search" }}
        </button>
      </div>
    </form>


    <!-- Results -->
    <div v-if="movies.length">
      <h5>Results:</h5>
      <div class="row">
        <MovieCard v-for="movie in movies" :key="movie._id" :movieData="movie" />
      </div>
    </div>
    <div v-else-if="!isLoading && hasSearched">
      <p class="text-muted">No movies found.</p>
    </div>

  </div>
</template>


<script setup>
import { ref } from 'vue';
import { Notyf } from 'notyf';
import api from '../api.js';
import MovieCard from './MovieCard.vue';

const notyf = new Notyf();

// shared
const movies = ref([]);
const isLoading = ref(false);
const hasSearched = ref(false);

// search by name
const movieName = ref("");


const emit = defineEmits(['searching'])

const clearSearch = () => {
  movies.value = []
  hasSearched.value = false
  movieName.value = ""
  emit('searching', false)
}
const searchByName = async () => {
  if (!movieName.value.trim()) {
    notyf.error("Please enter a movie name");
    return;
  }
  emit('searching', true);
  isLoading.value = true;
  hasSearched.value = true;
  try {
    const { data } = await api.get('/movies/getMovies');
    const allMovies = data.movies || [];
    movies.value = allMovies.filter(m =>
      m.title.toLowerCase().includes(movieName.value.trim().toLowerCase())
    );
    if (!movies.value.length) notyf.error("No movies found");
    else notyf.success(`Found ${movies.value.length} movie(s).`);
  } catch (error) {
    notyf.error("Something went wrong while searching.");
  } finally {
    isLoading.value = false;
  }
}
</script>