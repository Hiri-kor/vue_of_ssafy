## 학습 시작 & 학습 목표

> **Props는 훌륭한 도구지만, 컴포넌트 구조가 5단계 이상 깊어진다면 어떨까요?**

1. 여러 컴포넌트를 거쳐 데이터를 전달하는 방식은 코드를 복잡하게 만듭니다.
2. 멀리 떨어진 컴포넌트 간의 통신은 수많은 emit 이벤트를 낳아 유지보수를 어렵게 합니다.

- ➤ 이번 시간에는 중앙 데이터 저장소(store)를 만드는 **Pinia** 상태 관리 기법을 배워봅시다.

### 학습 목표

- Props와 Emit 방식의 상태 관리 문제점을 설명할 수 있다.
- Pinia의 state, getters, actions의 역할을 이해한다.
- `defineStore` 함수를 사용해 중앙 저장소(store)를 정의한다.
- 컴포넌트에서 Pinia store를 호출하여 상태를 사용할 수 있다.
- 컴포넌트에서 store의 action을 호출해 state를 변경한다.
- store의 getters를 활용하여 계산된 값을 얻을 수 있다.
- Pinia 플러그인을 사용해 상태를 Local Storage에 저장한다.

### 목차

| State Management | State management library (Pinia) | Pinia 실습 | 참고 |
|---|---|---|---|
| | Pinia<br>Pinia 구조<br>Pinia 구성 요소 활용 | 사전 준비<br>Todo 조회 (Read)<br>Todo 생성 (Create)<br>Todo 삭제 (Delete)<br>Todo 수정 (Update)<br>수정과 삭제 구현 방식<br>Todo 카운팅<br>Local Storage | Pinia 활용 시점 |

## State Management

**State Management** — 상태 관리

### Vue 컴포넌트는 이미 반응형 상태를 관리하고 있음

- 상태(State) === 데이터
- 컴포넌트 구조의 단순화: 상태(State), 뷰(View), 기능(Actions)은 **"단방향 데이터 흐름"**으로 상호작용

| 구성 | 의미 |
|---|---|
| 상태 (State) | 앱 구동에 필요한 기본 데이터 |
| 뷰 (View) | 상태를 선언적으로 매핑하여 시각화 |
| 기능 (Actions) | 뷰에서 사용자 입력에 대해 반응적으로 상태를 변경할 수 있게 정의된 동작 |

```vue
<template>
  <!-- 뷰 -->
  <div>{{ count }}</div>
</template>

<script setup>
import { ref } from 'vue'

// 상태
const count = ref(0)

// 기능
const increment = function () {
  count.value++
}
</script>
```

```
     ┌──────────▶ View ──────────┐
     │                            ▼
   State ◀────────────────── Actions
```

### 상태 관리의 단순성이 무너지는 시점

- **"여러 컴포넌트가 상태를 공유할 때"**
  1. 여러 뷰가 동일한 상태에 종속되는 경우
  2. 서로 다른 뷰의 기능이 동일한 상태를 변경시켜야 하는 경우

### 1. 여러 뷰가 동일한 상태에 종속되는 경우

- 공유 상태를 공통 조상 컴포넌트로 "끌어올린" 다음 **props로 전달**하는 것
- 하지만 계층 구조가 깊어질 경우 비효율적, 관리가 어려워 짐

### 2. 서로 다른 뷰의 기능이 동일한 상태를 변경시켜야 하는 경우

- 발신(**emit**)된 이벤트를 통해 상태의 여러 복사본을 변경 및 동기화 하는 것
- 마찬가지로 관리의 패턴이 깨지기 쉽고 유지 관리할 수 없는 코드가 됨

::: note 용어
- **props** : 부모 컴포넌트가 자식 컴포넌트에게 데이터를 전달하는 통로
- **emit** : 자식 컴포넌트가 부모에게 알리는 신호
:::

### 해결 방법

- 각 컴포넌트의 공유 상태를 추출하여, **전역에서 참조할 수 있는 저장소에서 관리**
- 컴포넌트 트리는 하나의 큰 "뷰"가 되고 모든 컴포넌트는 트리 계층 구조에 관계 없이 상태에 접근하거나 기능을 사용할 수 있음
- ➤ Vue의 공식 상태 관리 라이브러리 === **"Pinia"**

::: note 비유
- **props·emit** = 쪽지 돌리기 — 끝자리 친구에게 전하려면 중간 친구들이 모두 받아서 넘겨야 함
- **Pinia** = 교실 게시판 — 누구든 직접 가서 보고, 정해진 방법(actions)으로 고침
:::

