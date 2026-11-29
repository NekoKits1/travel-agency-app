<script setup>
import { ref, computed } from 'vue'
import { CATEGORIES, getTrips } from '@/services/storage.js'
import TripCard from '@/components/TripCard.vue'

const trips = ref(getTrips())
const searchText = ref('')
const selectedCategory = ref('')
const maxPrice = ref('')
const sortBy = ref('')

const filteredTrips = computed(() => {
  const query = searchText.value.trim().toLowerCase()
  const results = trips.value.filter((trip) => {
    const matchesSearch = `${trip.title} ${trip.destination} ${trip.country}`
      .toLowerCase()
      .includes(query)
    const matchesCategory = !selectedCategory.value || trip.category === selectedCategory.value
    const matchesPrice = maxPrice.value === '' || Number(trip.price) <= Number(maxPrice.value)

    return matchesSearch && matchesCategory && matchesPrice
  })

  if (sortBy.value === 'price-asc') {
    results.sort((first, second) => Number(first.price) - Number(second.price))
  } else if (sortBy.value === 'price-desc') {
    results.sort((first, second) => Number(second.price) - Number(first.price))
  } else if (sortBy.value === 'destination') {
    results.sort((first, second) => first.destination.localeCompare(second.destination))
  }

  return results
})

const activeFilters = computed(() => {
  const filters = []
  if (selectedCategory.value) filters.push(`Catégorie : ${selectedCategory.value}`)
  if (maxPrice.value !== '') {
    filters.push(`Prix maximum : ${Number(maxPrice.value).toLocaleString('fr-FR')} €`)
  }
  return filters
})

function resetFilters() {
  searchText.value = ''
  selectedCategory.value = ''
  maxPrice.value = ''
  sortBy.value = ''
}
</script>

<template>
  <section class="container catalogue">
    <h1>Catalogue des voyages</h1>
    <div class="catalogue__filters">
      <div class="form-field">
        <label for="trip-search">Rechercher un voyage</label>
        <input
          id="trip-search"
          v-model="searchText"
          type="search"
          placeholder="Destination, pays..."
        />
      </div>
      <div class="form-field">
        <label for="trip-category">Catégorie</label>
        <select id="trip-category" v-model="selectedCategory">
          <option value="">Toutes les catégories</option>
          <option v-for="category in CATEGORIES" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>
      <div class="form-field">
        <label for="trip-max-price">Prix maximum (€)</label>
        <input
          id="trip-max-price"
          v-model="maxPrice"
          type="number"
          min="0"
          placeholder="Sans limite"
        />
      </div>
      <div class="form-field">
        <label for="trip-sort">Trier par</label>
        <select id="trip-sort" v-model="sortBy">
          <option value="">Ordre par défaut</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="destination">Destination (A à Z)</option>
        </select>
      </div>
      <button class="btn btn--secondary catalogue__reset" type="button" @click="resetFilters">
        Réinitialiser
      </button>
    </div>

    <div v-if="filteredTrips.length" class="catalogue__trips">
      <TripCard v-for="trip in filteredTrips" :key="trip.id" :trip="trip" />
    </div>
    <div v-else class="empty-message">
      <p>
        {{
          trips.length
            ? 'Aucun voyage ne correspond à vos critères.'
            : 'Aucun voyage disponible pour le moment.'
        }}
      </p>
      <ul v-if="activeFilters.length" class="catalogue__active-filters">
        <li v-for="filter in activeFilters" :key="filter">{{ filter }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.catalogue {
  padding-top: var(--space-xl);
  padding-bottom: var(--space-xl);
}

.catalogue__filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  align-items: end;
  gap: 0 var(--space-md);
  margin-bottom: var(--space-lg);
}

.catalogue__reset {
  margin-bottom: var(--space-md);
}

.catalogue__trips {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-lg);
}

.catalogue__active-filters {
  margin: var(--space-sm) 0 0;
  padding-left: var(--space-lg);
}
</style>
