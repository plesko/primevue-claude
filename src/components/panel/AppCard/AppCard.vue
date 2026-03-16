<template>
  <Card v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Card from 'primevue/card'
import type { CardProps } from 'primevue/card'

defineOptions({ inheritAttrs: false })

const props = defineProps<CardProps>()
const forwardedProps = computed(() => props)
</script>
