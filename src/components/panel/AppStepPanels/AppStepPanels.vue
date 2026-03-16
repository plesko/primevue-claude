<template>
  <StepPanels v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </StepPanels>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import StepPanels from 'primevue/steppanels'
import type { StepPanelsProps } from 'primevue/steppanels'

defineOptions({ inheritAttrs: false })

const props = defineProps<StepPanelsProps>()
const forwardedProps = computed(() => props)
</script>
