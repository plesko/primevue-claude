<template>
  <Menubar v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Menubar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Menubar from 'primevue/menubar'
import type { MenubarProps } from 'primevue/menubar'

defineOptions({ inheritAttrs: false })

const props = defineProps<MenubarProps>()
const forwardedProps = computed(() => props)
</script>
