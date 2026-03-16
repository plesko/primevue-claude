<template>
  <Checkbox v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Checkbox>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Checkbox from 'primevue/checkbox'
import type { CheckboxProps } from 'primevue/checkbox'

defineOptions({ inheritAttrs: false })

const props = defineProps<CheckboxProps>()
const forwardedProps = computed(() => props)
</script>
