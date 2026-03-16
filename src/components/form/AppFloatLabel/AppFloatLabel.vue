<template>
  <FloatLabel v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </FloatLabel>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import FloatLabel from 'primevue/floatlabel'
import type { FloatLabelProps } from 'primevue/floatlabel'

defineOptions({ inheritAttrs: false })

const props = defineProps<FloatLabelProps>()
const forwardedProps = computed(() => props)
</script>
