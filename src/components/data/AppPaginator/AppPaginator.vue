<template>
  <Paginator v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Paginator>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Paginator from 'primevue/paginator'
import type { PaginatorProps } from 'primevue/paginator'

defineOptions({ inheritAttrs: false })

const props = defineProps<PaginatorProps>()
const forwardedProps = computed(() => props)
</script>
