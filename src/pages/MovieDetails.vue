<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useGlobalStore } from '../stores/global.js';
import { Notyf } from 'notyf';
import api from '../api.js';

const route = useRoute();
const router = useRouter();
const movieId = route.params.id;
const notyf = new Notyf();

const globalStore = useGlobalStore();
const { user } = storeToRefs(globalStore);

const movie = ref(null);
const isLoading = ref(true);
const commentText = ref('');
const isSubmitting = ref(false);

const fetchMovie = async () => {
    try {
        isLoading.value = true;
        const { data } = await api.get(`/movies/getMovie/${movieId}`);
        movie.value = data;
    } catch (err) {
        notyf.error('Failed to load movie.');
    } finally {
        isLoading.value = false;
    }
};

const handleAddComment = async () => {
    if (!commentText.value.trim()) return;
    if (!user.value.email) {
        notyf.error('You must be logged in to comment.');
        router.push({ name: 'Login' });
        return;
    }
    try {
        isSubmitting.value = true;
        await api.patch(`/movies/addComment/${movieId}`, { 
            comment: commentText.value.trim()
        });
        notyf.success('Comment added!');
        commentText.value = '';
        await fetchMovie();
    } catch (err) {
        notyf.error(err.response?.data?.message || 'Failed to add comment.');
    } finally {
        isSubmitting.value = false;
    }
};

onMounted(fetchMovie);
</script>

<template>
  <div class="details-page">

    <!-- Loading -->
    <div v-if="isLoading" class="d-flex align-items-center justify-content-center" style="min-height: 80vh;">
      <div class="text-center">
        <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3" style="color: var(--c-muted); font-size: 0.9rem;">Loading movie details...</p>
      </div>
    </div>

    <!-- Movie Detail -->
    <div v-else-if="movie" class="container" style="max-width: 860px; padding-top: 100px; padding-bottom: 60px;">

      <!-- Back button -->
      <button class="btn btn-outline-secondary mb-5 back-btn" @click="router.back()">
        <i class="bi bi-arrow-left me-2"></i>Back
      </button>

      <!-- Hero Card -->
      <div class="movie-hero-card mb-5">
        <div v-if="movie.imageUrl" class="movie-hero-img-wrapper">
          <img :src="movie.imageUrl" :alt="movie.title" class="movie-hero-img" />
          <div class="movie-hero-img-overlay"></div>
        </div>
        <div class="movie-hero-body p-4 p-md-5">
          <div class="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
            <div>
              <h1 class="movie-detail-title">{{ movie.title }}</h1>
              <div class="movie-meta">
                <span><i class="bi bi-person-fill me-1" style="color: var(--c-accent);"></i>{{ movie.director }}</span>
                <span class="sep">·</span>
                <span><i class="bi bi-calendar me-1"></i>{{ movie.year }}</span>
              </div>
            </div>
            <span class="genre-tag">{{ movie.genre }}</span>
          </div>
          <hr style="border-color: var(--c-border);" />
          <p class="movie-description">{{ movie.description }}</p>
        </div>
      </div>

      <!-- Comments Section -->
      <div class="comments-section">
        <h4 class="comments-title mb-4">
          <i class="bi bi-chat-left-text me-2" style="color: var(--c-accent);"></i>
          Comments
          <span class="comment-count ms-2">{{ movie.comments?.length ?? 0 }}</span>
        </h4>

        <!-- Add Comment Form -->
        <div v-if="user.email" class="comment-form mb-5">
          <label class="form-label">Leave a comment</label>
          <textarea
            class="form-control mb-3"
            rows="3"
            placeholder="Share your thoughts about this film..."
            v-model="commentText"
            :disabled="isSubmitting"
          ></textarea>
          <button
            class="btn btn-primary"
            @click="handleAddComment"
            :disabled="isSubmitting || !commentText.trim()"
          >
            <span v-if="isSubmitting">
              <span class="spinner-border spinner-border-sm me-2"></span>Posting...
            </span>
            <span v-else>
              <i class="bi bi-send me-2"></i>Post Comment
            </span>
          </button>
        </div>

        <!-- Guest prompt -->
        <div v-else class="guest-prompt mb-5">
          <i class="bi bi-lock me-2" style="color: var(--c-accent);"></i>
          <router-link :to="{ name: 'Login' }" class="auth-link">Sign in</router-link>
          to leave a comment on this film.
        </div>

        <!-- Comment List -->
        <div v-if="movie.comments?.length" class="comment-list">
          <div
            v-for="(c, index) in movie.comments"
            :key="c._id ?? index"
            class="comment-item"
          >
            <div class="comment-avatar">
              <i class="bi bi-person-fill"></i>
            </div>
            <div class="comment-bubble">
              <p class="mb-0">{{ c.comment }}</p>
            </div>
          </div>
        </div>

        <div v-else class="no-comments">
          <i class="bi bi-chat-square me-2"></i>No comments yet. Be the first!
        </div>
      </div>

    </div>

    <!-- Not found -->
    <div v-else class="d-flex align-items-center justify-content-center" style="min-height: 80vh;">
      <div class="text-center">
        <div style="font-size: 4rem; margin-bottom: 16px;">🎬</div>
        <h4 style="color: var(--c-muted);">Movie not found.</h4>
        <button class="btn btn-primary mt-3" @click="router.push({ name: 'Movies' })">Back to Movies</button>
      </div>
    </div>

  </div>
