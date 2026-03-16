<template>
  <InputNumber v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </InputNumber>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import InputNumber from 'primevue/inputnumber'
import type { InputNumberProps } from 'primevue/inputnumber'

defineOptions({ inheritAttrs: false })

const props = defineProps<InputNumberProps>()
const forwardedProps = computed(() => props)
</script>
