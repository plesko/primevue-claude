<template>
  <Galleria v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Galleria>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Galleria from 'primevue/galleria'
import type { GalleriaProps } from 'primevue/galleria'

defineOptions({ inheritAttrs: false })

const props = defineProps<GalleriaProps>()
const forwardedProps = computed(() => props)
</script>
