<template>
  <SplitButton v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </SplitButton>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SplitButton from 'primevue/splitbutton'
import type { SplitButtonProps } from 'primevue/splitbutton'

defineOptions({ inheritAttrs: false })

const props = defineProps<SplitButtonProps>()
const forwardedProps = computed(() => props)
</script>
