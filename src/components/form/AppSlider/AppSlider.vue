<template>
  <Slider v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Slider from 'primevue/slider'
import type { SliderProps } from 'primevue/slider'

defineOptions({ inheritAttrs: false })

const props = defineProps<SliderProps>()
const forwardedProps = computed(() => props)
</script>
