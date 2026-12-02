<script setup>
// App.vue — le cadre de chaque page : NavBar, la page courante, FooterBar, et des pages admins
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
import AdminBar from './components/AdminBar.vue'

const route = useRoute()
// true on /admin/trips, /admin/bookings, /admin/dashboard (not on the login page)
const isAdminPage = computed(() => route.path.startsWith('/admin') && route.name !== 'admin-login')
</script>

<template>
  <div class="app">
    <NavBar />
    <AdminBar v-if="isAdminPage" />
    <main class="app__content">
      <RouterView />
    </main>
    <FooterBar />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app__content {
  flex: 1;
}
</style>