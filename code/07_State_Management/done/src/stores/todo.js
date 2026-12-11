import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// counter.js는 구성 요소(state, getters, actions) 학습용 예시
// Todo는 역할에 맞게 todo.js / useTodoStore로 작성
export const useTodoStore = defineStore('todo', () => {
  // [state]
  const todos = ref([])

  // [actions] todo 생성
  const addTodo = function (todoText) {
    todos.value.push({
      // Date.now(): 현재 시각(밀리초) => 새로고침해도 겹치지 않는 id
      // (let id = 0 + id++ 방식은 새로고침하면 0부터 다시 시작해 저장된 todo와 id가 겹침)
      id: Date.now(),
      text: todoText,
      isDone: false
    })
  }

  // [actions] todo 삭제
  const deleteTodo = function (selectedId) {
    // 1. findIndex + splice (하나만 삭제)
    const index = todos.value.findIndex((todo) => todo.id === selectedId)
    todos.value.splice(index, 1)

    // 2. filter (전체 배열 재생성)
    // todos.value = todos.value.filter((todo) => todo.id !== selectedId)
  }

  // [actions] todo 완료 여부 수정
  const updateTodo = function (selectedId) {
    // 1. forEach (하나만 수정)
    todos.value.forEach((todo) => {
      if (todo.id === selectedId) {
        todo.isDone = !todo.isDone
      }
    })

    // 2. map (전체 배열 재생성, 수정할 항목은 전개 구문으로 새 객체)
    // todos.value = todos.value.map((todo) => {
    //   if (todo.id === selectedId) {
    //     return { ...todo, isDone: !todo.isDone }
    //   }
    //   return todo
    // })
  }

  // [getters] 완료된 todo 개수
  const doneTodosCount = computed(() => {
    const doneTodos = todos.value.filter((todo) => todo.isDone)
    return doneTodos.length
  })

  // 반환하지 않은 ref는 Pinia의 state가 아님 (DevTools 표시·persist 저장 대상에서 빠짐)
  return { todos, addTodo, deleteTodo, updateTodo, doneTodosCount }
}, { persist: true })
