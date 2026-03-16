<template>
  <Fluid v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Fluid>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Fluid from 'primevue/fluid'
import type { FluidProps } from 'primevue/fluid'

defineOptions({ inheritAttrs: false })

const props = defineProps<FluidProps>()
const forwardedProps = computed(() => props)
</script>