## Pinia

**Pinia** — Vue 공식 상태 관리 라이브러리

::: key
Pinia는 여러 컴포넌트가 함께 사용해야 하는 공통 데이터를 중앙 저장소에서 통합 관리하는 Vue의 공식 상태 관리 라이브러리입니다.
Props나 emit으로 복잡하게 데이터를 전달할 필요 없이, 어떤 컴포넌트든 중앙 저장소에 직접 접근하여 데이터를 읽거나 수정할 수 있습니다.
:::

공식 문서: <https://pinia.vuejs.org/>

### Pinia 설치

- create-vue로 프로젝트 생성 (`$ npm create vue@latest`) 시 **Pinia 추가**

```
◆ Select features to include in your project:
│ ◻ Router (SPA development)
│ ◼ Pinia (state management)
│ ...
◆ Skip all example code and start with a blank Vue project?
│ ● Yes / ○ No
```

::: note
- 기능 선택에서 Pinia는 **space로 체크**해야 선택됨 (enter만 누르면 Pinia 없이 생성)
- 마지막 질문(Skip all example code ...?)은 **Yes** (`stores/counter.js` 예시는 그대로 남음)
:::

### Vue 프로젝트 구조 변화

- `stores` 폴더 신규 생성, 그 안에 `counter.js` 예시 파일 생성

```
src
├── assets/
├── components/
├── stores/          ← 신규
│   └── counter.js
├── App.vue
└── main.js
```

```js
// main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())  // 앱에 Pinia 플러그인 등록
app.mount('#app')
```

## Pinia 구조

### Pinia 구성 요소

1. store
2. state
3. getters
4. actions
5. 반환 값
6. plugin

### Pinia store 해부도

| Pinia | Vue (Composition API) |
|---|---|
| state | `ref()` |
| getters | `computed()` |
| actions | `function()` |

- **return 한 것만** 컴포넌트에서 사용 가능

```js
defineStore('counter', () => {
  const count = ref(0)                            // state
  const double = computed(() => count.value * 2)  // getters
  function increment() { count.value++ }          // actions

  return { count, double, increment }             // ← 반환한 것만 공개
})
```

```
          useCounterStore()
        ┌────────┴─────────┐
   ComponentA          ComponentB (깊이 무관)
   store.count         store.double
   store.increment()
```

- 같은 store 인스턴스를 공유 ⇒ 한 곳에서 바꾸면 모두 갱신

### 1. store

- 공통 데이터를 관리하는 **중앙 저장소**
- 모든 컴포넌트가 공유하는 상태이며, 기능이 작성됨
- `defineStore()`의 반환 값(store를 꺼내는 함수)을 담는 변수 이름은 **`use…Store`** 패턴 권장 (예: `useCounterStore`)
- `defineStore()`의 첫번째 인자는 애플리케이션 전체에 걸쳐 사용하는 **store의 고유 ID**

```js
// stores/counter.js

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})
```

::: note
생성된 코드의 `function` 선언문과 수업에서 쓰는 `const` 함수 표현식은 동작이 같음 ➔ 수업에서는 `const` 방식 사용
:::

### 2. state

- 중앙 저장소에 저장되는 **반응형 상태**
- 값(count)을 변경하면 이 값을 사용하는 모든 컴포넌트 화면이 알아서 업데이트
- `ref()`와 같은 역할

```js
const count = ref(0)
```

### 3. getters

- **계산된 값**
- state를 기반으로 파생된 값을 정의
- `computed()`와 똑같은 역할

```js
const doubleCount = computed(() => count.value * 2)
```

### 4. actions

- state를 **변경**하는 역할
- methods와 같은 역할

```js
function increment() {
  count.value++
}
```

### 5. 반환 값

- pinia의 상태들을 사용하려면 **반드시 반환해야 함**

```js
return { count, doubleCount, increment }
```

::: warn
반환하지 않은 ref는 Pinia의 state가 아님 ➔ DevTools 표시·persist 저장 대상에서 빠짐
:::

### 6. plugin

- 애플리케이션의 상태 관리에 필요한 추가 기능을 제공하거나 확장하는 도구나 모듈
- 애플리케이션의 상태 관리를 더욱 간편하고 유연하게 만들어주며 패키지 매니저로 설치 이후 별도 설정을 통해 추가 됨
- 예) 모든 스토어의 상태를 자동으로 localStorage에 저장·복원
  - state 값이 변경될 때마다 자동으로 localStorage에 저장 ➔ 새로고침해도 값 유지
