// AdminLoginPage.vue — Audrey (issue #10) · checked by Nancy

<script setup>
import { ref } from 'vue'
import { loginAdmin, logoutAdmin, isAdminLoggedIn, resetData } from '@/services/storage.js'

const username = ref('')
const password = ref('')
const loginError = ref('')
const resetMessage = ref('')
const isLoggedIn = ref(isAdminLoggedIn()) // already logged in when the page opens?

function handleLogin() {
  if (loginAdmin(username.value, password.value)) {
    loginError.value = ''
    isLoggedIn.value = true //once logged, the page go directly toward the admin area
  } else {
    loginError.value = 'Wrong username or password.'
    password.value = '' // empty the password field
  }
}

function handleLogout() {
  logoutAdmin()
  isLoggedIn.value = false
  username.value = ''
  password.value = ''
}

function handleReset() {
  if (!confirm('Reset all trips and bookings to the sample data?')) return
  resetData()
  resetMessage.value = 'Demo data restored.'
}
</script>

<template>
  <section class="page container">
    <div class="admin-login card">
      <!-- Already logged in: small admin area -->
      <template v-if="isLoggedIn">
        <h1 class="page__title">Admin area</h1>
        <p>You are logged in as admin.</p>
        <nav class="admin-login__links">
          <RouterLink :to="{ name: 'admin-trips' }" class="btn btn--primary"
            >Manage trips</RouterLink
          >
          <RouterLink :to="{ name: 'admin-bookings' }" class="btn btn--primary"
            >Manage bookings</RouterLink
          >
          <RouterLink :to="{ name: 'admin-dashboard' }" class="btn btn--primary"
            >Dashboard</RouterLink
          >
        </nav>
        <button class="btn btn--secondary" type="button" @click="handleLogout">Log out</button>

        <button class="btn btn--danger" type="button" @click="handleReset">Reset demo data</button>
        <p v-if="resetMessage" class="admin-login__hint">{{ resetMessage }}</p>
      </template>

      <!-- Not logged in: the form -->
      <form v-else class="admin-login__form" @submit.prevent="handleLogin">
        <h1 class="page__title">Admin login</h1>

        <div class="form-field">
          <label for="username">Username</label>
          <input id="username" v-model="username" type="text" autocomplete="username" required />
        </div>

        <div class="form-field">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            autocomplete="current-password"
            required
          />
        </div>

        <p v-if="loginError" class="form-error">{{ loginError }}</p>

        <button class="btn btn--primary" type="submit">Log in</button>
        <p class="admin-login__hint">Demo account: admin / admin123</p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.admin-login {
  max-width: 420px;
  margin: 0 auto; /* centred on the page */
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.admin-login__form {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.admin-login__links {
  display: flex;
  flex-wrap: wrap; /* buttons go to the next line on a phone */
  gap: var(--space-sm);
}

.admin-login__hint {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
</style>
