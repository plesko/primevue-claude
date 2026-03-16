<template>
  <OrderList v-bind="forwardedProps">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </OrderList>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import OrderList from 'primevue/orderlist'
import type { OrderListProps } from 'primevue/orderlist'

defineOptions({ inheritAttrs: false })

const props = defineProps<OrderListProps>()
const forwardedProps = computed(() => props)
</script>