- ※ 마지막 챕터(Local Storage)에서 학습 예정

::: code counter

## Pinia 구성 요소 활용

### 사전 준비

- `src/components/CounterExample.vue` 작성 후 App 컴포넌트에 등록

```vue
<!-- CounterExample.vue -->
<template>
  <div>
    <h2>Pinia 구성 요소 활용</h2>
  </div>
</template>
```

```vue
<!-- App.vue -->
<template>
  <CounterExample />
</template>

<script setup>
import CounterExample from '@/components/CounterExample.vue'
</script>
```

### state 활용

- 각 컴포넌트 깊이에 관계 없이 store 인스턴스로 state에 접근하여 직접 읽고 쓸 수 있음
- 만약 store에 state를 정의하지 않았다면 컴포넌트에서 새로 추가할 수 없음

```vue
<!-- CounterExample.vue -->
<script setup>
import { useCounterStore } from '@/stores/counter'

const store = useCounterStore()

// state 참조 및 변경
console.log(store.count)
const newNumber = store.count + 1
store.count++  // 직접 변경도 가능
</script>

<template>
  <p>state : {{ store.count }}</p>
</template>
```

### getters 활용

- getters 역시 store 인스턴스로 직접 접근 가능

```js
// CounterExample.vue

// getters 참조
console.log(store.doubleCount)
```

```vue
<p>getters : {{ store.doubleCount }}</p>
```

### actions 활용

- store의 actions 역시 store 인스턴스를 통해 직접 접근 및 호출 가능

```js
// CounterExample.vue

// actions 호출
store.increment()
```

```vue
<button @click="store.increment()">+++</button>
```

::: note
- getters와 달리 **state 조작, 비동기, API 호출**이나 다른 로직을 진행할 수 있음
- 추후 actions 안에서 axios로 Django 서버에 요청하고, 응답을 state에 저장
:::

### storeToRefs

- store를 그냥 구조분해하면 **값만 복사**되어 반응형이 끊김
- 구조분해하려면 `storeToRefs()`로 꺼내기 (actions는 그냥 구조분해)

```js
// CounterExample.vue
import { storeToRefs } from 'pinia'

// (X) 값만 복사됨 => count가 바뀌어도 화면 그대로
// const { count, doubleCount } = store

// (O) state·getters는 storeToRefs로 꺼내기 (반응형 유지)
const { count, doubleCount } = storeToRefs(store)

// (O) actions(함수)는 그냥 구조분해해도 됨
const { increment } = store
```

```vue
<p>storeToRefs : {{ count }} / {{ doubleCount }}</p>
<button @click="increment">+++</button>
```

::: note
Router 교재의 "route 값을 사용하는 3가지 방법"과 같은 원리 — 반응형 객체에서 값을 꺼내 복사하는 순간 연결이 끊김
:::

- Vue devtools의 **Pinia** 탭에서 state(`counter.count`)와 getters(`doubleCount`) 값을 확인할 수 있음

### store.count vs storeToRefs

- 두 방식 모두 반응형 유지, 쓰임새가 다름

| 구분 | `store.count` | `storeToRefs(store)` |
|---|---|---|
| 출처 | 바로 보임 | `count`만 보여 지역 변수와 헷갈릴 수 있음 |
| 템플릿 | `{{ store.count }}` | `{{ count }}` (짧음) |
| 스크립트 | `store.count++` (.value 없음) | `count.value++` (.value 필요) |
| 준비 코드 | 없음 | import + 구조분해 한 줄 |
| store 여러 개 | `todoStore.todos`처럼 구분 쉬움 | 이름 겹치면 별칭 필요 |
| 어울리는 상황 | 대부분의 컴포넌트 | 같은 store 값을 여러 번 쓸 때 |

::: tip
- `storeToRefs`로 꺼낸 값은 ref ➔ 스크립트에서 `.value` 필요
- 수업 실습은 `store.`으로 접근, 구조분해하고 싶을 때만 `storeToRefs`
:::

::: code CounterExample

## Pinia 실습

### Todo 프로젝트 구조

- Pinia를 활용한 Todo 프로젝트 구현
- 구현 기능
  1. Todo CRUD
  2. Todo 개수 계산 (완료된 Todo 개수)

```
        App
     ┌───┴────┐
 TodoForm   TodoList
               │
          TodoListItem
```

### 사전 준비 (1/3)

- TodoListItem 컴포넌트 작성

```vue
<!-- TodoListItem.vue -->
<template>
  <div></div>
</template>
```

- TodoList 컴포넌트 작성 및 TodoListItem 컴포넌트 등록

