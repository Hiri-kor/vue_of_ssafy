<template>
  <div>
    <input 
      type="checkbox" 
      :id="`todo-${todo.id}`" 
      :checked="todo.isDone"
      @change="updateTodo(todo.id)"
    >
    <label 
      :for="`todo-${todo.id}`"
      :class="{ 'is-done': todo.isDone }"
    >
      {{ todo.text }}
    </label>
    &nbsp;
    <button @click="deleteTodo(todo.id)">삭제</button>
  </div>
</template>

<script setup>
import { useTodoStore } from '@/stores/todo';

defineProps({
  todo: Object,
})

const store = useTodoStore()

const deleteTodo = function (selectedId) {
  store.deleteTodo(selectedId)
}

const updateTodo = function (selectedId) {
  store.updateTodo(selectedId)
}
</script>

<style scoped>
.is-done {
  text-decoration: line-through;
}
</style>
