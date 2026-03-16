<template>
  <Select v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Select>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Select from 'primevue/select'
import type { SelectProps } from 'primevue/select'

defineOptions({ inheritAttrs: false })

const props = defineProps<SelectProps>()
const forwardedProps = computed(() => props)
</script>
