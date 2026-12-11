<template>
  <div>
    <h2>CounterExample</h2>
    <p>state : {{ store.count }}, {{ count }}</p>
    <p>getters : {{ store.doubleCount }}, {{ doubleCount }}</p>
    <button @click="store.increment()">+++</button>
    <button @click="increment()">+++</button>
  </div>
</template>

<script setup>
import { useCounterStore } from '@/stores/counter'
import { storeToRefs } from 'pinia';

const store = useCounterStore()

// const { count, doubleCount } = store
const { count, doubleCount } = storeToRefs(store)
const { increment } = store
</script>

<style lang="scss" scoped>

</style>
