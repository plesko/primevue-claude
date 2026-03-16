<template>
  <TieredMenu v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </TieredMenu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TieredMenu from 'primevue/tieredmenu'
import type { TieredMenuProps } from 'primevue/tieredmenu'

defineOptions({ inheritAttrs: false })

const props = defineProps<TieredMenuProps>()
const forwardedProps = computed(() => props)
</script>
