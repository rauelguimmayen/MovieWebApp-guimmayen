<script setup>
	import { watch, ref, onBeforeMount } from 'vue';

	import { Notyf } from 'notyf';
	import { useRouter } from 'vue-router';
    import { useGlobalStore } from '../stores/global.js';

	import api from '../api.js';


	const email = ref("");
	const password = ref("");
	const confirmPassword = ref("");
	const isEnabled = ref(false);

	const notyf = new Notyf();


    const router = useRouter()

    const globalStore = useGlobalStore();


	watch([email, password, confirmPassword], (currentValue) => {
  if (currentValue.every(input => input !== "") && currentValue[1] === currentValue[2]) {
    isEnabled.value = true;
  } else {
    isEnabled.value = false;
  }
});

	async function handleSubmit(e) {
		e.preventDefault();



		try {

			let response = await api.post('/users/register', {
				email: email.value,
				password: password.value
			})

			if(response.status === 201) {

				notyf.success(response.data.message);

				email.value = "";
				password.value = "";
				confirmPassword.value = "";
				router.push({ path: '/login'})

			} else {

				notyf.error("Registration Failed. Please contact admin.");
			}

		} catch(e) {

			if( e.response?.status === 404 || e.response?.status === 401 || e.response?.status === 400 || e.response?.status === 409) {

				notyf.error(e.response.data.message);

			} else {

				console.error(e);
				notyf.error("Registration Failed. Please contact admin.")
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
        <h1 class="auth-title">Create Account</h1>
        <p class="auth-subtitle">Join 101 Movies and start streaming today</p>

        <form id="registercard" v-on:submit="handleSubmit" class="mt-4" style="background: none !important; border: none !important; box-shadow: none !important; padding: 0 !important;">
          <div class="mb-4">
            <label for="emailInput" class="form-label">Email Address</label>
            <input type="email" placeholder="you@example.com" class="form-control" id="emailInput" v-model="email">
          </div>
          <div class="mb-4">
            <label for="passwordInput" class="form-label">Password</label>
            <input type="password" placeholder="Create a password" class="form-control" id="passwordInput" v-model="password">
          </div>
          <div class="mb-4">
            <label for="cpasswordInput" class="form-label">Confirm Password</label>
            <input type="password" placeholder="Confirm your password" class="form-control" id="cpasswordInput" v-model="confirmPassword">
          </div>

          <div class="d-grid mt-5">
            <button type="submit" class="btn btn-primary btn-block btn-auth" v-if="isEnabled">
              <i class="bi bi-person-plus me-2"></i>Create Account
            </button>
            <button type="submit" class="btn btn-primary btn-block btn-auth" disabled v-else>
              <i class="bi bi-person-plus me-2"></i>Create Account
            </button>
          </div>
        </form>

        <p class="auth-footer-text mt-4">
          Already have an account?
          <router-link to="/login" class="auth-link">Sign in</router-link>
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
