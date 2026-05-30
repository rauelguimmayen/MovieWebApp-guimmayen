<script setup>
import '../style.css'
import { useGlobalStore } from "../stores/global";
import { storeToRefs } from 'pinia';

const globalStore = useGlobalStore();
const { user } = storeToRefs(globalStore);

const emit = defineEmits(['open-reset']);


</script>

<template>
  <nav id="fixnavbar" class="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
    <div class="container">
      <router-link :to="{ name: 'Home' }" id="brand" class="navbar-brand">
        101 Movies
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNavAltMarkup"
        aria-controls="navbarNavAltMarkup"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div class="navbar-nav ms-auto align-items-lg-center">
          <!-- Guest -->
          <router-link
            v-if="!user.email"
            :to="{ name: 'Login' }"
            class="nav-link"
          >
            Login
          </router-link>

          <router-link
            v-if="!user.email"
            :to="{ name: 'Register' }"
            class="nav-link"
          >
            Register
          </router-link>

          <!-- Normal logged-in user -->
          <router-link
            v-if="user.email && !user.isAdmin"
            :to="{ name: 'Movies' }"
            class="nav-link"
          >
            Browse Movies
          </router-link>

          <!-- Admin -->
          <router-link
            v-if="user.email && user.isAdmin"
            :to="{ name: 'Movies' }"
            class="nav-link"
          >
            Admin Dashboard
          </router-link>

          <router-link
            v-if="user.email && user.isAdmin"
            :to="{ name: 'AddMovie' }"
            class="nav-link"
          >
            Add Movie
          </router-link>

          <!-- Logged-in shared actions -->
          <button
            v-if="user.email"
            type="button"
            class="btn btn-link nav-link text-start"
            @click="emit('open-reset')"
          >
            Reset Password
          </button>

          <button
            v-if="user.email"
            type="button"
            class="btn btn-link nav-link text-start"
            @click="$router.push({ name: 'Logout' })"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>
<style scoped>
#fixnavbar {
  position: relative;
  z-index: 10;
}

.navbar .btn.nav-link {
  text-decoration: none;
  color: rgba(0, 0, 0, 0.65);
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

.navbar .btn.nav-link:hover {
  color: rgba(0, 0, 0, 0.9);
}
</style>