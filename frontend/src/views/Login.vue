<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../axios";

const router = useRouter();
const email = ref("");
const password = ref("");
const errorMessage = ref("");
const loading = ref(false);

async function handleLogin() {
  errorMessage.value = "";
  loading.value = true;

  try {
    await api.post("/login", {
      email: email.value,
      password: password.value,
    });
    await router.push("/home");
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || "Unable to log in. Please try again.";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="login-container">
    <section class="login-card" aria-labelledby="login-title">
      <h2 id="login-title">Log in</h2>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            autocomplete="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            autocomplete="current-password"
            placeholder="Enter your password"
            required
          />
        </div>

        <p v-if="errorMessage" class="error-message" role="alert">
          {{ errorMessage }}
        </p>

        <button type="submit" :disabled="loading">
          {{ loading ? "Logging in..." : "Log in" }}
        </button>
      </form>

      <p class="signup-link">
        No account?
        <RouterLink to="/signup">Sign up</RouterLink>
      </p>
    </section>
  </main>
</template>

<style scoped>
.login-container {
  width: min(850px, 100%);
  margin: 40px auto;
  padding: 0 20px;
  display: flex;
  justify-content: center;
}

.login-card {
  width: min(400px, 100%);
  padding: 25px;
  border: 1px solid #dcdcdc;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h2 {
  margin: 0 0 20px;
  color: #263449;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}

label {
  margin-bottom: 5px;
  font-weight: bold;
  color: #263449;
}

input {
  padding: 10px;
  border: 1px solid #cccccc;
  border-radius: 6px;
  font-size: 14px;
}

button {
  width: 100%;
  padding: 11px 18px;
  border: none;
  border-radius: 6px;
  background: #34495e;
  color: white;
  cursor: pointer;
}

button:hover:not(:disabled) {
  background: #1c2833;
}

button:disabled {
  cursor: wait;
  opacity: 0.7;
}

.error-message {
  margin-bottom: 12px;
  color: #b00020;
  font-size: 0.875rem;
}

.signup-link {
  margin-top: 16px;
  text-align: center;
}

.signup-link a {
  color: #34495e;
  font-weight: bold;
}
</style>
