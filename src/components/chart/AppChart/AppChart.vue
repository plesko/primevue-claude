<template>
  <Chart v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Chart from 'primevue/chart'
import type { ChartProps } from 'primevue/chart'

defineOptions({ inheritAttrs: false })

const props = defineProps<ChartProps>()
const forwardedProps = computed(() => props)
</script>
