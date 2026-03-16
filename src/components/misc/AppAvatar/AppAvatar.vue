<template>
  <Avatar v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Avatar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Avatar from 'primevue/avatar'
import type { AvatarProps } from 'primevue/avatar'

defineOptions({ inheritAttrs: false })

const props = defineProps<AvatarProps>()
const forwardedProps = computed(() => props)
</script>
