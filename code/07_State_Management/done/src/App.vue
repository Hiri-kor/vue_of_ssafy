<template>
  <div>
    <!-- [Pinia 구성 요소 활용] (counter store) -->
    <CounterExample />
    <hr>

    <!-- [Pinia 실습] Todo (todo store) -->
    <h1>Todo Project</h1>
    <h2>완료된 Todo 개수 : {{ store.doneTodosCount }}</h2>
    <TodoList />
    <TodoForm />
  </div>
</template>

<script setup>
import CounterExample from '@/components/CounterExample.vue'
import TodoForm from '@/components/TodoForm.vue'
import TodoList from '@/components/TodoList.vue'
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore()
</script>
