<template>
  <Step v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Step>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Step from 'primevue/step'
import type { StepProps } from 'primevue/step'

defineOptions({ inheritAttrs: false })

const props = defineProps<StepProps>()
const forwardedProps = computed(() => props)
</script>
