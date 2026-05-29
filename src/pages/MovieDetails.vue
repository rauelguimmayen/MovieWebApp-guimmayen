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
    <div class="container py-5">

        <!-- Loading -->
        <div v-if="isLoading" class="text-center py-5">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>

        <!-- Movie Detail -->
        <div v-else-if="movie">
            <button class="btn btn-outline-secondary mb-4" @click="router.back()">
                <i class="bi bi-arrow-left me-1"></i> Back
            </button>

            <div class="card shadow-sm mb-4">
                <div class="card-body p-4">
                    <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
                        <div>
                            <h1 class="fw-bold mb-1">{{ movie.title }}</h1>
                            <p class="text-muted mb-0">
                                <i class="bi bi-person-fill me-1"></i>{{ movie.director }}
                                <span class="mx-2">·</span>
                                <i class="bi bi-calendar me-1"></i>{{ movie.year }}
                            </p>
                        </div>
                        <span class="badge bg-primary fs-6 px-3 py-2">{{ movie.genre }}</span>
                    </div>
                    <hr />
                    <p class="lead mb-0">{{ movie.description }}</p>
                </div>
            </div>

            <!-- Comments Section -->
            <div class="card shadow-sm">
                <div class="card-body p-4">
                    <h4 class="fw-bold mb-4">
                        <i class="bi bi-chat-left-text me-2"></i>
                        Comments
                        <span class="badge bg-secondary ms-2">{{ movie.comments?.length ?? 0 }}</span>
                    </h4>

                    <!-- Add Comment Form (logged in only) -->
                    <div v-if="user.email" class="mb-4">
                        <label class="form-label fw-semibold">Leave a comment</label>
                        <textarea
                            class="form-control mb-2"
                            rows="3"
                            placeholder="Write your comment here..."
                            v-model="commentText"
                            :disabled="isSubmitting"
                        ></textarea>
                        <button
                            class="btn btn-primary"
                            @click="handleAddComment"
                            :disabled="isSubmitting || !commentText.trim()"
                        >
                            <span v-if="isSubmitting">
                                <span class="spinner-border spinner-border-sm me-1"></span>
                                Posting...
                            </span>
                            <span v-else>
                                <i class="bi bi-send me-1"></i> Post Comment
                            </span>
                        </button>
                    </div>

                    <!-- Guest prompt -->
                    <div v-else class="alert alert-info mb-4">
                        <i class="bi bi-info-circle me-1"></i>
                        <router-link :to="{ name: 'Login' }">Log in</router-link> to leave a comment.
                    </div>

                    <!-- Comment List -->
                    <div v-if="movie.comments?.length">
                        <div
                            v-for="(c, index) in movie.comments"
                            :key="c._id ?? index"
                            class="d-flex gap-3 mb-3"
                        >
                            <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center flex-shrink-0"
                                style="width: 40px; height: 40px; font-size: 1rem;">
                                <i class="bi bi-person-fill"></i>
                            </div>
                            <div class="bg-light rounded p-3 flex-grow-1">
                                <p class="mb-0">{{ c.comment }}</p>
                            </div>
                        </div>
                    </div>

                    <!-- No comments yet -->
                    <div v-else class="text-muted fst-italic">
                        No comments yet. Be the first to comment!
                    </div>
                </div>
            </div>
        </div>

        <!-- Not found -->
        <div v-else class="text-center py-5">
            <h4 class="text-muted">Movie not found.</h4>
            <button class="btn btn-primary mt-3" @click="router.push({ name: 'Movies' })">Back to Movies</button>
        </div>

    </div>
</template>