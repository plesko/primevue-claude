<template>
  <ImageCompare v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ImageCompare>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ImageCompare from 'primevue/imagecompare'
import type { ImageCompareProps } from 'primevue/imagecompare'

defineOptions({ inheritAttrs: false })

const props = defineProps<ImageCompareProps>()
const forwardedProps = computed(() => props)
</script>
