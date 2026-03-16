<template>
  <Editor v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Editor>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Editor from 'primevue/editor'
import type { EditorProps } from 'primevue/editor'

defineOptions({ inheritAttrs: false })

const props = defineProps<EditorProps>()
const forwardedProps = computed(() => props)
</script>
