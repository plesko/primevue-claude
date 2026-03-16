<template>
  <InputOtp v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </InputOtp>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import InputOtp from 'primevue/inputotp'
import type { InputOtpProps } from 'primevue/inputotp'

defineOptions({ inheritAttrs: false })

const props = defineProps<InputOtpProps>()
const forwardedProps = computed(() => props)
</script>
