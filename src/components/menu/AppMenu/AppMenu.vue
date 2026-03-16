<template>
  <Menu v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Menu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Menu from 'primevue/menu'
import type { MenuProps } from 'primevue/menu'

defineOptions({ inheritAttrs: false })

const props = defineProps<MenuProps>()
const forwardedProps = computed(() => props)
</script>
