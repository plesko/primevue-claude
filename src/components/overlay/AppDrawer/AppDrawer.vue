<template>
  <Drawer v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Drawer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Drawer from 'primevue/drawer'
import type { DrawerProps } from 'primevue/drawer'

defineOptions({ inheritAttrs: false })

const props = defineProps<DrawerProps>()
const forwardedProps = computed(() => props)
</script>
