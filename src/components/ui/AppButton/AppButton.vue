<template>
  <Button v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </Button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'
import type { Component } from 'vue'

defineOptions({ inheritAttrs: false })

export interface AppButtonProps {
  label?: string
  icon?: string
  iconPos?: 'left' | 'right' | 'top' | 'bottom'
  iconClass?: string | object
  badge?: string
  badgeClass?: string | object
  badgeSeverity?: 'secondary' | 'info' | 'success' | 'warn' | 'danger' | 'contrast' | null
  loading?: boolean
  loadingIcon?: string
  severity?: 'secondary' | 'info' | 'success' | 'warn' | 'danger' | 'contrast' | 'help'
  raised?: boolean
  rounded?: boolean
  text?: boolean
  outlined?: boolean
  plain?: boolean
  fluid?: boolean
  link?: boolean
  size?: 'small' | 'large'
  variant?: 'outlined' | 'text' | 'link'
  disabled?: boolean
  as?: string | Component
  asChild?: boolean
  dt?: Record<string, unknown>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pt?: any
  ptOptions?: Record<string, unknown>
  unstyled?: boolean
}

const props = withDefaults(defineProps<AppButtonProps>(), {
  iconPos: 'left',
  loading: false,
  raised: false,
  rounded: false,
  text: false,
  outlined: false,
  plain: false,
  link: false,
  asChild: false,
  unstyled: false,
})

const forwardedProps = computed(() => props)
</script>
