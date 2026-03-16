<template>
  <Terminal v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Terminal from 'primevue/terminal'
import type { TerminalProps } from 'primevue/terminal'

defineOptions({ inheritAttrs: false })

const props = defineProps<TerminalProps>()
const forwardedProps = computed(() => props)
</script>
