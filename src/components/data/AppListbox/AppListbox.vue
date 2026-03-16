<template>
  <Listbox v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Listbox>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Listbox from 'primevue/listbox'
import type { ListboxProps } from 'primevue/listbox'

defineOptions({ inheritAttrs: false })

const props = defineProps<ListboxProps>()
const forwardedProps = computed(() => props)
</script>
