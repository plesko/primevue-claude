<template>
  <DataTable v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </DataTable>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DataTable from 'primevue/datatable'
import type { DataTableProps } from 'primevue/datatable'

defineOptions({ inheritAttrs: false })

const props = defineProps<DataTableProps>()
const forwardedProps = computed(() => props)
</script>
