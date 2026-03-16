<template>
  <Column v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Column>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Column from 'primevue/column'
import type { ColumnProps } from 'primevue/column'

defineOptions({ inheritAttrs: false })

const props = defineProps<ColumnProps>()
const forwardedProps = computed(() => props)
</script>
