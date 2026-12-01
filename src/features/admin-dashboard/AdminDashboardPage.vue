<script setup>
// AdminDashboardPage.vue — Nancy · checked by Wissem
import { computed } from 'vue'
import { BOOKING_STATUS, getBookings, getTrips } from '@/services/storage.js'
import { formatPrice } from '@/utils/formatPrice.js'

const trips = getTrips()
const bookings = getBookings()

function countByStatus(status) {
  return bookings.filter((booking) => booking.status === status).length
}

const totalBookings = computed(() => bookings.length)
const pendingCount = computed(() => countByStatus(BOOKING_STATUS.PENDING))
const confirmedCount = computed(() => countByStatus(BOOKING_STATUS.CONFIRMED))
const cancelledCount = computed(() => countByStatus(BOOKING_STATUS.CANCELLED))

// Revenu = somme des prix des réservations confirmées uniquement
const totalRevenue = computed(() =>
  bookings
    .filter((booking) => booking.status === BOOKING_STATUS.CONFIRMED)
    .reduce((sum, booking) => sum + booking.totalPrice, 0),
)

// Réservations (hors annulées) par destination, ex. { Lisbon: 1, Chamonix: 2 }
const bookingsByDestination = computed(() => {
  const result = {}
  for (const booking of bookings) {
    if (booking.status === BOOKING_STATUS.CANCELLED) continue
    const trip = trips.find((item) => item.id === booking.tripId)
    const destination = trip ? trip.destination : 'Unknown'
    result[destination] = (result[destination] || 0) + 1
  }
  return result
})

const topDestination = computed(() => {
  const entries = Object.entries(bookingsByDestination.value)
  if (entries.length === 0) return '—'
  entries.sort((a, b) => b[1] - a[1])
  return entries[0][0]
})
</script>

<template>
  <div class="container page dashboard">
    <h1 class="page__title">Dashboard</h1>

    <p v-if="totalBookings === 0" class="empty-message">Aucune réservation pour le moment.</p>

    <div v-else class="dashboard__stats">
      <article class="stat-card">
        <p class="stat-card__label">Total bookings</p>
        <p class="stat-card__value">{{ totalBookings }}</p>
      </article>
      <article class="stat-card stat-card--pending">
        <p class="stat-card__label">Pending</p>
        <p class="stat-card__value">{{ pendingCount }}</p>
      </article>
      <article class="stat-card stat-card--confirmed">
        <p class="stat-card__label">Confirmed</p>
        <p class="stat-card__value">{{ confirmedCount }}</p>
      </article>
      <article class="stat-card stat-card--cancelled">
        <p class="stat-card__label">Cancelled</p>
        <p class="stat-card__value">{{ cancelledCount }}</p>
      </article>
      <article class="stat-card">
        <p class="stat-card__label">Revenue (confirmed)</p>
        <p class="stat-card__value">{{ totalRevenue.toLocaleString('fr-FR') }} €</p>
      </article>
      <article class="stat-card">
        <p class="stat-card__label">Top destination</p>
        <p class="stat-card__value">{{ topDestination }}</p>
      </article>
    </div>
  </div>
</template>

<style scoped>
.dashboard__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-lg);
}

.stat-card {
  padding: var(--space-lg);
  background: var(--color-surface);
  border-left: 6px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.stat-card--pending {
  border-left-color: var(--status-pending-text);
}

.stat-card--confirmed {
  border-left-color: var(--status-confirmed-text);
}

.stat-card--cancelled {
  border-left-color: var(--status-cancelled-text);
}

.stat-card__label {
  margin: 0;
  color: var(--color-text-muted);
}

.stat-card__value {
  margin: var(--space-xs) 0 0;
  font-family: var(--font-title);
  font-size: var(--text-xl);
  font-weight: 700;
}
</style>