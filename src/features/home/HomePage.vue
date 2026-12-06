<script setup>
// HomePage.vue — Nancy (issue #5) · checked by Wissem
import TripCard from '@/components/TripCard.vue'
import { getTrips } from '@/services/storage.js'

// Up to 6 featured trips, read from storage.js
const featuredTrips = getTrips().slice(0, 6)
</script>

<template>
  <div>
    <section class="hero">
      <div class="container">
        <h1 class="hero__title">Discover your next trip</h1>
        <p class="hero__subtitle">
          City breaks, beach holidays and mountain escapes at the best price.
        </p>
        <RouterLink to="/trips" class="btn btn--primary">See all trips</RouterLink>
      </div>
    </section>

    <section class="container featured">
      <h2>Featured trips</h2>
      <div v-if="featuredTrips.length" class="featured-trips">
        <TripCard v-for="trip in featuredTrips" :key="trip.id" :trip="trip" />
      </div>
      <p v-else class="empty-message">No trips available for now.</p>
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
