<template>
  <InputGroupAddon v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </InputGroupAddon>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import InputGroupAddon from 'primevue/inputgroupaddon'
import type { InputGroupAddonProps } from 'primevue/inputgroupaddon'

defineOptions({ inheritAttrs: false })

const props = defineProps<InputGroupAddonProps>()
const forwardedProps = computed(() => props)
</script>
