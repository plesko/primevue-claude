<template>
  <StepPanel v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </StepPanel>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import StepPanel from 'primevue/steppanel'
import type { StepPanelProps } from 'primevue/steppanel'

defineOptions({ inheritAttrs: false })

const props = defineProps<StepPanelProps>()
const forwardedProps = computed(() => props)
</script>
