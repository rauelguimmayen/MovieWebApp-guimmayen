<template>
    <div class="add-movie-page">
      <div class="container d-flex align-items-center justify-content-center" style="min-height: calc(100vh - 70px); padding-top: 90px; padding-bottom: 60px;">
        <div class="add-movie-card">

          <div class="mb-4">
            <h1 class="page-form-title">
              <i class="bi bi-plus-circle me-2" style="color: var(--c-accent);"></i>Add New Movie
            </h1>
            <p class="page-form-sub">Fill in the details to add a film to the library</p>
          </div>

          <form id="addproduct" v-on:submit.prevent="handleSubmit" style="background: none !important; border: none !important; box-shadow: none !important; padding: 0 !important;">
            <div class="mb-4">
              <label for="movieTitleInput" class="form-label">Movie Title</label>
              <input type="text" class="form-control" id="movieTitleInput" placeholder="e.g. The Dark Knight" v-model="title" />
            </div>
            <div class="mb-4">
              <label for="movieDirector" class="form-label">Director</label>
              <input type="text" class="form-control" id="movieDirector" placeholder="e.g. Christopher Nolan" v-model="director" />
            </div>
            <div class="mb-4">
              <label for="movieYear" class="form-label">Release Year</label>
              <input type="number" class="form-control" id="movieYear" placeholder="e.g. 2008" v-model="year" />
            </div>
            <div class="mb-4">
              <label for="movieDescription" class="form-label">Description</label>
              <textarea class="form-control" id="movieDescription" placeholder="Brief synopsis of the movie..." v-model="description" rows="4"></textarea>
            </div>
            <div class="mb-5">
              <label for="movieGenre" class="form-label">Genre</label>
              <input type="text" class="form-control" id="movieGenre" placeholder="e.g. Action, Thriller" v-model="genre" />
            </div>
            <div class="d-grid">
              <button type="submit" class="btn btn-primary btn-add" v-if="isEnabled">
                <i class="bi bi-film me-2"></i>Add to Library
              </button>
              <button type="submit" class="btn btn-primary btn-add" disabled v-else>
                <i class="bi bi-film me-2"></i>Add to Library
              </button>
            </div>
          </form>

        </div>
      </div>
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

<style scoped>
.add-movie-page {
  background: var(--c-bg);
  min-height: 100vh;
}

.add-movie-card {
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 16px;
  padding: 48px 44px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 24px 80px rgba(0,0,0,0.6);
  animation: fadeUp 0.5s ease both;
}

.page-form-title {
  font-size: 1.6rem !important;
  font-weight: 700 !important;
  color: var(--c-white) !important;
  margin-bottom: 6px !important;
}

.page-form-sub {
  color: var(--c-muted);
  font-size: 0.88rem;
  margin: 0;
}

.btn-add {
  padding: 13px !important;
  font-size: 1rem !important;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
