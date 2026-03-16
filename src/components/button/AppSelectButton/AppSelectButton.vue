<template>
  <SelectButton v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </SelectButton>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SelectButton from 'primevue/selectbutton'
import type { SelectButtonProps } from 'primevue/selectbutton'

defineOptions({ inheritAttrs: false })

const props = defineProps<SelectButtonProps>()
const forwardedProps = computed(() => props)
</script>
