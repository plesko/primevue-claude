<template>
  <Toast v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Toast>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Toast from 'primevue/toast'
import type { ToastProps } from 'primevue/toast'

defineOptions({ inheritAttrs: false })

const props = defineProps<ToastProps>()
const forwardedProps = computed(() => props)
</script>
