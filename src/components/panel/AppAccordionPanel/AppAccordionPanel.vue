<template>
  <AccordionPanel v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </AccordionPanel>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AccordionPanel from 'primevue/accordionpanel'
import type { AccordionPanelProps } from 'primevue/accordionpanel'

defineOptions({ inheritAttrs: false })

const props = defineProps<AccordionPanelProps>()
const forwardedProps = computed(() => props)
</script>
