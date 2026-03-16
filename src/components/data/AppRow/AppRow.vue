<template>
  <Row v-bind="$attrs">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Row>
</template>

<script setup lang="ts">
import Row from 'primevue/row'
// Row has no exported Props type — forward attrs directly.
</script>
