<template>
    <div id="addmovie" class="container my-5" style="max-width: 500px">
        <h1 class="text-center text-primary mt-5">Add New Movie</h1>
        <form v-on:submit.prevent="handleSubmit">
            <div class="mb-3">
                <label for="movieTitleInput" class="form-label">Movie Title</label>
                <input type="text" class="form-control" id="movieTitleInput" v-model="title" />
            </div>
            <div class="mb-3">
                <label for="movieDirector" class="form-label">Director</label>
                <input type="text" class="form-control" id="movieDirector" v-model="director" />
            </div>
            <div class="mb-3">
                <label for="movieYear" class="form-label">Year</label>
                <input type="number" class="form-control" id="movieYear" v-model="year" />
            </div>
            <div class="mb-3">
                <label for="movieDescription" class="form-label">Description</label>
                <textarea class="form-control" id="movieDescription" v-model="description" rows="5"></textarea>
            </div>
            <div class="mb-3">
                <label for="movieGenre" class="form-label">Genre</label>
                <input type="text" class="form-control" id="movieGenre" v-model="genre" />
            </div>
            <button type="submit" class="btn btn-primary" v-if="isEnabled">Add Movie</button>
            <button type="submit" class="btn btn-danger" disabled v-else>Add Movie</button>
        </form>
    </div>
</template>

<script setup>
import { ref, onBeforeMount, watch } from "vue";
import { storeToRefs } from "pinia";
import { Notyf } from "notyf";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";
import api from "../api";

const notyf = new Notyf();
const router = useRouter();

const globalStore = useGlobalStore();
const { user } = storeToRefs(globalStore);

const title = ref("");
const director = ref("");
const year = ref("");
const description = ref("");
const genre = ref("");
const isEnabled = ref(false);

watch([title, director, year, description, genre], (currentValue) => {
    if (currentValue.every((input) => input !== "" && input !== 0)) {
        isEnabled.value = true;
    } else {
        isEnabled.value = false;
    }
});

async function handleSubmit() {
    const movie = {
        title: title.value,
        director: director.value,
        year: year.value,
        description: description.value,
        genre: genre.value
    };
    try {
        const response = await api.post("/movies/addMovie", movie);
        if (response.status === 201) {
            notyf.success(response.data.message);
            router.push({ path: "/movies" });
        } else {
            notyf.error(response.data.message);
        }
    } catch (error) {
        if (error.response?.status === 409) {
            notyf.error(error.response.data.message);
        } else {
            console.error(error);
            notyf.error("Error adding movie. Please contact administrator.");
        }
    }
}

onBeforeMount(() => {
    if (!user.value?.token || !user.value?.isAdmin) {
        router.push({ path: "/movies" });
    }
});
</script>