</template>

<style scoped>
.details-page {
  min-height: 100vh;
  background: var(--c-bg);
}

.back-btn {
  font-size: 0.85rem !important;
}

/* Hero card */
.movie-hero-card {
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 16px 60px rgba(0,0,0,0.6);
}

.movie-hero-img-wrapper {
  position: relative;
  height: 320px;
  overflow: hidden;
}

.movie-hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.7);
}

.movie-hero-img-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 40%, var(--c-surface) 100%);
}

.movie-hero-body {
  background: var(--c-surface);
}

.movie-detail-title {
  font-size: 2.2rem !important;
  font-weight: 800 !important;
  color: var(--c-white) !important;
  line-height: 1.2 !important;
  margin-bottom: 8px !important;
}

.movie-meta {
  color: var(--c-muted);
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.sep { color: #333; }

.genre-tag {
  background: rgba(229,9,20,0.15);
  border: 1px solid rgba(229,9,20,0.35);
  color: var(--c-accent);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 6px;
  white-space: nowrap;
}

.movie-description {
  color: var(--c-text);
  line-height: 1.75;
  font-size: 0.97rem;
  margin: 0;
}

/* Comments */
.comments-section {
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.4);
}

.comments-title {
  font-size: 1.15rem !important;
  font-weight: 700 !important;
  color: var(--c-white) !important;
  display: flex;
  align-items: center;
}

.comment-count {
  background: var(--c-surface2);
  color: var(--c-muted);
  border: 1px solid var(--c-border);
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 2px 8px;
}

.comment-form { /* inherits form styles */ }

.guest-prompt {
  background: rgba(229,9,20,0.06);
  border: 1px solid rgba(229,9,20,0.18);
  border-radius: 10px;
  padding: 16px 20px;
  color: var(--c-muted);
  font-size: 0.9rem;
}

.auth-link {
  color: var(--c-accent);
  font-weight: 600;
  text-decoration: none;
}
.auth-link:hover { text-decoration: underline; }

.comment-list { display: flex; flex-direction: column; gap: 16px; }

.comment-item {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}

.comment-avatar {
  width: 38px; height: 38px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--c-accent), #880010);
  display: flex; align-items: center; justify-content: center;
  color: white;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.comment-bubble {
  background: var(--c-surface2);
  border: 1px solid var(--c-border);
  border-radius: 12px;
  padding: 12px 16px;
  flex: 1;
  color: var(--c-text);
  font-size: 0.9rem;
  line-height: 1.5;
}

.no-comments {
  color: var(--c-muted);
  font-size: 0.9rem;
  font-style: italic;
  padding: 20px 0;
}
</style>
