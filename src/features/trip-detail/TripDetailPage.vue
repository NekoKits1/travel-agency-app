<script setup>
// TripDetailPage.vue — Audrey (issue #7) · checked by Amine
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getTripById } from '@/services/storage.js'
import { formatPrice } from '@/utils/formatPrice.js'
import { formatDate } from '@/utils/formatDate.js'
import BaseButton from '@/components/BaseButton.vue'

const route = useRoute() // reads the address
const router = useRouter() // drive us to an other page

const tripId = computed(() => route.params.id)
const trip = computed(() => getTripById(tripId.value))
const hasPlaces = computed(() => trip.value !== null && trip.value.placesAvailable > 0)

function goToBooking() {
  router.push({ name: 'booking', params: { id: tripId.value } })
}
</script>

<template>
  <section class="page container">
    <!-- The trip exists -->
    <article v-if="trip" class="trip-detail card">
      <img class="trip-detail__image" :src="trip.image" :alt="trip.title" />

      <div class="trip-detail__body">
        <span class="trip-detail__category">{{ trip.category }}</span>
        <h1 class="page__title">{{ trip.title }}</h1>
        <p class="trip-detail__place">{{ trip.destination }} · {{ trip.country }}</p>
        <p>{{ trip.description }}</p>

        <ul class="trip-detail__facts">
          <li>
            <strong>Dates:</strong> {{ formatDate(trip.startDate) }} →
            {{ formatDate(trip.endDate) }}
          </li>
          <li><strong>Duration:</strong> {{ trip.durationDays }} days</li>
          <li><strong>Places left:</strong> {{ trip.placesAvailable }}</li>
        </ul>

        <p class="trip-detail__price">{{ formatPrice(trip.price) }} <small>per person</small></p>

        <BaseButton
          :label="hasPlaces ? 'Book this trip' : 'Fully booked'"
          :disabled="!hasPlaces"
          @click="goToBooking"
        />
        <RouterLink :to="{ name: 'catalogue' }" class="trip-detail__back"
          >← Back to all trips</RouterLink
        >
      </div>
    </article>

    <!-- Unknown id -->
    <div v-else class="empty-message">
      <h1>Trip not found</h1>
      <p>This trip doesn't exist or has been removed.</p>
      <RouterLink :to="{ name: 'catalogue' }" class="btn btn--primary">See all trips</RouterLink>
    </div>
  </section>
</template>


<style scoped>
.trip-detail {
  display: grid;
  grid-template-columns: 1fr 1fr; /* photo left, text right */
}

.trip-detail__image {
  width: 100%;
  height: 100%;
  min-height: 320px;
  object-fit: cover; /* fills the space without stretching the photo */
}

.trip-detail__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding: var(--space-xl);
}

.trip-detail__category {
  color: var(--color-primary);
  font-weight: 700;
  text-transform: uppercase;
  font-size: var(--text-sm);
}

.trip-detail__place {
  color: var(--color-text-muted);
}

.trip-detail__facts {
  list-style: none;
  padding: 0;
  display: grid;
  gap: var(--space-xs);
}

.trip-detail__price {
  font-family: var(--font-title);
  font-size: var(--text-2xl);
  color: var(--color-primary);
}

.trip-detail__back {
  margin-top: var(--space-sm);
}

/* On a phone: photo above the text */
@media (max-width: 768px) {
  .trip-detail {
    grid-template-columns: 1fr;
  }
}
</style>
