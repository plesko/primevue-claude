<template>
  <Stepper v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Stepper>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Stepper from 'primevue/stepper'
import type { StepperProps } from 'primevue/stepper'

defineOptions({ inheritAttrs: false })

const props = defineProps<StepperProps>()
const forwardedProps = computed(() => props)
</script>
