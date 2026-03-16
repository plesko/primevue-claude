<template>
  <ContextMenu v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ContextMenu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ContextMenu from 'primevue/contextmenu'
import type { ContextMenuProps } from 'primevue/contextmenu'

defineOptions({ inheritAttrs: false })

const props = defineProps<ContextMenuProps>()
const forwardedProps = computed(() => props)
</script>
