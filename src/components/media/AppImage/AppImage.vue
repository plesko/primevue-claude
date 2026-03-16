<template>
  <Image v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Image>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Image from 'primevue/image'
import type { ImageProps } from 'primevue/image'

defineOptions({ inheritAttrs: false })

const props = defineProps<ImageProps>()
const forwardedProps = computed(() => props)
</script>
