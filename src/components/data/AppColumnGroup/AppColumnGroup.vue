<template>
  <ColumnGroup v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ColumnGroup>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ColumnGroup from 'primevue/columngroup'
import type { ColumnGroupProps } from 'primevue/columngroup'

defineOptions({ inheritAttrs: false })

const props = defineProps<ColumnGroupProps>()
const forwardedProps = computed(() => props)
</script>
