<template>
  <Tabs v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Tabs>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Tabs from 'primevue/tabs'
import type { TabsProps } from 'primevue/tabs'

defineOptions({ inheritAttrs: false })

const props = defineProps<TabsProps>()
const forwardedProps = computed(() => props)
</script>
