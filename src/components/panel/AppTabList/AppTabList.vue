<template>
  <TabList v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </TabList>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TabList from 'primevue/tablist'
import type { TabListProps } from 'primevue/tablist'

defineOptions({ inheritAttrs: false })

const props = defineProps<TabListProps>()
const forwardedProps = computed(() => props)
</script>
