<script setup>
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "../axios";
import { authenticated } from "../auth";

const route = useRoute();
const router = useRouter();
const isAuthenticated = ref(false);

async function refreshAuthentication() {
  isAuthenticated.value = await authenticated();
}

async function handleLogout() {
  try {
    await api.post("/logout");
  } finally {
    isAuthenticated.value = false;
    await router.push("/");
  }
}

refreshAuthentication();
watch(() => route.fullPath, refreshAuthentication);
</script>

<template>
  <header class="header">
    <div class="header-content">
      <h1>Homework 4</h1>

      <!-- Navigation links -->
      <nav>
        <template v-if="isAuthenticated">
          <RouterLink to="/home">Posts</RouterLink>
          <RouterLink to="/contacts">Contacts</RouterLink>
          <button type="button" @click="handleLogout">Log out</button>
        </template>
        <template v-else>
          <RouterLink to="/">Log in</RouterLink>
          <RouterLink to="/signup">Sign Up</RouterLink>
        </template>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* Main header container */
.header {
  background: #34495e;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

/* Centers content and limits maximum width */
.header-content {
  max-width: 850px;
  width: 100%;
  margin: 0 auto;
  padding: 15px 20px;

  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Page title styling */
h1 {
  margin: 0;
  color: white;
  font-size: 1.5rem;
}

/* Navigation layout */
nav {
  display: flex;
  gap: 20px;
}

/* Navigation link styling */
nav a {
  color: white;
  text-decoration: none;
  font-weight: 500;
}

/* Navigation link hover effect */
nav a:hover {
  color: #d6eaf8;
}

nav button {
  border: 0;
  background: transparent;
  color: white;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
}

nav button:hover {
  color: #d6eaf8;
  text-decoration: underline;
}

/* Highlight the active page */
.router-link-active {
  text-decoration: underline;
  font-weight: bold;
}
</style>
