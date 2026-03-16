<template>
  <ProgressBar v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ProgressBar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ProgressBar from 'primevue/progressbar'
import type { ProgressBarProps } from 'primevue/progressbar'

defineOptions({ inheritAttrs: false })

const props = defineProps<ProgressBarProps>()
const forwardedProps = computed(() => props)
</script>
