
<script setup>
import { ref } from 'vue'

import {
  getTrips,
  saveTrip,
  deleteTrip
} from '@/services/storage.js'

// Variables
const trips = ref(getTrips())

const isFormOpen = ref(false)
const isEditing = ref(false)

const tripForm = ref({
  title: '',
  destination: '',
  country: '',
  category: '',
  price: 0,
  durationDays: 1,
  startDate: '',
  endDate: '',
  placesAvailable: 1,
  image: '',
  description: ''
})

// Open the form to create a trip
function openCreateForm() {
  isEditing.value = false

  tripForm.value = {
    title: '',
    destination: '',
    country: '',
    category: '',
    price: 0,
    durationDays: 1,
    startDate: '',
    endDate: '',
    placesAvailable: 1,
    image: '',
    description: ''
  }

  isFormOpen.value = true
}

// Open the form to edit a trip
function openEditForm(trip) {
  isEditing.value = true
  tripForm.value = { ...trip }
  isFormOpen.value = true

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// Save a new trip or update an existing one
function submitTripForm() {
  saveTrip({ ...tripForm.value })

  trips.value = getTrips()

  isFormOpen.value = false
  isEditing.value = false
}

// Delete a trip
function removeTrip(id) {
  if (!confirm('Are you sure to detele this trip ?')) return

  deleteTrip(id)
  trips.value = getTrips()
}
</script>

<template>
  <div class="page">
    <div class="container">

      <!-- Page title -->
      <div class="page-header">
        <h1 class="page__title">Manage trips</h1>

        <button
          class="btn btn--primary"
          @click="openCreateForm"
        >
          + Add a trip
        </button>
      </div>

      <!-- Trip form -->
      <div v-if="isFormOpen" class="card trip-form-card">

        <h2>{{ isEditing ? 'Edit trip' : 'Create a trip' }}</h2>

        <form @submit.prevent="submitTripForm">

          <div class="form-grid">

            <div class="form-field">
              <label for="title">Title:</label>
              <input
                id="title"
                v-model="tripForm.title"
                required
              />
            </div>

            <div class="form-field">
              <label for="destination">Destination:</label>
              <input
                id="destination"
                v-model="tripForm.destination"
                required
              />
            </div>

            <div class="form-field">
              <label for="country">Country:</label>
              <input
                id="country"
                v-model="tripForm.country"
                required
              />
            </div>

            <div class="form-field">
              <label for="category">Category:</label>
              <input
                id="category"
                v-model="tripForm.category"
                required
              />
            </div>

            <div class="form-field">
              <label for="price">Price (€):</label>
              <input
                id="price"
                v-model.number="tripForm.price"
                type="number"
                min="0"
                required
              />
            </div>

            <div class="form-field">
              <label for="durationDays">Duration (days):</label>
              <input
                id="durationDays"
                v-model.number="tripForm.durationDays"
                type="number"
                min="1"
                required
              />
            </div>

            <div class="form-field">
              <label for="startDate">Start date:</label>
              <input
                id="startDate"
                v-model="tripForm.startDate"
                type="date"
                required
              />
            </div>

            <div class="form-field">
              <label for="endDate">End date:</label>
              <input
                id="endDate"
                v-model="tripForm.endDate"
                type="date"
                required
              />
            </div>

            <div class="form-field">
              <label for="placesAvailable">Available places:</label>
              <input
                id="placesAvailable"
                v-model.number="tripForm.placesAvailable"
                type="number"
                min="0"
                required
              />
            </div>

            <div class="form-field">
              <label for="image">Image URL:</label>
              <input
                id="image"
                v-model="tripForm.image"
                type="text"
              />
            </div>

          </div>

          <div class="form-field">
            <label for="description">Description:</label>
            <textarea
              id="description"
              v-model="tripForm.description"
              rows="4"
              required
            ></textarea>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--primary">
              {{ isEditing ? 'Save changes' : 'Create trip' }}
            </button>

            <button
              type="button"
              class="btn btn--secondary"
              @click="isFormOpen = false"
            >
              Cancel
            </button>
          </div>

        </form>
      </div>

      <!-- Trips list -->
      <div v-if="trips.length > 0">

        <h2 class="section-title">Existing trips</h2>

        <div class="trips-grid">

          <div
            v-for="trip in trips"
            :key="trip.id"
            class="card trip-card"
          >

            <img
              v-if="trip.image"
              :src="trip.image"
              :alt="trip.title"
              class="trip-image"
            />

            <div class="trip-content">

              <h3>{{ trip.title }}</h3>

              <p>
                <strong>Destination:</strong>
                {{ trip.destination }}, {{ trip.country }}
              </p>

              <p>
                <strong>Category:</strong>
                {{ trip.category }}
              </p>

              <p>
                <strong>Price:</strong>
                {{ trip.price }} €
              </p>

              <p>
                <strong>Duration:</strong>
                {{ trip.durationDays }} days
              </p>

              <p>
                <strong>Available places:</strong>
                {{ trip.placesAvailable }}
              </p>

              <div class="trip-actions">

                <button
                  class="btn btn--secondary"
                  @click="openEditForm(trip)"
                >
                  Edit
                </button>

                <button
                  class="btn btn--danger"
                  @click="removeTrip(trip.id)"
                >
                  Delete
                </button>

              </div>

            </div>
          </div>

        </div>
      </div>

      <div v-else class="empty-message">
        No trips available.
      </div>

    </div>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.page-header .page__title {
  margin-bottom: 0;
}

.trip-form-card {
  padding: var(--space-lg);
  margin-bottom: var(--space-xl);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 var(--space-lg);
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.section-title {
  margin-bottom: var(--space-lg);
}

.trips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-lg);
}

.trip-card {
  display: flex;
  flex-direction: column;
}

.trip-image {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.trip-content {
  padding: var(--space-lg);
}

.trip-content h3 {
  margin-bottom: var(--space-md);
}

.trip-content p {
  margin: var(--space-sm) 0;
}

.trip-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-top: var(--space-lg);
}

@media (max-width: 600px) {
  .page-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .trip-content {
    padding: var(--space-md);
  }
}
</style>
