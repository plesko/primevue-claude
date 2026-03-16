<template>
  <MeterGroup v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </MeterGroup>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MeterGroup from 'primevue/metergroup'
import type { MeterGroupProps } from 'primevue/metergroup'

defineOptions({ inheritAttrs: false })

const props = defineProps<MeterGroupProps>()
const forwardedProps = computed(() => props)
</script>
