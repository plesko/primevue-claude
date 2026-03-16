<template>
  <IconField v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </IconField>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import IconField from 'primevue/iconfield'
import type { IconFieldProps } from 'primevue/iconfield'

defineOptions({ inheritAttrs: false })

const props = defineProps<IconFieldProps>()
const forwardedProps = computed(() => props)
</script>
