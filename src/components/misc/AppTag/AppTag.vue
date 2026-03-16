<template>
  <Tag v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Tag>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Tag from 'primevue/tag'
import type { TagProps } from 'primevue/tag'

defineOptions({ inheritAttrs: false })

const props = defineProps<TagProps>()
const forwardedProps = computed(() => props)
</script>
