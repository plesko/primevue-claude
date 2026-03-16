<template>
  <DataView v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </DataView>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DataView from 'primevue/dataview'
import type { DataViewProps } from 'primevue/dataview'

defineOptions({ inheritAttrs: false })

const props = defineProps<DataViewProps>()
const forwardedProps = computed(() => props)
</script>
