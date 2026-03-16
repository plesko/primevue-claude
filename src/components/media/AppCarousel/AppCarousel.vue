<template>
  <Carousel v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Carousel>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Carousel from 'primevue/carousel'
import type { CarouselProps } from 'primevue/carousel'

defineOptions({ inheritAttrs: false })

const props = defineProps<CarouselProps>()
const forwardedProps = computed(() => props)
</script>
