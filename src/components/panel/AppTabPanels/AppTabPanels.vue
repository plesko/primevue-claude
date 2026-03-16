<template>
  <TabPanels v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </TabPanels>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TabPanels from 'primevue/tabpanels'
import type { TabPanelsProps } from 'primevue/tabpanels'

defineOptions({ inheritAttrs: false })

const props = defineProps<TabPanelsProps>()
const forwardedProps = computed(() => props)
</script>
