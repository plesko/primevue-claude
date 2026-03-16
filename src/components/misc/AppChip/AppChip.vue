<template>
  <Chip v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Chip>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Chip from 'primevue/chip'
import type { ChipProps } from 'primevue/chip'

defineOptions({ inheritAttrs: false })

const props = defineProps<ChipProps>()
const forwardedProps = computed(() => props)
</script>
