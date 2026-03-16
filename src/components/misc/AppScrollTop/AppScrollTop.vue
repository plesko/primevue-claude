<template>
  <ScrollTop v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ScrollTop>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ScrollTop from 'primevue/scrolltop'
import type { ScrollTopProps } from 'primevue/scrolltop'

defineOptions({ inheritAttrs: false })

const props = defineProps<ScrollTopProps>()
const forwardedProps = computed(() => props)
</script>
