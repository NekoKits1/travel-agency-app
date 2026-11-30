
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
</script>

<template>
  <h1>My bookings</h1>

  <form @submit.prevent="findMyBookings">
    <label for="email">Enter your email:</label>

    <input
      id="email"
      v-model="searchEmail"
      type="email"
      placeholder="example@email.com"
      required
    />

    <button type="submit">Search</button>
  </form>

  <div v-if="myBookings.length > 0">
    <h2>My reservations</h2>

    <div v-for="booking in myBookings" :key="booking.id">
      <p>Customer: {{ booking.customerName }}</p>
      <p>Trip: {{ getTripTitle(booking.tripId) }}</p>
      <p>Travellers: {{ booking.travellers }}</p>
      <p>Total price: {{ booking.totalPrice }} €</p>
      <p>Status: {{ booking.status }}</p>

      <button
        v-if="booking.status !== 'cancelled'"
        @click="cancelMyBooking(booking.id)"
      >
        Cancel booking
      </button>

      <p v-else>
        This booking has been cancelled.
      </p>
    </div>
  </div>

  <p v-else-if="searchEmail">
    No bookings found for this email.
  </p>
</template>
