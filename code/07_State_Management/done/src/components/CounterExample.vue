<!--
  교재 28번 "Pinia 구성 요소 활용: 사전 준비"에서 만들고 App.vue에 등록
  29~32번 "Pinia 구성 요소 활용" 코드를 이 파일에 작성
-->
<template>
  <div>
    <h2>Pinia 구성 요소 활용 (counter store)</h2>

    <!-- state -->
    <p>state : {{ store.count }}</p>

    <!-- getters -->
    <p>getters : {{ store.doubleCount }}</p>

    <!-- actions -->
    <button @click="store.increment()">+++</button>

    <!-- storeToRefs로 꺼낸 값: +++를 누르면 함께 바뀜 -->
    <p>storeToRefs : {{ count }} / {{ doubleCount }}</p>
    <!-- 구조분해한 action도 그대로 동작 -->
    <button @click="increment">+++ (구조분해한 action)</button>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useCounterStore } from '@/stores/counter'

const store = useCounterStore()

// state 참조 및 변경
console.log(store.count)
const newNumber = store.count + 1
console.log(newNumber)
// store.count++  // 직접 변경도 가능 (주석을 풀면 시작 값이 1 증가)

// getters 참조
console.log(store.doubleCount)

// actions 호출
// store.increment()  // 주석을 풀면 시작 값이 1 증가

// storeToRefs
// 수업 실습은 store.으로 접근 — 구조분해하고 싶을 때만 storeToRefs 사용
//        (storeToRefs로 꺼낸 값은 ref라 스크립트에서 count.value처럼 .value 필요)
// (X) 값만 복사됨 => count가 바뀌어도 화면 그대로
// const { count, doubleCount } = store

// (O) state·getters는 storeToRefs로 꺼내기 (반응형 유지)
const { count, doubleCount } = storeToRefs(store)

// (O) actions(함수)는 그냥 구조분해해도 됨
const { increment } = store
</script>