```vue
<!-- TodoList.vue -->
<template>
  <div>
    <TodoListItem />
  </div>
</template>

<script setup>
import TodoListItem from '@/components/TodoListItem.vue'
</script>
```

### 사전 준비 (2/3)

- TodoForm 컴포넌트 작성

```vue
<!-- TodoForm.vue -->
<template>
  <div></div>
</template>
```

### 사전 준비 (3/3)

- App 컴포넌트에 TodoList, TodoForm 컴포넌트 등록

```vue
<!-- App.vue -->
<template>
  <div>
    <hr>
    <h1>Todo Project</h1>
    <TodoList />
    <TodoForm />
  </div>
</template>

<script setup>
import TodoList from '@/components/TodoList.vue'
import TodoForm from '@/components/TodoForm.vue'
</script>
```

- DevTools의 컴포넌트 트리에서 App > TodoList > TodoListItem, TodoForm 구조 확인

## Todo 조회 (Read)

### Todo 조회 (1/3)

- store에 임시 todos 목록 state를 정의

```js
// stores/todo.js

import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([
    { id: 1, text: '할 일 1', isDone: false },
    { id: 2, text: '할 일 2', isDone: false },
  ])

  return { todos }
})
```

::: note
`counter.js`는 구성 요소(state, getters, actions) 학습용 예시 ➔ Todo는 역할에 맞게 `todo.js` / `useTodoStore`로 새로 작성
:::

### Todo 조회 (2/3)

- store의 todos state를 참조
- 하위 컴포넌트인 TodoListItem을 반복하면서 개별 todo를 props로 전달

```vue
<!-- TodoList.vue -->
<template>
  <div>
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
```

### Todo 조회 (3/3)

- props 정의 후 데이터 출력 확인

```vue
<!-- TodoListItem.vue -->
<template>
  <div>
    <input type="checkbox" :id="`todo-${todo.id}`">
    <label :for="`todo-${todo.id}`">{{ todo.text }}</label>
    <button>삭제</button>
  </div>
</template>

<script setup>
defineProps({
  todo: Object
})
</script>
```

::: note
label의 `for`는 체크박스의 `id`를 가리킴 ➔ todo마다 다른 id가 필요하므로 `todo-${todo.id}` 형태로 작성
:::

::: code TodoList

## Todo 생성 (Create)

### Todo 생성 (1/3)

- todos 목록에 todo를 생성 및 추가하는 `addTodo` 액션 정의

```js
// stores/todo.js

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([])

  const addTodo = function (todoText) {
    todos.value.push({
      id: Date.now(),
      text: todoText,
      isDone: false
    })
  }

  return { todos, addTodo }
})
```

::: note Date.now()
- 현재 시각(밀리초) ➔ 새로고침해도 겹치지 않는 id
- `let id = 0` + `id++` 방식은 새로고침하면 0부터 다시 시작 ➔ Local Storage에 저장된 todo와 id가 겹침
:::

### Todo 생성 (2/3)

- TodoForm에서 실시간으로 입력되는 사용자 데이터를 양방향 바인딩하여 반응형 변수로 할당

```vue
<!-- TodoForm.vue -->
<template>
  <div>
    <form>
      <input type="text" v-model="todoText">
      <input type="submit" value="추가">
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const todoText = ref('')
</script>
```

### Todo 생성 (3/3)

- submit 이벤트가 발생 했을 때 사용자 입력 텍스트를 인자로 전달하여 store에 정의한 `addTodo` 액션 메서드를 호출

```vue
<!-- TodoForm.vue -->
<template>
  <div>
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

const createTodo = function () {
  store.addTodo(todoText.value)
  todoText.value = ''
}
</script>
```

### createTodo 함수를 따로 만드는 이유

- `@submit.prevent="store.addTodo(todoText)"`처럼 직접 호출해도 되지만
- createTodo를 만들면 `addTodo` 호출 **전후로 추가 로직**을 작성할 수 있음

```js
const createTodo = function () {
  // 호출 전: 빈 입력 막기
  if (todoText.value.trim() === '') return
  store.addTodo(todoText.value)
  // 호출 후: 데이터를 비우면 v-model이 input도 함께 비움
  todoText.value = ''
}
```

::: code TodoForm

## Todo 삭제 (Delete)

### Todo 삭제 (1/2)

- todos 목록에서 특정 todo를 삭제하는 `deleteTodo` 액션 정의

```js
// stores/todo.js

const deleteTodo = function (selectedId) {
  // todo 삭제 로직
}

return { todos, addTodo, deleteTodo }
```

