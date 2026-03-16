<template>
  <Knob v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Knob from 'primevue/knob'
import type { KnobProps } from 'primevue/knob'

defineOptions({ inheritAttrs: false })

const props = defineProps<KnobProps>()
const forwardedProps = computed(() => props)
</script>
