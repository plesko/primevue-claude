<template>
  <Badge v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Badge from 'primevue/badge'
import type { BadgeProps } from 'primevue/badge'

defineOptions({ inheritAttrs: false })

const props = defineProps<BadgeProps>()
const forwardedProps = computed(() => props)
</script>