- 각 todo의 삭제 버튼을 클릭할 경우 선택된 todo의 id를 인자로 전달해 `deleteTodo` 메서드 호출

```vue
<!-- TodoListItem.vue -->
<template>
  <div>
    ...
    <button @click="deleteTodo(todo.id)">삭제</button>
  </div>
</template>

<script setup>
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore()

const deleteTodo = function (selectedId) {
  store.deleteTodo(selectedId)
}
</script>
```

### Todo 삭제 (2/2)

- 전달받은 todo의 id 값을 활용해 선택된 todo를 삭제
- 삭제 구현 방식 2가지

```js
// stores/todo.js

const deleteTodo = function (selectedId) {
  // 방법 1. findIndex + splice (하나만 삭제)
  const index = todos.value.findIndex((todo) => todo.id === selectedId)
  todos.value.splice(index, 1)

  // 방법 2. filter (전체 배열 재생성)
  // todos.value = todos.value.filter((todo) => todo.id !== selectedId)
}
```

## Todo 수정 (Update)

### Todo 수정 목표

1. 각 todo 상태의 `isDone` 속성을 변경하여 todo의 완료 유무 처리하기
2. 완료된 todo에는 취소선 스타일 적용하기

### Todo 수정 (1/3)

- todos 목록에서 특정 todo의 isDone 속성을 변경하는 `updateTodo` 액션 정의

```js
// stores/todo.js

const updateTodo = function (selectedId) {
  // todo 수정 로직
}

return { todos, addTodo, deleteTodo, updateTodo }
```

- 체크박스를 클릭(변경)하면 선택된 todo의 id를 인자로 전달해 `updateTodo` 메서드 호출

```vue
<!-- TodoListItem.vue -->
<input
  type="checkbox"
  :id="`todo-${todo.id}`"
  :checked="todo.isDone"
  @change="updateTodo(todo.id)"
>
```

```js
// TodoListItem.vue

const updateTodo = function (selectedId) {
  store.updateTodo(selectedId)
}
```

::: note
삭제 버튼과 같은 패턴 — `:checked`로 **보여 주기만** 하고, 실제 변경은 store가 담당
:::

### 왜 v-model을 쓰지 않을까?

- todo는 **props** ➔ 자식에서 직접 바꾸면 안 됨 (읽기 전용)
- 객체 props라서 `v-model="todo.isDone"`도 경고 없이 동작하지만, store의 원본을 컴포넌트가 **몰래 바꾸는 셈**
- 보여 주기는 `:checked`, 변경은 action ➔ **store 한 곳에서만** 상태를 관리

::: note
Component State Flow 교재의 "객체 props는 내부 값을 바꾸면 부모 원본도 바뀜"과 같은 원리
:::

### Todo 수정 (2/3)

- 전달받은 todo의 id 값을 활용해 선택된 todo의 isDone 속성을 반전
- 수정 구현 방식 2가지

```js
// stores/todo.js

const updateTodo = function (selectedId) {
  // 방법 1. forEach (하나만 수정)
  todos.value.forEach((todo) => {
    if (todo.id === selectedId) {
      todo.isDone = !todo.isDone
    }
  })

  // 방법 2. map (전체 배열 재생성, 수정할 항목은 전개 구문으로 새 객체)
  // todos.value = todos.value.map((todo) => {
  //   if (todo.id === selectedId) {
  //     return { ...todo, isDone: !todo.isDone }
  //   }
  //   return todo
  // })
}
```

### Todo 수정 (3/3)

- todo 객체의 isDone 속성 값에 따라 스타일 바인딩 적용하기

```vue
<!-- TodoListItem.vue -->
<label
  :for="`todo-${todo.id}`"
  :class="{ 'is-done': todo.isDone }"
>{{ todo.text }}</label>

<style scoped>
.is-done {
  text-decoration: line-through;
}
</style>
```

::: code TodoListItem

## 수정과 삭제 구현 방식

### 수정과 삭제 구현에 대한 2가지 관점

1. **In-place 방식** (하나만 수정/삭제)
   - 배열 전체 재생성 없이 필요한 항목만 바로 수정 또는 제거
   - 예) `findIndex` + `splice`, `forEach`
2. **전체 배열 재생성 방식**
   - 배열을 순회하면서 특정 조건을 만족하지 않으면 누락하거나, 필요한 변경 사항만 반영해 새로운 배열을 만든 뒤 기존 배열에 재할당
   - 예) `filter`, `map`

