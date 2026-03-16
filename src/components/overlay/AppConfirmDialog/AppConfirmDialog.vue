<template>
  <ConfirmDialog v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ConfirmDialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ConfirmDialog from 'primevue/confirmdialog'
import type { ConfirmDialogProps } from 'primevue/confirmdialog'

defineOptions({ inheritAttrs: false })

const props = defineProps<ConfirmDialogProps>()
const forwardedProps = computed(() => props)
</script>
