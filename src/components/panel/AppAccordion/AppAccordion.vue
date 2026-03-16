<template>
  <Accordion v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Accordion>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Accordion from 'primevue/accordion'
import type { AccordionProps } from 'primevue/accordion'

defineOptions({ inheritAttrs: false })

const props = defineProps<AccordionProps>()
const forwardedProps = computed(() => props)
</script>
