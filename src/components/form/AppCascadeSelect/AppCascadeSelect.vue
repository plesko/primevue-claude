<template>
  <CascadeSelect v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </CascadeSelect>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import CascadeSelect from 'primevue/cascadeselect'
import type { CascadeSelectProps } from 'primevue/cascadeselect'

defineOptions({ inheritAttrs: false })

const props = defineProps<CascadeSelectProps>()
const forwardedProps = computed(() => props)
</script>
