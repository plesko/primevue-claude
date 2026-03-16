<template>
  <Textarea v-bind="$attrs" />
</template>

<script setup lang="ts">
import Textarea from 'primevue/textarea'
// TextareaProps extends TextareaHTMLAttributes which @vue/compiler-sfc cannot
// resolve at build time. We forward $attrs directly.
</script>
