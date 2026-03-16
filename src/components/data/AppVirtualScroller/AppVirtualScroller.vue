<template>
  <VirtualScroller v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VirtualScroller>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VirtualScroller from 'primevue/virtualscroller'
import type { VirtualScrollerProps } from 'primevue/virtualscroller'

defineOptions({ inheritAttrs: false })

const props = defineProps<VirtualScrollerProps>()
const forwardedProps = computed(() => props)
</script>
