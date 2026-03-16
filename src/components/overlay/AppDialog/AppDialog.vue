<template>
  <Dialog v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Dialog from 'primevue/dialog'
import type { DialogProps } from 'primevue/dialog'

defineOptions({ inheritAttrs: false })

const props = defineProps<DialogProps>()
const forwardedProps = computed(() => props)
</script>
