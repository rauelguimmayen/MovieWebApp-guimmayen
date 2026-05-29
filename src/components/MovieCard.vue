<template>
    <div class="col-12 col-sm-6 col-md-4 col-lg-3 my-3">
        <div id="MovieCard" class="card p-2 h-100">
            <img
                class="card-img-top"
                :src="movieData.imageUrl || `https://placehold.co/600x400/63c3ff/ffffff?font=raleway&text=${encodeURIComponent(movieData.title)}`"
                :alt="movieData.title"
                style="height: 200px; object-fit: cover;"
            >
            <div class="card-body d-flex flex-column">
                <h4 class="card-title fw-bold mb-2">{{ movieData.title }}</h4>
                <p class="text-muted small mb-1"><i class="bi bi-person-fill me-1"></i>{{ movieData.director }}</p>
                <p class="text-muted small mb-2"><i class="bi bi-calendar me-1"></i>{{ movieData.year }} · {{ movieData.genre }}</p>
                <div class="description-wrapper mb-3">
                    <p class="description-text small">{{ movieData.description }}</p>
                </div>
                <div class="mt-auto">
                    <router-link
                        class="btn btn-outline-primary w-100"
                        :to="{ name: 'MovieDetails', params: { id: movieData._id } }"
                        title="View Movie"
                    >
                        <i class="bi bi-eye me-1"></i> View Details
                    </router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({ movieData: Object });
</script>

<style scoped>
.description-wrapper {
    max-height: 60px;
    overflow: hidden;
}
</style>