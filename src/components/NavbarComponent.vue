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

      <router-link :to="{ name: 'Home' }" id="brand" class="navbar-brand">101 Movies</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup"
        aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div class="navbar-nav ms-auto">
          <router-link :to="{ name: 'Movies' }" class="nav-link" v-if="!user.isAdmin">Browse Movies</router-link>
          <router-link :to="{ name: 'Movies' }" class="nav-link" v-if="user.email && user.isAdmin">Admin Dashboard</router-link>
          <router-link :to="{ name: 'AddMovie' }" class="nav-link" v-if="user.email && user.isAdmin">Add Movie</router-link>
          <div class="dropdown">
            <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton2" data-bs-toggle="dropdown" aria-expanded="false">
              Menu
            </button>
            <ul class="dropdown-menu dropdown-menu-dark" aria-labelledby="dropdownMenuButton2">
              <!-- Logged-in items -->
              <li><button class="dropdown-item text-white" v-if="user.email" @click="emit('open-reset')">Reset Password</button></li>
              <li><button class="dropdown-item" v-if="user.email" @click="$router.push({ name: 'Logout' })">Logout</button></li>

              <!-- Guest items (always visible when not logged in) -->
              <li><button class="dropdown-item" v-if="!user.email" @click="$router.push({ name: 'Register' })">Register</button></li>
              <li><button class="dropdown-item" v-if="!user.email" @click="$router.push({ name: 'Login' })">Login</button></li>
            </ul>
          </div>
          
          
        </div>
      </div>
    </div>
  </nav>

</template>
