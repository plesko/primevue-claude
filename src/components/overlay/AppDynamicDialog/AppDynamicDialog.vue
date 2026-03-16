<template>
  <DynamicDialog v-bind="forwardedProps" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DynamicDialog from 'primevue/dynamicdialog'
import type { DynamicDialogProps } from 'primevue/dynamicdialog'

defineOptions({ inheritAttrs: false })

const props = defineProps<DynamicDialogProps>()
const forwardedProps = computed(() => props)
</script>
