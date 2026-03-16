<template>
  <TreeTable v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </TreeTable>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TreeTable from 'primevue/treetable'
import type { TreeTableProps } from 'primevue/treetable'

defineOptions({ inheritAttrs: false })

const props = defineProps<TreeTableProps>()
const forwardedProps = computed(() => props)
</script>
