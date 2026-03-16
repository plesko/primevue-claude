<template>
  <StepItem v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </StepItem>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import StepItem from 'primevue/stepitem'
import type { StepItemProps } from 'primevue/stepitem'

defineOptions({ inheritAttrs: false })

const props = defineProps<StepItemProps>()
const forwardedProps = computed(() => props)
</script>
