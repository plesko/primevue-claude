<template>
  <MegaMenu v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </MegaMenu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MegaMenu from 'primevue/megamenu'
import type { MegaMenuProps } from 'primevue/megamenu'

defineOptions({ inheritAttrs: false })

const props = defineProps<MegaMenuProps>()
const forwardedProps = computed(() => props)
</script>
