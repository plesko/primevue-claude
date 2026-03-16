<template>
  <ToggleSwitch v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ToggleSwitch>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ToggleSwitch from 'primevue/toggleswitch'
import type { ToggleSwitchProps } from 'primevue/toggleswitch'

defineOptions({ inheritAttrs: false })

const props = defineProps<ToggleSwitchProps>()
const forwardedProps = computed(() => props)
</script>
