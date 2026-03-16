<template>
  <ScrollPanel v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ScrollPanel>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ScrollPanel from 'primevue/scrollpanel'
import type { ScrollPanelProps } from 'primevue/scrollpanel'

defineOptions({ inheritAttrs: false })

const props = defineProps<ScrollPanelProps>()
const forwardedProps = computed(() => props)
</script>
