<template>
  <div>
    <!-- <form @submit.prevent="store.addTodo(todoText)"> -->
    <form @submit.prevent="createTodo">
      <input type="text" v-model="todoText">
      <input type="submit" value="추가">
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore()
const todoText = ref('')

// store의 addTodo 액션을 직접 호출해도 되지만
// createTodo를 만들면 addTodo 호출 전후로 추가 로직을 작성할 수 있음
const createTodo = function () {
  // 호출 전: 빈 입력 막기
  if (todoText.value.trim() === '') return
  store.addTodo(todoText.value)
  // 호출 후: 데이터를 비우면 v-model이 input도 함께 비움
  // (form.reset()은 화면만 비우고 todoText는 그대로 남음)
  todoText.value = ''
}
</script>
