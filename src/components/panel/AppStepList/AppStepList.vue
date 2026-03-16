<template>
  <StepList v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </StepList>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import StepList from 'primevue/steplist'
import type { StepListProps } from 'primevue/steplist'

defineOptions({ inheritAttrs: false })

const props = defineProps<StepListProps>()
const forwardedProps = computed(() => props)
</script>
