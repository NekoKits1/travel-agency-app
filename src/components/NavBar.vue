<script setup>
// NavBar.vue — barre de navigation affichée sur toutes les pages
import { ref } from 'vue'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Trips', to: '/trips' },
  { label: 'My bookings', to: '/my-bookings' },
  { label: 'Admin', to: '/admin/login' },
]

const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="navbar">
    <div class="container navbar__inner">
      <RouterLink to="/" class="navbar__logo" @click="closeMenu">TravelAgency</RouterLink>

      <button
        class="navbar__toggle"
        type="button"
        aria-label="Ouvrir le menu"
        :aria-expanded="isMenuOpen"
        @click="toggleMenu"
      >
        ☰
      </button>

      <nav class="navbar__links" :class="{ 'navbar__links--open': isMenuOpen }">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" @click="closeMenu">
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--navbar-height);
}

.navbar__logo {
  font-family: var(--font-title);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-primary);
}

.navbar__logo:hover {
  text-decoration: none;
}

.navbar__links {
  display: flex;
  gap: var(--space-lg);
}

.navbar__links a {
  font-weight: 700;
  color: var(--color-text);
  padding: var(--space-xs) 0;
  border-bottom: 2px solid transparent;
}

.navbar__links a:hover {
  text-decoration: none;
  color: var(--color-primary);
}

.navbar__links a.router-link-exact-active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}

.navbar__toggle {
  display: none;
  background: none;
  border: none;
  font-size: var(--text-xl);
  color: var(--color-text);
  cursor: pointer;
}

/* Téléphone : le menu devient un bouton qui déroule les liens */
@media (max-width: 768px) {
  .navbar__toggle {
    display: block;
  }

  .navbar__links {
    display: none;
    position: absolute;
    top: var(--navbar-height);
    left: 0;
    right: 0;
    flex-direction: column;
    gap: var(--space-md);
    padding: var(--space-md);
    background: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
  }

  .navbar__links--open {
    display: flex;
  }
}
</style>