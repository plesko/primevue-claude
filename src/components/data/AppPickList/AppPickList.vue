<template>
  <PickList v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </PickList>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import PickList from 'primevue/picklist'
import type { PickListProps } from 'primevue/picklist'

defineOptions({ inheritAttrs: false })

const props = defineProps<PickListProps>()
const forwardedProps = computed(() => props)
</script>
