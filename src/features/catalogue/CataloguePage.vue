<script setup>
import { ref, computed } from 'vue'
import { getTrips } from '@/services/storage.js'
import TripCard from '@/components/TripCard.vue'

const trips = ref(getTrips())
const searchText = ref('')

const filteredTrips = computed(() =>
  trips.value.filter((trip) =>
    `${trip.title} ${trip.destination}`.toLowerCase().includes(searchText.value.toLowerCase()),
  ),
)
</script>

<template>
  <section class="container catalogue">
    <h1>Catalogue des voyages</h1>
    <div class="form-field catalogue__search">
      <label for="trip-search">Rechercher une destination</label>
      <input id="trip-search" v-model="searchText" type="search" placeholder="Ex. Lisbonne" />
    </div>
    <div v-if="filteredTrips.length" class="catalogue__trips">
      <TripCard v-for="trip in filteredTrips" :key="trip.id" :trip="trip" />
    </div>
    <p v-else class="empty-message">
      {{ trips.length ? 'Aucun voyage ne correspond à votre recherche.' : 'Aucun voyage disponible pour le moment.' }}
    </p>
  </section>
</template>

<style scoped>
.catalogue {
  padding-top: var(--space-xl);
  padding-bottom: var(--space-xl);
}

.catalogue__search {
  max-width: 480px;
}

.catalogue__trips {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-lg);
}
</style>
