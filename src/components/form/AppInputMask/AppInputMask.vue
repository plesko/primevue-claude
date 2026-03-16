<template>
  <InputMask v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import InputMask from 'primevue/inputmask'
import type { InputMaskProps } from 'primevue/inputmask'

defineOptions({ inheritAttrs: false })

const props = defineProps<InputMaskProps>()
const forwardedProps = computed(() => props)
</script>
