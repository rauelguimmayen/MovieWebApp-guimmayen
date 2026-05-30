<template>
  <main class="error-page">
    <section class="error-content text-center">
      <p class="error-code">404</p>
      <h1>Page Not Found</h1>
      <p class="error-message">
        The endpoint you are trying to reach does not exist.
      </p>
      <RouterLink to="/" class="btn error-button">Back to Home</RouterLink>
    </section>
  </main>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: #080808;
}

.error-content {
  width: 100%;
  max-width: 560px;
}

.error-code {
  margin-bottom: 0.5rem;
  color: #ff1f1f;
  font-size: clamp(5rem, 20vw, 10rem);
  font-weight: 800;
  line-height: 1;
}

.error-content h1 {
  margin-bottom: 0.75rem;
  color: #ff3b3b;
  font-size: clamp(2rem, 6vw, 3rem);
  font-weight: 700;
}

.error-message {
  margin-bottom: 1.75rem;
  color: #ff8a8a;
  font-size: 1.05rem;
}

.error-button {
  border: 1px solid #ff1f1f;
  color: #ff1f1f;
  background: transparent;
}

.error-button:hover,
.error-button:focus {
  color: #080808;
  background: #ff1f1f;
  border-color: #ff1f1f;
}
</style>