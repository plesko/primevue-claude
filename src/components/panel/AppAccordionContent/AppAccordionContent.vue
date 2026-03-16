<template>
  <AccordionContent v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </AccordionContent>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AccordionContent from 'primevue/accordioncontent'
import type { AccordionContentProps } from 'primevue/accordioncontent'

defineOptions({ inheritAttrs: false })

const props = defineProps<AccordionContentProps>()
const forwardedProps = computed(() => props)
</script>
