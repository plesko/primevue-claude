<template>
  <Message v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Message>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Message from 'primevue/message'
import type { MessageProps } from 'primevue/message'

defineOptions({ inheritAttrs: false })

const props = defineProps<MessageProps>()
const forwardedProps = computed(() => props)
</script>
