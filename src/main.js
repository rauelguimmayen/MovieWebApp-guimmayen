import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createPinia } from 'pinia';
import { createRouter, createWebHistory } from 'vue-router';
import 'notyf/notyf.min.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css'
import LoginPage from './pages/LoginPage.vue';
import RegisterPage from './pages/RegisterPage.vue';
import Logout from './pages/Logout.vue';
import ResetPassword from './pages/ResetPassword.vue';
import HomePage from './pages/HomePage.vue';
import Movies from './pages/Movies.vue';
import AddMovie from './pages/AddMovie.vue';
import MovieDetails from './pages/MovieDetails.vue';
import ErrorPage from './pages/ErrorPage.vue';
const router = createRouter({
        history: createWebHistory(),
        routes: [
                {
                        path: '/',
                        name: 'Home',
                        component: HomePage
                },
                {
                        path: '/login',
                        name: 'Login',
                        component: LoginPage
                },
                {
                        path: '/logout',
                        name: 'Logout',
                        component: Logout
                },
                {
                        path: '/register',
                        name: 'Register',
                        component: RegisterPage
                },
                {
                        path: '/resetPassword',
                        name: 'ResetPassword',
                        component: ResetPassword
                },
                {
                        path: '/movies',
                        name: 'Movies',
                        component: Movies
                },
                {
                        path: '/addmovie',
                        name: 'AddMovie',
                        component: AddMovie
                },
                {
                        path: '/movie/:id',
                        name: 'MovieDetails',
                        component: MovieDetails
                },
                {
                        path: '/:pathMatch(.*)*',
                        component: ErrorPage
                }

        ]
})

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');
