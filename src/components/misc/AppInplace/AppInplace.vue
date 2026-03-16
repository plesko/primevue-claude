<template>
  <Inplace v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Inplace>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Inplace from 'primevue/inplace'
import type { InplaceProps } from 'primevue/inplace'

defineOptions({ inheritAttrs: false })

const props = defineProps<InplaceProps>()
const forwardedProps = computed(() => props)
</script>
