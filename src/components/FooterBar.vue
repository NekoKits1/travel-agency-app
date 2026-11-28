<script setup>
// FooterBar.vue — pied de page affiché sur toutes les pages
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <p class="footer__brand">TravelAgency</p>
      <p class="footer__text">Projet Web Programming · EFREI Paris · {{ currentYear }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-2xl);
  padding: var(--space-lg) 0;
  background: var(--color-button);
  color: var(--color-white);
}

.footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
}

.footer__brand {
  margin: 0;
  font-family: var(--font-title);
  font-size: var(--text-lg);
  font-weight: 700;
}

.footer__text {
  margin: 0;
  font-size: var(--text-sm);
}
</style>