- ➤ 두 가지 접근 모두 성능과 가독성 면에서 큰 차이가 없는 경우가 많지만, 프로젝트나 팀 컨벤션에 따라 방식이 달라질 수 있음
- ➤ 중요한 것은, 무엇을 의도하고 있는지(단일 항목 수정/삭제 vs. 전체 재생성)를 **명확히 알고 선택**하는 것

## Todo 카운팅

### 완료된 todo 개수 계산 (1/2)

- 완료된 todo의 개수를 반환하는 getter `doneTodosCount` 작성 (computed)

```js
// stores/todo.js

const doneTodosCount = computed(() => {
  const doneTodos = todos.value.filter((todo) => todo.isDone)

  return doneTodos.length
})

return { todos, addTodo, deleteTodo, updateTodo, doneTodosCount }
```

### 완료된 todo 개수 계산 (2/2)

- App 컴포넌트에서 `doneTodosCount` getter를 참조

```vue
<!-- App.vue -->
<template>
  <div>
    <h1>Todo Project</h1>
    <h2>완료된 Todo 개수 : {{ store.doneTodosCount }}</h2>
    <TodoList />
    <TodoForm />
  </div>
</template>

<script setup>
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore()
</script>
```

결과: 체크한 todo 수만큼 `완료된 Todo 개수 : 1` 처럼 표시

::: code src/App.vue

## Local Storage

**Local Storage** — 브라우저 내에 key-value 쌍을 저장하는 웹 스토리지 객체

::: key
Local Storage는 웹 브라우저에 데이터를 영구적으로 저장할 수 있는 '개인 하드디스크' 같은 공간입니다.
여기에 저장된 데이터는 사용자가 직접 삭제하지 않는 한, 브라우저를 껐다 켜거나 컴퓨터를 재부팅해도 사라지지 않고 그대로 남아있습니다.
주로 사용자의 설정(예: 다크 모드, 언어) 등 서버와 상관없이 브라우저에만 기억해두면 되는 정보를 저장하는 데 사용됩니다.
:::

### Local Storage 특징

- 페이지를 새로 고침하고 브라우저를 다시 실행해도 데이터가 유지
- 쿠키와 다르게 네트워크 요청 시 서버로 전송되지 않음
- 여러 탭이나 창 간에 데이터를 공유할 수 있음

::: warn
같은 사이트의 JavaScript라면 누구나 읽을 수 있음 ➔ 비밀번호 같은 민감 정보는 저장하지 않기
:::

::: note 쿠키
서버가 사용자를 기억하려고, 브라우저에 남기는 정보
:::

### Local Storage 사용 목적

- 웹 애플리케이션에서 사용자 설정, 상태 정보, 캐시 데이터 등을 클라이언트 측에서 보관하여 웹사이트의 성능을 향상시키고 사용자 경험을 개선하기 위함

### pinia-plugin-persistedstate

- Pinia의 플러그인(plugin) 중 하나
- 웹 애플리케이션의 상태(state)를 브라우저의 local storage나 session storage에 영구적으로 저장하고 복원하는 기능을 제공

공식 문서: <https://prazdevs.github.io/pinia-plugin-persistedstate/>

### pinia-plugin-persistedstate 설정 (1/3)

- npm 설치 및 등록 (`$ npm i pinia-plugin-persistedstate`)

```js
// main.js

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()

pinia.use(piniaPluginPersistedstate)

// app.use(createPinia())
app.use(pinia)

app.mount('#app')
```

### pinia-plugin-persistedstate 설정 (2/3)

- `defineStore()`의 **3번째 인자**로 관련 객체 추가

```js
// stores/todo.js

export const useTodoStore = defineStore('todo', () => {
  ...
  return { todos, addTodo, deleteTodo, updateTodo, doneTodosCount }
}, { persist: true })
```

### pinia-plugin-persistedstate 설정 (3/3)

- 적용 결과 (개발자도구 ➔ Application ➔ Local Storage)
  - 브라우저의 Local Storage에 저장되는 `todos` state 확인
  - key: `todo` (store의 ID), value: `{"todos":[{"id":1734925617209,"text":"할 일1","isDone":false}, ...]}`

### persist 동작 흐름

- state 변경 시 Local Storage에 자동 저장, 새로고침 시 store 생성과 함께 복원

```
 store state                 플러그인                      Local Storage
 todos = [ ... ]  ─②자동 저장─▶ { persist: true }인 store만 ──▶ key: todo
 ① 값 변경 (addTodo 등)          JSON 문자열로 변환              value: {"todos":[...]}

 새로고침                                   store 생성 시
 메모리의 state는 초기화  ──③ 복원──▶  플러그인이 Local Storage 값을 읽어
 (ref([]) 상태로 다시 생성)              state에 다시 채움 ⇒ 화면 유지
```

