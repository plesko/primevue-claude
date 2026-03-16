<template>
  <AccordionHeader v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </AccordionHeader>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AccordionHeader from 'primevue/accordionheader'
import type { AccordionHeaderProps } from 'primevue/accordionheader'

defineOptions({ inheritAttrs: false })

const props = defineProps<AccordionHeaderProps>()
const forwardedProps = computed(() => props)
</script>
