<template>
  <FileUpload v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </FileUpload>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import FileUpload from 'primevue/fileupload'
import type { FileUploadProps } from 'primevue/fileupload'

defineOptions({ inheritAttrs: false })

const props = defineProps<FileUploadProps>()
const forwardedProps = computed(() => props)
</script>
