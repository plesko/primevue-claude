<template>
  <Panel v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Panel>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Panel from 'primevue/panel'
import type { PanelProps } from 'primevue/panel'

defineOptions({ inheritAttrs: false })

const props = defineProps<PanelProps>()
const forwardedProps = computed(() => props)
</script>
