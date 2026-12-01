<script setup>
// BookingPage.vue — Audrey (issue #8) · checked by Amine
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { getTripById, addBooking } from '@/services/storage.js'
import { formatPrice } from '@/utils/formatPrice.js'
import { formatDate } from '@/utils/formatDate.js'

const route = useRoute()
const trip = ref(getTripById(route.params.id)) // the trip being booked, or null

const bookingForm = ref({ customerName: '', email: '', travellers: 1 })
const formErrors = ref({}) // e.g. { email: 'Please enter a valid email.' }
const isSubmitted = ref(false)
const confirmedBooking = ref(null)

const totalPrice = computed(() =>
  trip.value ? trip.value.price * bookingForm.value.travellers : 0,
)

function validateForm() {
  const errors = {}
  const form = bookingForm.value

  if (form.customerName.trim() === '') errors.customerName = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Please enter a valid email.'
  if (!Number.isInteger(form.travellers) || form.travellers < 1) {
    errors.travellers = 'At least 1 traveller.'
  } else if (form.travellers > trip.value.placesAvailable) {
    errors.travellers = `Only ${trip.value.placesAvailable} places left.`
  }

  formErrors.value = errors
  return Object.keys(errors).length === 0 // true = no error
}

function submitBooking() {
  if (!validateForm()) return

  const booking = addBooking({
    tripId: trip.value.id,
    customerName: bookingForm.value.customerName.trim(),
    email: bookingForm.value.email.trim().toLowerCase(),
    travellers: bookingForm.value.travellers,
    totalPrice: totalPrice.value,
  })

  if (booking === null) {
    formErrors.value = { travellers: 'Sorry, there are not enough places left.' }
    return
  }

  confirmedBooking.value = booking
  trip.value = getTripById(trip.value.id) // reload: places left went down
  isSubmitted.value = true
}
</script>

<template>
  <section class="page container">
    <!-- Unknown trip -->
    <div v-if="!trip" class="empty-message">
      <h1>Trip not found</h1>
      <RouterLink :to="{ name: 'catalogue' }" class="btn btn--primary">See all trips</RouterLink>
    </div>

    <!-- Booking done: confirmation -->
    <div v-else-if="isSubmitted" class="booking-form card">
      <h1 class="page__title">Booking received!</h1>
      <p>
        Booking number: <strong>{{ confirmedBooking.id }}</strong>
      </p>
      <p>
        {{ trip.title }} · {{ confirmedBooking.travellers }} traveller(s) ·
        {{ formatPrice(confirmedBooking.totalPrice) }}
      </p>
      <p>
        Status: <span class="status-badge status-badge--pending">pending</span> — the agency will
        confirm it soon.
      </p>
      <RouterLink :to="{ name: 'my-bookings' }" class="btn btn--primary"
        >See my bookings</RouterLink
      >
      <RouterLink :to="{ name: 'catalogue' }">← Back to all trips</RouterLink>
    </div>

    <!-- Trip full -->
    <div v-else-if="trip.placesAvailable === 0" class="empty-message">
      <h1>{{ trip.title }} is fully booked</h1>
      <RouterLink :to="{ name: 'catalogue' }" class="btn btn--primary">See other trips</RouterLink>
    </div>

    <!-- The form -->
    <form v-else class="booking-form card" novalidate @submit.prevent="submitBooking">
      <h1 class="page__title">Book: {{ trip.title }}</h1>
      <p class="booking-form__summary">
        {{ formatDate(trip.startDate) }} → {{ formatDate(trip.endDate) }} ·
        {{ formatPrice(trip.price) }} per person · {{ trip.placesAvailable }} places left
      </p>

      <div class="form-field">
        <label for="customerName">Full name</label>
        <input
          id="customerName"
          v-model="bookingForm.customerName"
          type="text"
          autocomplete="name"
        />
        <p v-if="formErrors.customerName" class="form-error">{{ formErrors.customerName }}</p>
      </div>

      <div class="form-field">
        <label for="email">Email</label>
        <input id="email" v-model="bookingForm.email" type="email" autocomplete="email" />
        <p v-if="formErrors.email" class="form-error">{{ formErrors.email }}</p>
      </div>

      <div class="form-field">
        <label for="travellers">Number of travellers</label>
        <input
          id="travellers"
          v-model.number="bookingForm.travellers"
          type="number"
          min="1"
          :max="trip.placesAvailable"
        />
        <p v-if="formErrors.travellers" class="form-error">{{ formErrors.travellers }}</p>
      </div>

      <p class="booking-form__total">Total: {{ formatPrice(totalPrice) }}</p>

      <button class="btn btn--primary" type="submit">Confirm my booking</button>
      <RouterLink :to="{ name: 'trip-detail', params: { id: trip.id } }"
        >← Back to the trip</RouterLink
      >
    </form>
  </section>
</template>

<style scoped>
.booking-form {
  max-width: 560px;
  margin: 0 auto;
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.booking-form__summary {
  color: var(--color-text-muted);
}

.booking-form__total {
  font-family: var(--font-title);
  font-size: var(--text-xl);
  color: var(--color-primary);
}
</style>
