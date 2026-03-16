<template>
  <SplitterPanel v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </SplitterPanel>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SplitterPanel from 'primevue/splitterpanel'
import type { SplitterPanelProps } from 'primevue/splitterpanel'

defineOptions({ inheritAttrs: false })

const props = defineProps<SplitterPanelProps>()
const forwardedProps = computed(() => props)
</script>
