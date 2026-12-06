<script setup>
// TripCard.vue — card showing one trip. Receives: trip
import { formatPrice } from '@/utils/formatPrice.js'

defineProps({
  trip: { type: Object, required: true },
})
</script>

<template>
  <article class="trip-card card">
    <img class="trip-card__image" :src="trip.image" :alt="trip.title" />
    <div class="trip-card__body">
      <span class="trip-card__category">{{ trip.category }}</span>
      <h3 class="trip-card__title">{{ trip.title }}</h3>
      <p class="trip-card__place">{{ trip.destination }} · {{ trip.country }}</p>
      <p class="trip-card__price">From {{ formatPrice(trip.price) }}</p>
      <RouterLink :to="`/trips/${trip.id}`" class="btn btn--primary">See the trip</RouterLink>
    </div>
  </article>
</template>

<style scoped>
.trip-card {
  display: flex;
  flex-direction: column;
  transition:
    box-shadow 0.2s,
    transform 0.2s;
}

.trip-card:hover {
  box-shadow: var(--shadow-hover);
  transform: translateY(-2px);
}

.trip-card__image {
  width: 100%;
  height: 180px;
  object-fit: cover;
  background: var(--color-border);
}

.trip-card__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  padding: var(--space-md);
}

.trip-card__category {
  padding: var(--space-xs) var(--space-sm);
  font-size: var(--text-sm);
  font-weight: 700;
  text-transform: capitalize;
  background: var(--color-accent);
  color: var(--color-text);
  border-radius: var(--radius-sm);
}

.trip-card__title {
  margin: var(--space-xs) 0 0;
}

.trip-card__place {
  margin: 0;
  color: var(--color-text-muted);
}

.trip-card__price {
  margin: var(--space-xs) 0 var(--space-sm);
  font-weight: 700;
}
</style>
