<script setup>
// App.vue — le cadre de chaque page : NavBar, la page courante, FooterBar
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
</script>

<template>
  <div class="app">
    <NavBar />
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