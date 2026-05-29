<script setup>
import { reactive, watch } from 'vue';
import api from '../api.js';

import UserView from '../components/UserView.vue';
import AdminView from '../components/AdminView.vue';
import { useGlobalStore } from '../stores/global.js';



import { storeToRefs } from 'pinia';
const globalStore = useGlobalStore();
const { user } = storeToRefs(globalStore);
const movies = reactive({ data: [] });

const fetchMovies = async () => {
    let { data } = await api.get('/movies/getMovies');
    movies.data = data.movies;
};

watch(user, fetchMovies, { immediate: true });

const handleUpdateMovie = async ({ id, updatedData }) => {
    console.log('Sending update:', updatedData)
  try {
    await api.patch(`/movies/updateMovie/${id}`, updatedData);
    await fetchMovies();
  } catch (err) {
    console.error('Update failed:', err.response?.data || err.message);
  }
};
const handleDeleteMovie = async ({ id }) => {
  try {
    await api.delete(`/movies/deleteMovie/${id}`)
    await fetchMovies()
  } catch (err) {
    console.error('Delete failed:', err.response?.data || err.message)
  }
}

</script>
<template>
    <div class="container">
        <AdminView
            v-if="user.isAdmin"
            :moviesData="movies.data"
            @update-movie="handleUpdateMovie"
            @delete-movie="handleDeleteMovie"   
        />
        <UserView v-if="!user.isAdmin" :moviesData="movies.data" />
    </div>
</template>