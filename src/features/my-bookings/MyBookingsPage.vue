
<script setup>
import { ref } from 'vue'
import {
  getBookingsByEmail,
  getTripById,
  updateBookingStatus,
  BOOKING_STATUS
} from '@/services/storage.js'

// Variables
const searchEmail = ref('')
const myBookings = ref([])

// Search bookings
function findMyBookings() {
  myBookings.value = getBookingsByEmail(searchEmail.value)
}

// Cancel a booking
function cancelMyBooking(id) {
  updateBookingStatus(id, BOOKING_STATUS.CANCELLED)
  findMyBookings()
}

// Get trip title
function getTripTitle(tripId) {
  const trip = getTripById(tripId)
  return trip ? trip.title : 'Unknown trip'
}

// Get trip image
function getTripImage(tripId) {
  const trip = getTripById(tripId)
  return trip ? trip.image : ''
}
</script>

<template>
  <div class="page">
    <div class="container">

      <h1 class="page__title">My bookings</h1>

      <!-- Search form -->
      <div class="card search-card">
        <form @submit.prevent="findMyBookings">

          <div class="form-field">
            <label for="email">Enter your email:</label>

            <input
              id="email"
              v-model="searchEmail"
              type="email"
              placeholder="example@email.com"
              required
            />
          </div>

          <button type="submit" class="btn btn--primary">
            Search
          </button>

        </form>
      </div>

      <!-- Booking results -->
      <div v-if="myBookings.length > 0">

        <h2 class="section-title">My reservations</h2>

        <div class="bookings-list">

          <div
            v-for="booking in myBookings"
            :key="booking.id"
            class="card booking-card"
          >

            <!-- Trip image -->
            <div class="booking-image">
              <img
                v-if="getTripImage(booking.tripId)"
                :src="getTripImage(booking.tripId)"
                :alt="getTripTitle(booking.tripId)"
                @error="(event) => {
                  event.target.style.display = 'none'
                  event.target.nextElementSibling.style.display = 'block'
                }"
              />

              <p
                v-if="!getTripImage(booking.tripId)"
                class="image-not-found"
              >
                Image not found
              </p>

              <p
                v-else
                class="image-not-found"
                style="display: none;"
              >
                Image not found
              </p>
            </div>

            <h3>{{ getTripTitle(booking.tripId) }}</h3>

            <p>
              <strong>Customer:</strong>
              {{ booking.customerName }}
            </p>

            <p>
              <strong>Travellers:</strong>
              {{ booking.travellers }}
            </p>

            <p>
              <strong>Total price:</strong>
              {{ booking.totalPrice }} €
            </p>

            <p>
              <strong>Status:</strong>

              <span
                :class="[
                  'status-badge',
                  `status-badge--${booking.status}`
                ]"
              >
                {{ booking.status }}
              </span>
            </p>

            <button
              v-if="booking.status !== BOOKING_STATUS.CANCELLED"
              class="btn btn--danger"
              @click="cancelMyBooking(booking.id)"
            >
              Cancel booking
            </button>

            <p v-else class="cancelled-message">
              This booking has been cancelled.
            </p>

          </div>

        </div>
      </div>

      <!-- No results -->
      <div v-else-if="searchEmail" class="empty-message">
        No bookings found for this email.
      </div>

    </div>
  </div>
</template>

<style scoped>
.search-card {
  padding: var(--space-lg);
  margin-bottom: var(--space-xl);
}

.search-card form {
  max-width: 500px;
}

.section-title {
  margin-bottom: var(--space-lg);
}

.bookings-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-lg);
}

.booking-card {
  padding: var(--space-lg);
}

.booking-card p {
  margin: var(--space-sm) 0;
}

.booking-card h3 {
  margin-bottom: var(--space-md);
}

.booking-card .btn {
  margin-top: var(--space-md);
}

.cancelled-message {
  color: var(--color-text-muted);
  font-style: italic;
}

.booking-image img {
  width: 100%;
  max-height: 220px;
  object-fit: cover;
  border-radius: 8px;
}

.booking-image .image-not-found {
  padding: 20px;
  text-align: center;
  background: var(--color-background);
  border-radius: 8px;
}

@media (max-width: 600px) {
  .booking-card {
    padding: var(--space-md);
  }
}
</style>
