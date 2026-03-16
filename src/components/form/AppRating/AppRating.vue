<template>
  <Rating v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Rating>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Rating from 'primevue/rating'
import type { RatingProps } from 'primevue/rating'

defineOptions({ inheritAttrs: false })

const props = defineProps<RatingProps>()
const forwardedProps = computed(() => props)
</script>
