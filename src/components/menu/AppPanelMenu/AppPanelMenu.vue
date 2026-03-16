<template>
  <PanelMenu v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </PanelMenu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import PanelMenu from 'primevue/panelmenu'
import type { PanelMenuProps } from 'primevue/panelmenu'

defineOptions({ inheritAttrs: false })

const props = defineProps<PanelMenuProps>()
const forwardedProps = computed(() => props)
</script>
