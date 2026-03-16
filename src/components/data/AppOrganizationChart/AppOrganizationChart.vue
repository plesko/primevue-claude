<template>
  <OrganizationChart v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </OrganizationChart>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import OrganizationChart from 'primevue/organizationchart'
import type { OrganizationChartProps } from 'primevue/organizationchart'

defineOptions({ inheritAttrs: false })

const props = defineProps<OrganizationChartProps>()
const forwardedProps = computed(() => props)
</script>
