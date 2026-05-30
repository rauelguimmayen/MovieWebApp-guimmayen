<script setup>
import { watch, ref, onBeforeMount } from 'vue';
import { Notyf } from 'notyf';
import { useRouter } from 'vue-router';
import { useGlobalStore } from '../stores/global';
import api from '../api.js';
const globalStore = useGlobalStore();
const notyf = new Notyf();

const router = useRouter()

const { getUserDetails } = useGlobalStore();
import { storeToRefs } from 'pinia';
const { user } = storeToRefs(globalStore);
const email = ref("");
const password = ref("");
const isEnabled = ref(false);

watch([email, password], (currentValue, oldValue) => {
    if (currentValue.every(input => input !== "")) {
        isEnabled.value = true
    } else {
        isEnabled.value = false
    }
});

async function handleSubmit() {
    try {

        let res = await api.post('/users/login', {
            email: email.value,
            password: password.value
        })

        if (res.data.access) {

            notyf.success("Login Successful");

            localStorage.setItem("token", res.data.access);

            getUserDetails(res.data.access);

            email.value = "";
            password.value = "";
            router.push({ path: '/' })
        }

    } catch (e) {

        if (e.response?.status === 401) {

            notyf.error(e.response.data.message);

        } else {

            console.error(e);
            notyf.error("Login Failed. Please contact administrator.");
        }
    }
}

onBeforeMount(() => {
    if (globalStore.user.value?.email) {
        router.push({ path: '/' });
    }
});
</script>

<template>
  <div class="auth-page">
    <div class="auth-glow"></div>
    <div class="container d-flex align-items-center justify-content-center" style="min-height: calc(100vh - 70px); padding-top: 70px;">
      <div class="auth-card">

        <div class="auth-logo mb-4">🎬</div>
        <h1 class="auth-title">Welcome Back</h1>
        <p class="auth-subtitle">Sign in to your account to continue watching</p>

        <form v-on:submit.prevent="handleSubmit" class="mt-4">
          <div class="mb-4">
            <label for="userEmail" class="form-label">Email Address</label>
            <input type="text" class="form-control" id="userEmail" placeholder="you@example.com" v-model="email" />
          </div>
          <div class="mb-4">
            <label for="password" class="form-label">Password</label>
            <input type="password" class="form-control" id="password" placeholder="••••••••" v-model="password">
          </div>
          <div class="d-grid mt-5">
            <button type="submit" class="btn btn-primary btn-block btn-auth" v-if="isEnabled">
              <i class="bi bi-box-arrow-in-right me-2"></i>Sign In
            </button>
            <button type="submit" class="btn btn-primary btn-block btn-auth" disabled v-else>
              <i class="bi bi-box-arrow-in-right me-2"></i>Sign In
            </button>
          </div>
        </form>

        <p class="auth-footer-text mt-4">
          Don't have an account?
          <router-link to="/register" class="auth-link">Create one free</router-link>
        </p>

      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  position: relative;
  min-height: 100vh;
  background: var(--c-bg);
  overflow: hidden;
}

.auth-glow {
  position: fixed;
  top: 0; left: 50%;
  transform: translateX(-50%);
  width: 600px; height: 400px;
  background: radial-gradient(ellipse, rgba(229,9,20,0.12) 0%, transparent 70%);
  pointer-events: none;
}

.auth-card {
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 16px;
  padding: 48px 44px;
  width: 100%;
  max-width: 440px;
  box-shadow: 0 24px 80px rgba(0,0,0,0.7);
  animation: fadeUp 0.5s ease both;
}

.auth-logo {
  font-size: 2.5rem;
  text-align: center;
}

.auth-title {
  font-size: 1.9rem !important;
  font-weight: 700 !important;
  color: var(--c-white) !important;
  text-align: center;
  margin-bottom: 8px !important;
}

.auth-subtitle {
  color: var(--c-muted);
  font-size: 0.9rem;
  text-align: center;
  margin: 0;
}

.btn-auth {
  padding: 13px !important;
  font-size: 1rem !important;
  letter-spacing: 0.3px !important;
}

.auth-footer-text {
  text-align: center;
  color: var(--c-muted);
  font-size: 0.87rem;
}

.auth-link {
  color: var(--c-accent);
  font-weight: 600;
  text-decoration: none;
}

.auth-link:hover { text-decoration: underline; }

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
