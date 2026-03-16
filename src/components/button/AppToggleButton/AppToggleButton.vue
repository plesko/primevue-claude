<template>
  <ToggleButton v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ToggleButton>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ToggleButton from 'primevue/togglebutton'
import type { ToggleButtonProps } from 'primevue/togglebutton'

defineOptions({ inheritAttrs: false })

const props = defineProps<ToggleButtonProps>()
const forwardedProps = computed(() => props)
</script>
