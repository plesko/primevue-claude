<template>
  <Popover v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Popover>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Popover from 'primevue/popover'
import type { PopoverProps } from 'primevue/popover'

defineOptions({ inheritAttrs: false })

const props = defineProps<PopoverProps>()
const forwardedProps = computed(() => props)
</script>