::: code main

## 참고: Pinia 활용 시점

### 이제 모든 데이터를 store에서 관리해야 할까?

- Pinia를 사용한다고 해서 모든 데이터를 state에 넣어야 하는 것은 아님
  - ➤ 컴포넌트 내부에서만 사용하는 데이터까지 Pinia로 관리하면, **코드가 불필요하게 복잡해짐**
- pass props, emit event를 함께 사용하여 애플리케이션을 구성 해야 함
  - ➤ 단순한 부모-자식 데이터 전달은 Pinia보다 props가 더 간단하고 직관적인 방법
- ➤ 상황에 따라 적절하게 사용하는 것이 필요

### 그러면 Pinia, 언제 사용해야 할까?

- Pinia는 공유된 상태를 관리하는 데 유용하지만, 구조적인 개념을 이해하고 시작하는 비용이 큼
- 애플리케이션이 **단순**하다면 **Pinia가 없는 것**이 더 효율적일 수 있음
- 그러나 중대형 규모의 SPA를 구축하는 경우 Pinia는 자연스럽게 선택할 수 있는 단계가 오게 됨
- 결과적으로 적절한 상황에서 활용 했을 때 Pinia 효용을 극대화 할 수 있음

::: note SPA
하나의 페이지 안에서, 내용만 바꿔가며 보여주는 웹 앱
:::

## 실습

| Pinia | Local Storage |
|---|---|
| 2768. Pinia를 활용한 상태 관리하기 1 | 2774. 쇼핑 카트 기능 구현하기 - local storage 활용하기 |
| 2769. Pinia를 활용한 상태 관리하기 2 | |
| 3109. 재고 관리 애플리케이션 만들기 - 상품 목록 관리 | |
| 3110. 재고 관리 애플리케이션 만들기 - 상품 개수 관리 및 상품 삭제 | |

## 확인 문제

각 문제에 올바른 답안을 생각해봅시다.

1. Props와 Emit만 쓸 때의 문제점은?
   a) 데이터 전달이 불가능함  b) 컴포넌트 재사용이 어려움  c) 구조가 깊어지면 관리가 복잡함  d) 상태 변경을 감지할 수 없음
2. Vue의 공식 상태 관리 라이브러리는 무엇인가요?
   a) Vuex  b) Pinia  c) Redux  d) Zustand
3. Pinia에서 중앙 저장소를 정의하는 함수는?
   a) `createStore()`  b) `useStore()`  c) `defineStore()`  d) `getStore()`
4. 중앙 저장소에 저장되는 반응형 데이터는 무엇인가요?
   a) state  b) getters  c) actions  d) plugin
5. state를 기반으로 계산된 값을 만드는 것은?
   a) state  b) getters  c) actions  d) methods
6. state를 변경하는 메서드는 무엇인가요?
   a) state  b) getters  c) actions  d) mutations
7. 컴포넌트에서 store의 state에 접근하는 방법은?
   a) `store.state.count`  b) `store.count`  c) `store.getCount()`  d) `this.store.count`
8. 컴포넌트에서 store의 actions를 호출하는 방법은?
   a) `store.increment`  b) `store.increment()`  c) `store.actions.increment()`  d) `store.dispatch('increment')`
9. Pinia의 상태를 브라우저를 껐다 켜도 유지하는 방법은?
   a) 쿠키(Cookie)에 저장  b) 세션 스토리지(Session Storage)에 저장  c) 로컬 스토리지(Local Storage)에 저장  d) 서버 데이터베이스에 저장
10. pinia-plugin-persistedstate를 적용하는 방법은?
    a) defineStore의 옵션으로 persist: true 추가  b) createApp의 옵션으로 persist: true 추가  c) main.js에서 app.persist() 호출  d) useStore 호출 시 인자로 persist 전달

<details><summary>정답 및 해설</summary>

**1.** c) 구조가 깊어지면 관리가 복잡함 **2.** b) Pinia **3.** c) `defineStore()` **4.** a) state **5.** b) getters **6.** c) actions **7.** b) `store.count` **8.** b) `store.increment()` **9.** c) 로컬 스토리지(Local Storage)에 저장 **10.** a) defineStore의 옵션으로 persist: true 추가

