<template>
  <Dock v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Dock>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Dock from 'primevue/dock'
import type { DockProps } from 'primevue/dock'

defineOptions({ inheritAttrs: false })

const props = defineProps<DockProps>()
const forwardedProps = computed(() => props)
</script>
