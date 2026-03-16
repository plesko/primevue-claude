<template>
  <Fieldset v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Fieldset>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Fieldset from 'primevue/fieldset'
import type { FieldsetProps } from 'primevue/fieldset'

defineOptions({ inheritAttrs: false })

const props = defineProps<FieldsetProps>()
const forwardedProps = computed(() => props)
</script>
