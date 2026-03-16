<template>
  <IftaLabel v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </IftaLabel>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import IftaLabel from 'primevue/iftalabel'
import type { IftaLabelProps } from 'primevue/iftalabel'

defineOptions({ inheritAttrs: false })

const props = defineProps<IftaLabelProps>()
const forwardedProps = computed(() => props)
</script>
