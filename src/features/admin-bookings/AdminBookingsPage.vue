<script setup>
// AdminBookingsPage.vue — Wissem (issue #12) · checked by Audrey
import { computed, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import { BOOKING_STATUS, getBookings, getTrips, updateBookingStatus } from '@/services/storage.js'
import { formatDate } from '@/utils/formatDate.js'
import { formatPrice } from '@/utils/formatPrice.js'

const bookings = ref(getBookings())
const trips = getTrips()
const statusFilter = ref('')

const filteredBookings = computed(() =>
  statusFilter.value
    ? bookings.value.filter((booking) => booking.status === statusFilter.value)
    : bookings.value,
)

function getTripTitle(tripId) {
  return trips.find((trip) => trip.id === tripId)?.title || 'Unknown trip'
}

function confirmBooking(id) {
  updateBookingStatus(id, BOOKING_STATUS.CONFIRMED)
  bookings.value = getBookings()
}

function cancelBooking(id) {
  updateBookingStatus(id, BOOKING_STATUS.CANCELLED)
  bookings.value = getBookings()
}
</script>

<template>
  <main class="container page admin-bookings">
    <h1 class="page__title">Manage bookings</h1>

    <div class="form-field admin-bookings__filter">
      <label for="booking-status">Filter by status</label>
      <select id="booking-status" v-model="statusFilter">
        <option value="">All bookings</option>
        <option :value="BOOKING_STATUS.PENDING">Pending</option>
        <option :value="BOOKING_STATUS.CONFIRMED">Confirmed</option>
        <option :value="BOOKING_STATUS.CANCELLED">Cancelled</option>
      </select>
    </div>

    <p v-if="bookings.length === 0" class="empty-message">No bookings yet.</p>
    <p v-else-if="filteredBookings.length === 0" class="empty-message">
      No bookings match this status.
    </p>

    <table v-else class="admin-table">
      <thead>
        <tr>
          <th scope="col">Customer</th>
          <th scope="col">Trip</th>
          <th scope="col">Booking date</th>
          <th scope="col">Travellers</th>
          <th scope="col">Total</th>
          <th scope="col">Status</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="booking in filteredBookings" :key="booking.id">
          <td>{{ booking.customerName }}</td>
          <td>{{ getTripTitle(booking.tripId) }}</td>
          <td>{{ formatDate(booking.bookingDate) }}</td>
          <td>{{ booking.travellers }}</td>
          <td>{{ formatPrice(booking.totalPrice) }}</td>
          <td>
            <span class="status-badge" :class="`status-badge--${booking.status}`">
              {{ booking.status }}
            </span>
          </td>
          <td>
            <div
              class="admin-bookings__actions"
              :class="{
                'admin-bookings__actions--cancel-only': booking.status === BOOKING_STATUS.CONFIRMED,
              }"
            >
              <BaseButton
                v-if="booking.status === BOOKING_STATUS.PENDING"
                label="Confirm"
                variant="secondary"
                @click="confirmBooking(booking.id)"
              />
              <BaseButton
                v-if="booking.status !== BOOKING_STATUS.CANCELLED"
                label="Cancel"
                variant="danger"
                @click="cancelBooking(booking.id)"
              />
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </main>
</template>

<style scoped>
.admin-bookings__filter {
  max-width: 20rem;
  margin-bottom: var(--space-lg);
}

.admin-bookings__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
}

.admin-bookings__actions--cancel-only {
  justify-content: flex-end;
}
</style>
