<template>
  <TreeSelect v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </TreeSelect>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TreeSelect from 'primevue/treeselect'
import type { TreeSelectProps } from 'primevue/treeselect'

defineOptions({ inheritAttrs: false })

const props = defineProps<TreeSelectProps>()
const forwardedProps = computed(() => props)
</script>
