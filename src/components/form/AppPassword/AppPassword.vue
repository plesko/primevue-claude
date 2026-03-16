<template>
  <Password v-bind="$attrs">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Password>
</template>

<script setup lang="ts">
import Password from 'primevue/password'
// PasswordProps extends all HTML input attributes producing a union too large for
// vue-tsc to represent. We forward $attrs directly.
</script>
