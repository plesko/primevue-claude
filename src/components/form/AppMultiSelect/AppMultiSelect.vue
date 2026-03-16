<template>
  <MultiSelect v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </MultiSelect>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MultiSelect from 'primevue/multiselect'
import type { MultiSelectProps } from 'primevue/multiselect'

defineOptions({ inheritAttrs: false })

const props = defineProps<MultiSelectProps>()
const forwardedProps = computed(() => props)
</script>
