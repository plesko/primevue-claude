<template>
  <InputText v-bind="$attrs" />
</template>

<script setup lang="ts">
import InputText from 'primevue/inputtext'
// InputTextProps extends all HTML input attributes producing a union too large for
// vue-tsc to represent. We forward $attrs directly and let PrimeVue's own types
// handle validation at the call site via global component type registration.
</script>
