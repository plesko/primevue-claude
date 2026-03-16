<template>
  <Tree v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Tree>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Tree from 'primevue/tree'
import type { TreeProps } from 'primevue/tree'

defineOptions({ inheritAttrs: false })

const props = defineProps<TreeProps>()
const forwardedProps = computed(() => props)
</script>
