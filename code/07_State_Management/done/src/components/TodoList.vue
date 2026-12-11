<template>
  <div>
    <!-- store의 todos를 반복하며 개별 todo를 props로 전달 -->
    <TodoListItem
      v-for="todo in store.todos"
      :key="todo.id"
      :todo="todo"
    />
  </div>
</template>

<script setup>
import TodoListItem from '@/components/TodoListItem.vue'
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore()
</script>
