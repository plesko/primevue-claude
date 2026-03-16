<template>
  <ProgressSpinner v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ProgressSpinner from 'primevue/progressspinner'
import type { ProgressSpinnerProps } from 'primevue/progressspinner'

defineOptions({ inheritAttrs: false })

const props = defineProps<ProgressSpinnerProps>()
const forwardedProps = computed(() => props)
</script>
