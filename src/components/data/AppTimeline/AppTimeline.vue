<template>
  <Timeline v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Timeline>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Timeline from 'primevue/timeline'
import type { TimelineProps } from 'primevue/timeline'

defineOptions({ inheritAttrs: false })

const props = defineProps<TimelineProps>()
const forwardedProps = computed(() => props)
</script>
