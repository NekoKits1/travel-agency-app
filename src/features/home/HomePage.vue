<script setup>
// HomePage.vue — Nancy (issue #5) · checked by Wissem
import TripCard from '@/components/TripCard.vue'
import { getTrips } from '@/services/storage.js'

// 6 voyages maximum à la une, lus depuis storage.js
const featuredTrips = getTrips().slice(0, 6)
</script>

<template>
  <div>
    <section class="hero">
      <div class="container">
        <h1 class="hero__title">Découvrez votre prochain voyage</h1>
        <p class="hero__subtitle">Des escapades en ville, à la plage ou à la montagne, au meilleur prix.</p>
        <RouterLink to="/trips" class="btn btn--primary">Voir tous les voyages</RouterLink>
      </div>
    </section>

    <section class="container featured">
      <h2>Voyages à la une</h2>
      <div v-if="featuredTrips.length" class="featured-trips">
        <TripCard v-for="trip in featuredTrips" :key="trip.id" :trip="trip" />
      </div>
      <p v-else class="empty-message">Aucun voyage disponible pour le moment.</p>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding: var(--space-2xl) 0;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  color: var(--color-white);
}

.hero__title {
  max-width: 640px;
  color: var(--color-white);
}

.hero__subtitle {
  max-width: 560px;
  margin: 0 0 var(--space-lg);
  font-size: var(--text-lg);
}

.featured {
  padding-top: var(--space-xl);
}

.featured-trips {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-lg);
}
</style>