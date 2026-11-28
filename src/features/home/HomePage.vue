<script setup>
// HomePage.vue — Nancy (issue #5) · checked by Wissem
import { computed } from 'vue'
import TripCard from '../../components/TripCard.vue'

// PROVISOIRE : à remplacer par getTrips() de services/storage.js quand il sera fusionné
const trips = [
  {
    id: 'trip-001',
    title: '7 days in Lisbon',
    destination: 'Lisbon',
    country: 'Portugal',
    category: 'city',
    price: 890,
    image: '/images/lisbon.jpg',
  },
  {
    id: 'trip-002',
    title: '5 days in Santorini',
    destination: 'Santorini',
    country: 'Greece',
    category: 'beach',
    price: 1250,
    image: '/images/santorini.jpg',
  },
  {
    id: 'trip-003',
    title: '6 days in the Alps',
    destination: 'Chamonix',
    country: 'France',
    category: 'mountain',
    price: 980,
    image: '/images/alps.jpg',
  },
]

const featuredTrips = computed(() => trips.slice(0, 6))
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