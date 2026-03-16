<template>
  <Tab v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Tab>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Tab from 'primevue/tab'
import type { TabProps } from 'primevue/tab'

defineOptions({ inheritAttrs: false })

const props = defineProps<TabProps>()
const forwardedProps = computed(() => props)
</script>
