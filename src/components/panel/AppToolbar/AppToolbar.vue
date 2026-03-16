<template>
  <Toolbar v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Toolbar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Toolbar from 'primevue/toolbar'
import type { ToolbarProps } from 'primevue/toolbar'

defineOptions({ inheritAttrs: false })

const props = defineProps<ToolbarProps>()
const forwardedProps = computed(() => props)
</script>
