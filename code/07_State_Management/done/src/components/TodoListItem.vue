<template>
  <div>
    <!-- label의 for는 체크박스의 id를 가리킴 => todo마다 다른 id -->
    <!-- 보여 주기는 :checked, 변경은 store의 action (props는 읽기 전용) -->
    <input
      type="checkbox"
      :id="`todo-${todo.id}`"
      :checked="todo.isDone"
      @change="updateTodo(todo.id)"
    >
    <label
      :for="`todo-${todo.id}`"
      :class="{ 'is-done': todo.isDone }"
    >{{ todo.text }}</label>
    <button @click="deleteTodo(todo.id)">삭제</button>
  </div>
</template>

<script setup>
import { useTodoStore } from '@/stores/todo'

defineProps({
  todo: Object
})

const store = useTodoStore()

const updateTodo = function (selectedId) {
  store.updateTodo(selectedId)
}

const deleteTodo = function (selectedId) {
  store.deleteTodo(selectedId)
}
</script>

<style scoped>
.is-done {
  text-decoration: line-through;
}
</style>
