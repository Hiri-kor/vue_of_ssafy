<template>
  <div>
    <h1>TodoExample</h1>
    <h2>{{ store.doneTodosCount }}</h2>
    <TodoList />
    <TodoForm />
    <hr>
    <!-- <Dummy /> -->
    <CounterExample />
    <!-- <h3>{{ store.count }}</h3> -->

  </div>
</template>

<script setup>
import CounterExample from '@/components/CounterExample.vue';
import { useCounterStore } from '@/stores/counter'
import Dummy from '@/components/Dummy.vue';
import TodoList from '@/components/TodoList.vue';
import TodoForm from '@/components/TodoForm.vue';
import { useTodoStore } from './stores/todo';

// const store = useCounterStore()
const store = useTodoStore()

</script>

<style scoped></style>
