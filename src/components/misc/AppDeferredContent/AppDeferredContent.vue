<template>
  <DeferredContent v-bind="$attrs">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </DeferredContent>
</template>

<script setup lang="ts">
import DeferredContent from 'primevue/deferredcontent'
// DeferredContent has no exported Props type — forward attrs directly.
</script>
