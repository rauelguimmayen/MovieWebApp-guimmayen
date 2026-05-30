<template>
  <div class="col-12 col-sm-6 col-md-4 col-lg-3 my-2">
    <div id="MovieCard" class="card h-100">
      <div class="card-img-wrapper">
        <img
          class="card-img-top"
          :src="movieData.imageUrl || `https://placehold.co/400x560/1a1a26/e50914?font=raleway&text=${encodeURIComponent(movieData.title)}`"
          :alt="movieData.title"
          style="height: 220px; object-fit: cover; width: 100%;"
        >
        <div class="card-img-overlay-gradient"></div>
        <span class="genre-badge">{{ movieData.genre }}</span>
      </div>
      <div class="card-body d-flex flex-column p-3">
        <h4 class="card-title fw-bold mb-1">{{ movieData.title }}</h4>
        <p class="mb-1" style="color: var(--c-muted); font-size: 0.8rem;">
          <i class="bi bi-person-fill me-1" style="color: var(--c-accent);"></i>{{ movieData.director }}
          <span class="mx-2" style="color: #333;">·</span>
          <i class="bi bi-calendar me-1"></i>{{ movieData.year }}
        </p>
        <div class="description-wrapper mb-3 mt-1">
          <p class="description-text" style="font-size: 0.83rem; color: var(--c-muted); line-height: 1.5;">{{ movieData.description }}</p>
        </div>
        <div class="mt-auto">
          <router-link
            class="btn btn-outline-primary w-100"
            :to="{ name: 'MovieDetails', params: { id: movieData._id } }"
          >
            <i class="bi bi-play-circle me-1"></i> Watch Details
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
.card-img-wrapper {
  position: relative;
  overflow: hidden;
}

.card-img-overlay-gradient {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: linear-gradient(to top, var(--c-surface), transparent);
  pointer-events: none;
}

.genre-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(229,9,20,0.85);
  color: #fff;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 4px;
}

.description-wrapper {
  max-height: 58px;
  overflow: hidden;
}
</style>
