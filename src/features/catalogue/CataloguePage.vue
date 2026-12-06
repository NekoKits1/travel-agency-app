<script setup>
import { ref, computed } from 'vue'
import { CATEGORIES, getTrips } from '@/services/storage.js'
import TripCard from '@/components/TripCard.vue'
import { formatPrice } from '@/utils/formatPrice.js'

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
  if (selectedCategory.value) filters.push(`Category: ${selectedCategory.value}`)
  if (maxPrice.value !== '') {
    filters.push(`Maximum price: ${formatPrice(Number(maxPrice.value))}`)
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
    <h1>Trip catalogue</h1>
    <div class="catalogue__filters">
      <div class="form-field">
        <label for="trip-search">Search a trip</label>
        <input
          id="trip-search"
          v-model="searchText"
          type="search"
          placeholder="Destination, country..."
        />
      </div>
      <div class="form-field">
        <label for="trip-category">Category</label>
        <select id="trip-category" v-model="selectedCategory">
          <option value="">All categories</option>
          <option v-for="category in CATEGORIES" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>
      <div class="form-field">
        <label for="trip-max-price">Maximum price (€)</label>
        <input
          id="trip-max-price"
          v-model="maxPrice"
          type="number"
          min="0"
          placeholder="No limit"
        />
      </div>
      <div class="form-field">
        <label for="trip-sort">Sort by</label>
        <select id="trip-sort" v-model="sortBy">
          <option value="">Default order</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="destination">Destination (A to Z)</option>
        </select>
      </div>
      <button class="btn btn--secondary catalogue__reset" type="button" @click="resetFilters">
        Reset filters
      </button>
    </div>

    <div v-if="filteredTrips.length" class="catalogue__trips">
      <TripCard v-for="trip in filteredTrips" :key="trip.id" :trip="trip" />
    </div>
    <div v-else class="empty-message">
      <p>
        {{ trips.length ? 'No trip matches your search.' : 'No trips available for now.' }}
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
