<template>
  <BlockUI v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </BlockUI>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BlockUI from 'primevue/blockui'
import type { BlockUIProps } from 'primevue/blockui'

defineOptions({ inheritAttrs: false })

const props = defineProps<BlockUIProps>()
const forwardedProps = computed(() => props)
</script>
