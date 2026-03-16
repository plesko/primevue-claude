<template>
  <Breadcrumb v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Breadcrumb>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Breadcrumb from 'primevue/breadcrumb'
import type { BreadcrumbProps } from 'primevue/breadcrumb'

defineOptions({ inheritAttrs: false })

const props = defineProps<BreadcrumbProps>()
const forwardedProps = computed(() => props)
</script>
