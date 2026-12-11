<template>
  <div>
    {{ store.count }}
  </div>
</template>

<script setup>
import { useCounterStore } from '@/stores/counter';


const store = useCounterStore()
</script>

<style lang="scss" scoped>

</style>
