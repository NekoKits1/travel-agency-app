<script setup>
// AdminBar.vue — Audrey (issue #10) · admin navigation shown on every admin page
import { useRouter } from 'vue-router'
import { logoutAdmin } from '@/services/storage.js'

const router = useRouter()

function handleLogout() {
  logoutAdmin()
  router.push({ name: 'admin-login' })
}
</script>

<template>
  <nav class="admin-bar">
    <div class="container admin-bar__inner">
      <RouterLink :to="{ name: 'admin-login' }">Admin area</RouterLink>
      <RouterLink :to="{ name: 'admin-trips' }">Manage trips</RouterLink>
      <RouterLink :to="{ name: 'admin-bookings' }">Manage bookings</RouterLink>
      <RouterLink :to="{ name: 'admin-dashboard' }">Dashboard</RouterLink>
      <button class="btn btn--secondary" type="button" @click="handleLogout">Log out</button>
    </div>
  </nav>
</template>

<style scoped>
.admin-bar {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.admin-bar__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-sm) var(--space-md);
}

.admin-bar__inner .btn {
  margin-left: auto; /* pushes Log out to the right */
}
</style>
