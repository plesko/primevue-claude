<template>
  <RadioButton v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </RadioButton>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import RadioButton from 'primevue/radiobutton'
import type { RadioButtonProps } from 'primevue/radiobutton'

defineOptions({ inheritAttrs: false })

const props = defineProps<RadioButtonProps>()
const forwardedProps = computed(() => props)
</script>
