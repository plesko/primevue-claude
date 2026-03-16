<template>
  <Skeleton v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Skeleton from 'primevue/skeleton'
import type { SkeletonProps } from 'primevue/skeleton'

defineOptions({ inheritAttrs: false })

const props = defineProps<SkeletonProps>()
const forwardedProps = computed(() => props)
</script>
