<template>
  <InputGroup v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </InputGroup>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import InputGroup from 'primevue/inputgroup'
import type { InputGroupProps } from 'primevue/inputgroup'

defineOptions({ inheritAttrs: false })

const props = defineProps<InputGroupProps>()
const forwardedProps = computed(() => props)
</script>
