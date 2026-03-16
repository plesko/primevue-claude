<template>
  <SpeedDial v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </SpeedDial>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SpeedDial from 'primevue/speeddial'
import type { SpeedDialProps } from 'primevue/speeddial'

defineOptions({ inheritAttrs: false })

const props = defineProps<SpeedDialProps>()
const forwardedProps = computed(() => props)
</script>
