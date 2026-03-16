<template>
  <AutoComplete v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </AutoComplete>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AutoComplete from 'primevue/autocomplete'
import type { AutoCompleteProps } from 'primevue/autocomplete'

defineOptions({ inheritAttrs: false })

const props = defineProps<AutoCompleteProps>()
const forwardedProps = computed(() => props)
</script>
