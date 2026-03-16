<template>
  <Divider v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Divider>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Divider from 'primevue/divider'
import type { DividerProps } from 'primevue/divider'

defineOptions({ inheritAttrs: false })

const props = defineProps<DividerProps>()
const forwardedProps = computed(() => props)
</script>
