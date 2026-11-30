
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
  deleteTrip(id)
  trips.value = getTrips()
}
</script>

<template>
  <h1>Manage trips</h1>

  <button @click="openCreateForm">
    Add a trip
  </button>

  <!-- Trip form -->
  <div v-if="isFormOpen">
    <h2>{{ isEditing ? 'Edit trip' : 'Create a trip' }}</h2>

    <form @submit.prevent="submitTripForm">

      <label for="title">Title:</label>
      <input id="title" v-model="tripForm.title" required />

      <label for="destination">Destination:</label>
      <input id="destination" v-model="tripForm.destination" required />

      <label for="country">Country:</label>
      <input id="country" v-model="tripForm.country" required />

      <label for="category">Category:</label>
      <input id="category" v-model="tripForm.category" required />

      <label for="price">Price:</label>
      <input
        id="price"
        v-model.number="tripForm.price"
        type="number"
        min="0"
        required
      />

      <label for="durationDays">Duration (days):</label>
      <input
        id="durationDays"
        v-model.number="tripForm.durationDays"
        type="number"
        min="1"
        required
      />

      <label for="startDate">Start date:</label>
      <input
        id="startDate"
        v-model="tripForm.startDate"
        type="date"
        required
      />

      <label for="endDate">End date:</label>
      <input
        id="endDate"
        v-model="tripForm.endDate"
        type="date"
        required
      />

      <label for="placesAvailable">Available places:</label>
      <input
        id="placesAvailable"
        v-model.number="tripForm.placesAvailable"
        type="number"
        min="0"
        required
      />

      <label for="image">Image URL:</label>
      <input
        id="image"
        v-model="tripForm.image"
        type="url"
      />

      <label for="description">Description:</label>
      <textarea
        id="description"
        v-model="tripForm.description"
        required
      ></textarea>

      <button type="submit">
        {{ isEditing ? 'Save changes' : 'Create trip' }}
      </button>

      <button type="button" @click="isFormOpen = false">
        Cancel
      </button>

    </form>
  </div>

  <!-- Trips list -->
  <div v-if="trips.length > 0">
    <h2>Existing trips</h2>

    <div v-for="trip in trips" :key="trip.id">
      <h3>{{ trip.title }}</h3>

      <p>Destination: {{ trip.destination }}, {{ trip.country }}</p>
      <p>Category: {{ trip.category }}</p>
      <p>Price: {{ trip.price }} €</p>
      <p>Duration: {{ trip.durationDays }} days</p>
      <p>Available places: {{ trip.placesAvailable }}</p>

      <button @click="openEditForm(trip)">
        Edit
      </button>

      <button @click="removeTrip(trip.id)">
        Delete
      </button>
    </div>
  </div>

  <p v-else>
    No trips available.
  </p>
</template>
