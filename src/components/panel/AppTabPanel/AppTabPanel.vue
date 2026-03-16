<template>
  <TabPanel v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </TabPanel>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TabPanel from 'primevue/tabpanel'
import type { TabPanelProps } from 'primevue/tabpanel'

defineOptions({ inheritAttrs: false })

const props = defineProps<TabPanelProps>()
const forwardedProps = computed(() => props)
</script>