1. 여러 컴포넌트를 거쳐 데이터를 전달(Props drilling)하는 것은 비효율적이고 코드를 복잡하게 만듭니다.
2. Pinia는 Vue 팀에서 공식적으로 권장하는 상태 관리 라이브러리로, 여러 컴포넌트의 상태를 중앙에서 관리합니다.
3. `defineStore()` 함수를 사용하여 고유 ID와 함께 새로운 중앙 저장소(store)를 정의합니다.
4. state는 `ref()`로 정의되며, 여러 컴포넌트가 공유하는 핵심 원본 데이터입니다.
5. getters는 `computed()`와 같이 state 값에 의존하여 계산된 값을 반환하며, 캐싱 기능을 가집니다.
6. actions는 state를 변경하는 로직을 함수 형태로 정의하며, 비동기 로직도 포함할 수 있습니다.
7. `useCounterStore()`처럼 defineStore가 반환한 함수로 가져온 store 인스턴스를 통해 state, getters, actions에 직접 접근할 수 있습니다.
8. actions에 정의된 함수는 store 인스턴스의 메서드처럼 직접 호출하여 사용합니다.
9. pinia-plugin-persistedstate 플러그인을 사용하여 Pinia 상태를 로컬 스토리지에 영구적으로 저장할 수 있습니다.
10. 플러그인 설치 후, 상태를 유지하고 싶은 defineStore의 세 번째 인자로 `{ persist: true }`를 전달합니다.

</details>

## 활동 정리

### 핵심 키워드

| 개념 | 설명 | 예시 |
|---|---|---|
| 상태 관리 | 여러 컴포넌트의 공유 상태를 관리 | Props, emit 혹은 중앙 저장소 사용 |
| Pinia | Vue의 공식 상태 관리 라이브러리 | 중앙 저장소(store)를 제공 |
| defineStore | 중앙 저장소(store)를 정의하는 함수 | `defineStore('counter', () => {})` |
| state | 중앙 저장소의 반응형 데이터 | `const count = ref(0)` |
| getters | state를 기반으로 한 계산된 속성 | `const double = computed(() => {})` |
| actions | state를 변경하는 메서드 | `function increment() {}` |
| 상태 유지 (Pinia) | Pinia 상태를 Local Storage에 저장 | `{ persist: true }` 옵션 사용 |

### 오늘 공부한 내용 요약 및 정리

- **Pinia**
  - Vue의 공식 상태 관리 라이브러리로, 컴포넌트들이 공유하는 상태를 관리하기 위한 중앙 저장소(store)를 제공
  - Pinia를 사용하면 어떤 컴포넌트든 props나 emit 없이 중앙 저장소에 직접 접근하여 상태를 읽거나 변경 가능
  - `defineStore()` 함수를 사용해 store를 정의하며, store는 세 가지 핵심 요소로 구성
  - state
    - `ref()`로 정의된 반응형 데이터로, 여러 컴포넌트가 공유하는 상태의 원본
  - getters
    - `computed()`로 정의되며, state를 기반으로 하는 계산된 값으로 state 원본에 의존하기 때문에 캐싱(caching) 기능이 존재
  - actions
    - function으로 정의되며, state를 변경하는 메서드임. 비동기 로직을 포함 가능
- **State Persistence**
  - Pinia의 상태는 기본적으로 메모리에 저장되므로, 페이지를 새로고침하면 초기화
  - pinia-plugin-persistedstate
    - Pinia의 상태를 브라우저의 Local Storage에 자동으로 저장하여, 새로고침해도 데이터가 유지되도록 하는 플러그인
  - Local Storage
    - 브라우저를 닫았다 열어도 데이터가 사라지지 않는 영구적인 웹 스토리지 객체
    - 플러그인을 설치하고 `main.js`에 등록한 후, defineStore의 세 번째 인자로 `{ persist: true }` 옵션을 추가하면 해당 store의 상태가 자동으로 Local Storage에 저장

### 처음 질문으로 돌아가기

**Props는 훌륭한 도구지만, 컴포넌트 구조가 5단계 이상 깊어진다면 어떨까요?**

- 데이터를 전달하기 위해 모든 중간 컴포넌트를 거쳐야 하는 건 너무나 복잡합니다.
- ➤ 우리는 Pinia 라는 중앙 저장소를 활용해 문제 해결 방법을 학습했고, 이로써 우리는 컴포넌트 구조에 얽매이지 않고 앱 전체의 상태를 일관되고 효율적으로 관리하는 방법을 배웠습니다.

```js
import { useCounterStore } from '@/stores/counter'
const store = useCounterStore()

// 이제 store.count, store.increment() 등으로 직접 접근!
```
