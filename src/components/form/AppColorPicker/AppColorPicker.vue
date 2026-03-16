<template>
  <ColorPicker v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ColorPicker from 'primevue/colorpicker'
import type { ColorPickerProps } from 'primevue/colorpicker'

defineOptions({ inheritAttrs: false })

const props = defineProps<ColorPickerProps>()
const forwardedProps = computed(() => props)
</script>
