<template>
  <AvatarGroup v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </AvatarGroup>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AvatarGroup from 'primevue/avatargroup'
import type { AvatarGroupProps } from 'primevue/avatargroup'

defineOptions({ inheritAttrs: false })

const props = defineProps<AvatarGroupProps>()
const forwardedProps = computed(() => props)
</script>
