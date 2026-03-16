<template>
  <ConfirmPopup v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </ConfirmPopup>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ConfirmPopup from 'primevue/confirmpopup'
import type { ConfirmPopupProps } from 'primevue/confirmpopup'

defineOptions({ inheritAttrs: false })

const props = defineProps<ConfirmPopupProps>()
const forwardedProps = computed(() => props)
</script>
