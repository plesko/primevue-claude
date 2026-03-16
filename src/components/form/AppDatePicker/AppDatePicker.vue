<template>
  <DatePicker v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </DatePicker>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DatePicker from 'primevue/datepicker'
import type { DatePickerProps } from 'primevue/datepicker'

defineOptions({ inheritAttrs: false })

const props = defineProps<DatePickerProps>()
const forwardedProps = computed(() => props)
</script>
