<template>
  <Splitter v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Splitter>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Splitter from 'primevue/splitter'
import type { SplitterProps } from 'primevue/splitter'

defineOptions({ inheritAttrs: false })

const props = defineProps<SplitterProps>()
const forwardedProps = computed(() => props)
</script>
