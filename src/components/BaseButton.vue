<script setup>
// BaseButton.vue — reusable button. Receives: label, variant (primary / secondary / danger)
defineProps({
  label: { type: String, required: true },
  variant: { type: String, default: 'primary' },
})
</script>

<template>
  <button class="btn" :class="`btn--${variant}`" type="button">
    {{ label }}
  </button>
</template>
