<!--
시험 직전 개념보기
- "## 제목" 단위로 작성하면 오른쪽 목차에 표시됩니다.
- ::: tip|note|warn|key 박스 문법을 그대로 쓸 수 있습니다.
- 시험 범위 밖: 각 교재의 '참고' 챕터, SFC 교재의 '추가 주제'(Virtual DOM, Composition API & Options API)
- 07~10(State Management, Vue with DRF)은 공지 범위 밖. '[07~10 숨김]' 주석으로 가려 둠 (07~10 섹션 1곳 + 차이점·단답형·서술형 3곳)
  다시 보이게 하려면 각 주석의 시작 줄과 끝 줄을 지우고, exam.json의 hiddenLectures를 lectures 끝으로 옮기기
  (공통 표·목록의 07~10 항목은 이름 뒤에 (07)처럼 강의 번호 표시)
-->

## 시험 직전 체크

::: warn 답안 작성 형식
- **단답형**: 문제에서 요구한 형식 그대로. 대소문자, 특수문자(`:`, `@`, `/`, `.`, `$`)까지 정확히
  - `v-bind` 약어는 `:`, `v-on` 약어는 `@`
  - `defineProps` / `defineEmits` / `onMounted` / `useRoute` / `useRouter` 는 camelCase
  - `RouterLink`, `RouterView` 는 PascalCase
- **서술형**: 30자 이상, 부분 점수 없음. 정답과 오답을 섞어 쓰면 오답 처리 → 확실한 내용만 쓰기
:::

::: tip 공부 순서 추천
1. 아래 **헷갈리는 차이점 한눈에** 표부터 확인 (시험 Tip: 유사한 기능의 차이점)
2. 강의별 핵심 정리 훑기
3. **단답형 철자·기호 체크**로 마무리
:::

## 01 Vue Intro

### SPA · CSR

| 개념 | 핵심 |
|---|---|
| **SPA** (Single Page Application) | 단일 HTML 페이지 위에서 JS가 필요한 부분만 교체하며 동작 (페이지 이동·새로고침 없음) |
| **CSR** (Client Side Rendering) | 서버는 최소한의 HTML + JS만 보내고, **브라우저가 JS를 실행**해 화면을 그림. 이후 데이터(JSON)만 비동기로 받음 |

- **장점**: 빠른 페이지 전환, 앱 같은 사용자 경험, Frontend·Backend 명확한 분리 (서버는 데이터만 보내 **서버 부하 감소**)
- **단점**: **느린 초기 로드 속도**, **SEO 문제** (콘텐츠가 JS 실행 후에 생기기 때문)

| | 지금까지 (Django) | Vue |
|---|---|---|
| 방식 | MPA + SSR | SPA + CSR |
| 첫 요청에 받는 것 | 완성된 HTML | 거의 빈 HTML + JS |
| 이후 서버가 주는 것 | HTML | JSON 데이터 |
| 화면을 그리는 곳 | 서버 | 브라우저 |

### Vue 핵심

- Vue: 사용자 인터페이스를 구축하기 위한 **JavaScript 프레임워크** (Evan You, 2014 / 현재 Vue 3)
- Client-side framework: Vue, React, Angular (Django는 서버 사이드)
- **2가지 핵심 기능**
  1. **선언적 렌더링**: 템플릿 구문으로 JS 상태를 기반으로 출력될 HTML을 선언
  2. **반응성**: JS 상태 변경을 추적해 **자동으로 DOM 업데이트**
- **Component**: 재사용 가능한 코드 블록. 앱은 중첩된 컴포넌트 **트리** 구조

### Vue 앱 만들기 (CDN)

```js
const { createApp, ref } = Vue
const app = createApp({
  setup() {
    const message = ref('Hello vue!')
    return { message }       // return한 것만 템플릿에서 사용 가능
  }
})
app.mount('#app')            // 앱 인스턴스당 mount()는 한 번만
```

- `createApp()`: Application instance 생성 (인자는 Root 컴포넌트 객체)
- `mount()`: 앱을 HTML 요소에 연결
- `setup()`: 컴포넌트 초기 설정 함수, **반드시 객체를 반환**
- `ref()`: 반응형 상태 선언. `.value` 를 가진 ref 객체로 **래핑**
  - 스크립트: `message.value` / 템플릿: `{{ message }}` (자동 **언래핑**)
- `{{ }}` (Mustache syntax): 하나의 **JS 표현식**으로 동적 텍스트 렌더링

## 02 Basic Syntax 01

### Template Syntax 4가지

| 종류 | 문법 | 포인트 |
|---|---|---|
| Text Interpolation | `{{ msg }}` | 일반 텍스트로 해석 |
| Raw HTML | `v-html="rawHtml"` | 실제 HTML로 출력. 사용자 입력에는 쓰지 않기 (XSS) |
| Attribute Bindings | `v-bind:id="dynamicId"` | 콧수염 구문은 속성 안에서 사용 불가. 값이 `null`/`undefined`면 속성 제거 |
| JavaScript Expressions | `{{ ok ? 'YES' : 'NO' }}` | 바인딩마다 **단일 표현식**만. 문(`const`, `if`)은 불가 |

### Directive

- `v-` 접두사가 붙은 특수 속성. 값은 **단일 JS 표현식** (예외: `v-for`, `v-on`, `v-slot`)
- 전체 구문: `v-on:submit.prevent="onSubmit"` = **Name** `v-on` + **Argument** `submit` (`:` 뒤) + **Modifiers** `.prevent` (`.` 뒤) + **Value** `onSubmit`

### v-bind

- 약어 **`:`** → `<img :src="imageSrc">`
- 동적 인자: `:[key]="value"` (HTML 파일에서는 대괄호 안 이름을 **소문자**로)
- **class 바인딩**
  - 객체: `:class="{ active: isActive, 'text-primary': hasInfo }"` → 값이 true인 키만 클래스로
  - 배열: `:class="[activeClass, infoClass]"`, 배열 안 객체도 가능
  - 일반 `class` 속성과 함께 쓸 수 있음
- **style 바인딩**
  - 객체: `:style="{ color: activeColor, fontSize: fontSize + 'px' }"` (camelCase 권장, kebab-case도 지원)
  - 배열: `:style="[styleObj, styleObj2]"` → 병합, 같은 속성은 **뒤의 객체가 우선**

### v-on

- 약어 **`@`** → `@click="handler"`
- **Inline handler** (`@click="count++"`) vs **Method handler** (`@click="increase"`)
- 메서드 이름만 쓰면 첫 번째 인자로 **event 객체**가 자동 전달
- 사용자 인자 + 이벤트 객체: `@click="warning('경고', $event)"` (`$event` 위치는 상관없음)
- **Event Modifiers**

| 수식어 | 동작 |
|---|---|
| `.stop` | `event.stopPropagation()` → 이벤트 **전파(버블링) 차단** |
| `.prevent` | `event.preventDefault()` → 브라우저 **기본 동작 취소** (form 새로고침, a 이동) |
| `.self` | 이벤트가 요소 **자신**에서 발생했을 때만 |
| `.once` | 최대 한 번만 실행 |
| `.capture` / `.passive` | 캡처 모드 / `{ passive: true }` |

- 수식어는 이어 붙일 수 있고 **작성 순서대로 실행**
  - `@click.prevent.self`: 자신과 자식 요소 클릭의 기본 동작까지 모두 막음
  - `@click.self.prevent`: 자기 자신을 클릭했을 때만 기본 동작을 막음
- **Key Modifiers**: `@keyup.enter="onSubmit"`, `@keydown.ctrl.enter="..."`

### Form Input Bindings · v-model

- 양방향 바인딩 2가지: ① `:value` + `@input` ② **`v-model`**
- `v-model` ≈ `:value`(데이터 → 화면) + `@input`(화면 → 데이터)
- 한글(IME)은 조합 중에 `v-model`이 갱신되지 않음 → 한 글자마다 반응해야 하면 `:value` + `@input`
- 사용 가능: `<input>`, `<select>`, `<textarea>`, components
- 체크박스: 단일 → boolean / 여러 개 → **배열**에 선택된 `value`가 담김
- select: 초기값이 어떤 option과도 일치하지 않으면 **unselected** 상태
- 수식어: `.lazy` (change 시점에 반영), `.number` (숫자로 변환), `.trim` (앞뒤 공백 제거)

## 03 Basic Syntax 02

### computed

```js
const restOfTodos = computed(() => {
  return todos.value.length > 0 ? '아직 남았다' : '퇴근!'
})
```

- 반환값은 **computed ref** (`.value`로 참조, 템플릿에서는 생략)
- 의존하는 반응형 데이터를 **자동 추적**, **의존 데이터가 바뀔 때만 재평가**, 결과를 **캐시**
- 템플릿에서 computed는 **괄호 없이** `{{ restOfTodos }}`, method는 **괄호** `{{ getRestOfTodos() }}`
- 인자가 필요한 계산이면 computed가 아닌 **method**

### v-if · v-else-if · v-else

- 조건이 false면 요소를 **DOM에서 제거**
- 여러 요소를 묶을 때 `<template v-if>` (template 태그 자체는 렌더링 안 됨)

### v-show

- 항상 DOM에 렌더링하고 **CSS `display: none`** 으로만 숨김
- `<template>`에 쓸 수 없고 `v-else`와 함께 쓸 수 없음

### v-for

- 형식: `alias in expression` → `v-for="item in items"`
- 배열: `(item, index) in arr` / 객체: `(value, key, index) in object`
- 숫자: `v-for="n in 5"` → **1부터** 5까지
- 여러 요소 반복: `<template v-for>`, 중첩 v-for에서 하위 scope는 상위 scope에 접근 가능
- **key**: `:key="item.id"` → 각 항목의 고유 식별자. **number 또는 string**만
  - 권장: DB 고유 ID, UUID / 피하기: 배열 **index**, 객체 자체
  - index를 쓰면 삭제·추가 시 번호가 밀려 상태(입력값, 체크)가 다른 항목에 붙음
- **v-for + v-if 같은 요소에 함께 쓰지 않기**: Vue 3에서는 **v-if 우선순위가 더 높아** v-for 변수에 접근 불가
  - 해결 ① `computed`로 **필터링된 목록**을 만들어 반복
  - 해결 ② `<template v-for>`로 감싸고 안쪽 요소로 **v-if 위치 이동**

### watch

```js
watch(source, (newValue, oldValue) => {
  // source가 바뀔 때 실행
})
watch([foo, bar], ([newFoo, newBar], [prevFoo, prevBar]) => {})
```

- 첫 인자: 감시 대상 (반응형 변수, 값을 반환하는 함수 등) / 둘째 인자: 콜백
- 여러 source는 **배열**로, 콜백 인자도 같은 순서의 배열
- ref 배열·객체 내부 변경까지 감시: `{ deep: true }`

### Lifecycle Hooks

- 컴포넌트 생성 → 마운트 → 업데이트 → 소멸 단계마다 실행되는 함수
- 주로 쓰는 것: **`onMounted`** (초기 렌더링·DOM 생성 완료 후), **`onUpdated`** (반응형 데이터 변경으로 DOM 갱신 직후), **`onUnmounted`**
- `setup()` 단계에서 **동기적으로** 호출해야 함
- `onUpdated` 안에서 반응형 데이터를 바꾸면 반복될 수 있음 → 데이터 변화 대응은 `watch`

### Vue Style Guide

- 우선순위 **A 필수 / B 적극 권장 / C 권장 / D 주의 필요**
- A 규칙: **v-for에 key 작성**, **같은 요소에 v-if와 v-for 함께 쓰지 않기**

## 04 Single File Components

### SFC

- 컴포넌트의 템플릿·로직·스타일을 **하나의 `.vue` 파일**로 묶은 형식
- 블록: `<template>` (**하나만**), `<script setup>` (**하나만**, 일반 `<script>` 제외), `<style>` (**여러 개** 가능)
- 보통 template → script → style 순서 (순서 자체는 상관없음)
- `<script setup>`: 선언한 변수·함수가 템플릿에서 **자동으로 사용 가능** (return 불필요)
- `<style scoped>`: CSS가 **현재 컴포넌트에만** 적용
- SFC는 그대로 실행할 수 없고 컴파일·**빌드** 필요 → Vite

| 구분 | CDN 방식 | `<script setup>` |
|---|---|---|
| 함수 가져오기 | `const { createApp, ref } = Vue` | `import { ref } from 'vue'` |
| 템플릿에 넘기기 | `return { msg }` 필수 | 선언만 하면 자동 |
| 앱 생성·마운트 | 같은 파일에서 | `main.js` 담당 |

### 빌드 도구 · 패키지

- **Vite**: 빠른 개발 서버 + 빌드 도구 (번들러는 Rolldown 사용)
- **Build**: 소스 코드를 최적화·번들링해 배포 가능한 형식으로 변환
- **NPM**: Node.js 기본 패키지 관리자 / **Node.js**: V8 엔진 기반 Server-Side JS 실행 환경
- **Module**: 독립적인 코드 블록 (`*.js` 파일 하나) → 많아지면 의존성 문제
- **Bundler**: 여러 모듈을 하나(또는 여러 개)의 번들로 묶고 최적화 (의존성 관리, 코드 최적화, 리소스 관리). 작업 이름은 **Bundling**. import하지 않은 코드는 **트리 쉐이킹**으로 제거

```bash
$ npm create vue@latest   # 프로젝트 생성
$ cd vue-project
$ npm install             # package.json 있는 루트에서
$ npm run dev             # 개발 서버 (http://localhost:5173/)
$ npm run build           # 배포용 번들 → dist/
```

### 프로젝트 구조

| 위치 | 역할 |
|---|---|
| `public/` | import하지 않는 정적 파일 (favicon 등). 빌드 시 그대로 복사, **루트 절대 경로**(`/icon.png`)로 참조 |
| `src/assets/` | 컴포넌트에서 **import**해 쓰는 정적 자원. 빌드 시 최적화 + 파일명 해시 |
| `src/components/` | 재사용 컴포넌트 |
| `src/App.vue` | **Root 컴포넌트** |
| `src/main.js` | 앱 초기화, `createApp(App).mount('#app')` |
| `index.html` | **프로젝트 최상위**에 위치. `<script type="module" src="/src/main.js">`로 시작 (SPA인 이유) |
| `vite.config.js` | Vite 설정, `@` → `src` alias |
| `jsconfig.json` | 편집기가 `@/` alias를 이해하게 하는 설정 |

| 파일 | 역할 |
|---|---|
| `package.json` | 메타데이터 + 의존성 **버전 범위** (설계도) |
| `package-lock.json` | 실제 설치된 **정확한 버전** 기록 (상세 내역서) |
| `node_modules` | 실제 설치된 패키지 (자재 창고). Git에 올리지 않음, `npm install`로 재생성 |

### 컴포넌트 사용 3단계

1. 사전 준비 → 2. 컴포넌트 파일 생성 → 3. 컴포넌트 등록 (import)

```vue
<template>
  <MyComponent />
</template>
<script setup>
import MyComponent from '@/components/MyComponent.vue'   // @ = src/
</script>
```

## 05 Component State Flow

### Props (부모 → 자식)

- 부모가 자식에게 데이터를 전달하는 사용자 지정 특성
- **One-Way Data Flow**: 하향식 단방향 바인딩. 부모가 바뀌면 자식에게 반영, **반대는 불가**
- 자식에서 props는 **읽기 전용** (재할당하면 경고와 함께 무시)
- 단방향인 이유: 자식이 실수로 부모 상태를 바꿔 데이터 흐름을 이해하기 어렵게 만드는 것을 방지 (일관성·예측 가능성)

```vue
<!-- 부모 -->
<ParentChild my-msg="message" :dynamic-props="name" />

<!-- 자식 -->
<script setup>
const props = defineProps({ myMsg: String, dynamicProps: String })
console.log(props.myMsg)
</script>
```

- `defineProps()`: **컴파일러 매크로** (import 불필요)
- 선언 방식: ① 문자열 배열 `defineProps(['myMsg'])` ② 객체 `defineProps({ myMsg: String })` → **객체 방식 권장** (유효성 검사, 설명서 역할)
- **Name Casing**: 부모 템플릿에서 전달할 때 **kebab-case** (`my-msg`), 자식에서 선언할 때 **camelCase** (`myMsg`)
- **Static props** (`my-msg="message"`) vs **Dynamic props** (`:dynamic-props="name"`, v-bind로 부모 데이터와 연결)
- v-for와 함께: `<ParentItem v-for="item in items" :key="item.id" :my-prop="item" />`

### Emit (자식 → 부모)

- 자식이 이벤트를 발생시켜 부모에게 알리고 데이터를 전달
- 템플릿: `$emit(event, ...args)` → `<button @click="$emit('someEvent')">`
- 스크립트: `defineEmits()`가 **emit 함수를 반환**

```vue
<!-- 자식 -->
<script setup>
const emit = defineEmits(['someEvent', 'emitArgs'])
const buttonClick = function () { emit('someEvent') }
const emitArgs = function () { emit('emitArgs', 1, 2, 3) }
</script>

<!-- 부모 -->
<ParentChild @some-event="someCallback" @emit-args="getNumbers" />
```

- **Event Name Casing**: 선언·발신할 때 **camelCase** (`someEvent`), 부모가 수신할 때 **kebab-case** (`@some-event`)
- 손자 → 부모로 알리려면 중간 컴포넌트가 이벤트를 받아 다시 emit (릴레이)

::: key
Props는 부모가 보낸 **택배** (열어서 쓰기만), Emit은 자식이 거는 **전화** (바꿔 달라고 요청만, 실제로 바꾸는 건 부모)
:::

## 06 Vue Router

### Routing

- **SSR 라우팅**: 서버가 URL에 맞는 새 HTML을 보내 전체 페이지 다시 로드
- **CSR 라우팅**: 브라우저(클라이언트)에서 수행, 전체 페이지 다시 로드 없음
- SPA에 라우팅이 없으면: URL로 페이지 변화를 알 수 없음, 새로고침 시 처음 페이지로, 링크 공유는 첫 페이지만, **뒤로 가기 불가**

### Vue Router 기본

- **`RouterLink`**: 새로고침 없이 URL 변경. `<a>` 태그로 렌더링 → `<RouterLink to="/about">`
- **`RouterView`**: 현재 URL에 맞는 컴포넌트를 표시하는 자리
- `router/index.js`: 라우팅 설정 (`createRouter`, `createWebHistory`, `routes`의 `path`·`name`·`component`)
- `views/`: RouterView에 렌더링할 컴포넌트. 이름을 **View로 끝나게** 권장
- `main.js`: `app.use(router)`
- 활성 링크 클래스: `router-link-active` (현재 경로 포함), `router-link-exact-active` (정확히 일치)

### Named Routes · Dynamic Route Matching

```js
{ path: '/user/:id', name: 'user', component: UserView }   // 매개변수는 콜론(:)
```

```vue
<RouterLink :to="{ name: 'home' }">Home</RouterLink>
<RouterLink :to="{ name: 'user', params: { id: userId } }">User</RouterLink>
<h2>{{ $route.params.id }}번 User 페이지</h2>
```

- Named Routes: 하드 코딩 URL 대신 이름으로 연결 (`:to`에 **v-bind**) → 경로가 바뀌어도 수정 최소화, 오타 방지
- `params`의 key 이름 = `index.js`의 매개변수 이름
- 스크립트에서는 `const route = useRoute()` → `route.params.id`

### Nested Routes

```js
{
  path: '/user/:id',
  component: UserView,
  children: [
    { path: '', name: 'user', component: UserProfile },
    { path: 'profile', name: 'userProfile', component: UserProfile },
    { path: 'posts', name: 'userPosts', component: UserPosts },
  ],
}
```

- **`children`** 옵션(배열)으로 중첩 라우트 등록, 부모 컴포넌트(UserView) 안의 `<RouterView />`에 렌더링
- 자식 path는 **`/` 없이** 작성 → 부모 경로 뒤에 자동 연결
- 이름은 **하위 경로에만** 지정하는 것이 권장
- 컴포넌트 부모-자식 관계가 아니라 **URL의 중첩 관계**를 표현하는 관점

### Programmatic Navigation

| | 선언적 | 프로그래밍적 | history stack |
|---|---|---|---|
| 이동 | `<RouterLink :to="...">` | `router.push(...)` | 새 항목 **쌓음** → 뒤로 가기로 이전 URL |
| 교체 | `<RouterLink :to="..." replace>` | `router.replace(...)` | 현재 항목 **교체** → 이전 URL로 뒤로 가기 불가 |

### route vs router

| | `useRoute()` → route | `useRouter()` → router |
|---|---|---|
| 역할 | 현재 경로 정보 **읽기** (읽기 전용, 반응형) | 라우팅 **제어**, 페이지 이동 |
| 주로 | `route.params`, `route.query`, `route.name` | `router.push()`, `router.replace()`, 가드 등록 |

- 둘 다 `<script setup>` 최상단(또는 setup 함수)에서 호출

### Navigation Guard

| 종류 | 함수 | 작성 위치 | 특징 |
|---|---|---|---|
| 전역 (Globally) | `beforeEach` | `index.js` | 모든 이동 직전 |
| | `beforeResolve` | `index.js` | 모든 가드 통과 후 확정 직전 |
| | `afterEach` | `index.js` | 확정 직후, **취소·변경 불가** (로깅, title 변경) |
| 라우터 (Per-route) | `beforeEnter` | `index.js`의 각 route | **다른 URL에서 올 때만** 실행 (params·query만 바뀌면 실행 안 됨) |
| 컴포넌트 (In-component) | `onBeforeRouteLeave` | 컴포넌트 script | 현재 라우트를 **떠나기 전** |
| | `onBeforeRouteUpdate` | 컴포넌트 script | **같은 라우트 안에서** 업데이트되기 전 (`/user/1` → `/user/100`) |

```js
router.beforeEach((to, from) => {
  if (!isAuthenticated && to.name !== 'login') {
    return { name: 'login' }      // Route Location 반환 → redirect
  }
  // return false → 이동 취소 / return 없음 → to로 그대로 이동
})
```

- 콜백 인자: `to` (이동할 route), `from` (현재 route)
- 실행 순서: `onBeforeRouteLeave` → `beforeEach` → `beforeEnter` → `beforeResolve` → `afterEach` → 화면 갱신
- 같은 라우트에서 params만 바뀌면 컴포넌트가 **재사용**되어 setup이 다시 실행되지 않음
  - `ref(route.params.id)`는 처음 값만 복사 → `onBeforeRouteUpdate`로 직접 갱신
  - 템플릿의 `{{ route.params.id }}`, `computed(() => route.params.id)`는 자동 갱신

<!-- [07~10 숨김] 시작 — 다시 보이게 하려면 이 줄과 아래 "[07~10 숨김] 끝" 줄을 지우세요

## 07 State Management

::: note 공지 범위 밖
공지된 시험 범위는 01~06입니다. 07~10은 함께 복습할 수 있도록 담았으며, 각 교재의 '참고' 챕터는 01~06과 같은 기준으로 뺐습니다.
:::

### 상태 관리가 필요한 순간

- 컴포넌트는 각자 반응형 상태(`ref`)를 관리하지만, 계층이 깊어지면 props·emit 전달이 복잡해짐
  1. **여러 뷰가 동일한 상태에 종속**되는 경우 → 깊은 계층까지 props를 계속 넘겨야 함 (prop drilling)
  2. **서로 다른 뷰가 동일한 상태를 변경**해야 하는 경우 → emit 체인이 길어짐
- 해결: 공유 상태를 꺼내 **전역 저장소(store)** 에서 관리 → 계층과 관계없이 어떤 컴포넌트든 직접 접근
- Vue 공식 상태 관리 라이브러리 = **Pinia**

### Pinia 구성 요소

| Pinia | Composition API | 역할 |
|---|---|---|
| **store** | `defineStore()` | 공통 데이터를 관리하는 중앙 저장소 |
| **state** | `ref()` | 반응형 상태 |
| **getters** | `computed()` | state에서 파생된 계산 값 |
| **actions** | `function` | state 변경, 비동기·API 호출 가능 |

```js
// stores/counter.js
export const useCounterStore = defineStore('counter', () => {   // 첫 인자 = store 고유 ID
  const count = ref(0)                                         // state
  const doubleCount = computed(() => count.value * 2)          // getters
  const increment = function () { count.value++ }              // actions
  return { count, doubleCount, increment }                     // 반환한 것만 사용 가능
})
```

- 변수 이름은 **`use…Store`** 패턴, **반드시 return** 해야 컴포넌트에서 사용 가능 (반환하지 않은 ref는 state가 아님)
- 컴포넌트에서: `const store = useCounterStore()` → `store.count`, `store.doubleCount`, `store.increment()` (`.value` 없음)
- 같은 store 인스턴스를 공유하므로 한 곳에서 바꾸면 모든 컴포넌트가 갱신됨

### storeToRefs

- store를 그냥 구조분해하면 **값만 복사되어 반응형이 끊김**
- state·getters는 `storeToRefs(store)`로 꺼내기, actions(함수)는 그냥 구조분해해도 됨
- `storeToRefs`로 꺼낸 값은 ref → 스크립트에서 `.value` 필요

### Local Storage · persist

- **Local Storage**: 브라우저에 key-value로 저장, **새로고침·브라우저 재실행에도 유지**, 쿠키와 달리 서버로 전송되지 않음
- 같은 사이트의 JS는 누구나 읽을 수 있음 → 민감 정보 저장 금지
- **pinia-plugin-persistedstate**: state를 Local Storage에 자동 저장·복원하는 Pinia **plugin**

```js
// main.js
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia)

// stores/todo.js — defineStore의 3번째 인자
export const useTodoStore = defineStore('todo', () => { ... }, { persist: true })
```

- Local Storage의 key는 **store ID**(`todo`), value는 state를 JSON 문자열로 저장한 것

### Todo 실습 포인트

- 수정·삭제 2가지 방식: **In-place** (`findIndex` + `splice`) vs **전체 배열 재생성** (`filter`, `map`으로 새 배열 재할당)
- 완료 개수처럼 state에서 계산되는 값은 **getters(computed)**로 작성

## 08 Vue with DRF 01 (CORS · 게시글 CR)

### Vue ↔ DRF 데이터 흐름

1. 컴포넌트가 `onMounted`에서 store의 action(`getArticles`) 호출
2. action이 **axios**로 DRF API에 요청
3. DRF가 처리 후 **JSON**으로 응답 (`Response(serializer.data)`)
4. action이 응답을 **Pinia state**에 저장 → 컴포넌트가 렌더링

```js
// stores/articles.js
const getArticles = function () {
  axios({ method: 'get', url: `${API_URL}/api/v1/articles/` })
    .then(res => { articles.value = res.data })
    .catch(err => console.log(err))
}
```

### SOP · CORS

- **Origin(출처)** = **프로토콜 + 호스트 + 포트** 조합. 하나라도 다르면 다른 출처 (`localhost:5173` ≠ `127.0.0.1:8000`)
- **SOP (Same-Origin Policy, 동일 출처 정책)**: 다른 출처에서 받은 응답을 스크립트가 읽지 못하게 막는 **브라우저** 보안 정책
- **CORS (Cross-Origin Resource Sharing)**: 서버가 응답 헤더(`Access-Control-Allow-Origin`)로 허용한 출처에 한해 SOP 제한을 완화
- CORS 에러가 나도 **요청은 서버에 도착**하고 응답도 옴 → 브라우저가 응답 읽기를 막는 것
- 해결은 **서버(Django) 쪽**에서 허용 출처를 등록

```python
# settings.py  (django-cors-headers)
INSTALLED_APPS = [..., 'corsheaders', ...]
MIDDLEWARE = ['corsheaders.middleware.CorsMiddleware', 'django.middleware.common.CommonMiddleware', ...]
CORS_ALLOWED_ORIGINS = ['http://127.0.0.1:5173', 'http://localhost:5173']
```

- `CorsMiddleware`는 `CommonMiddleware`보다 **위**에 둠

### 게시글 조회 · 작성

- 상세 조회: 라우트 `/articles/:id` → `useRoute().params.id`로 id를 얻어 `GET /api/v1/articles/<id>/`
- 응답 전에는 데이터가 없으므로 `ref(null)` + `v-if`로 렌더링
- 작성: `v-model`로 입력 바인딩 → `@submit.prevent`로 `axios({ method: 'post', url, data: { title, content } })` → 성공하면 `router.push({ name: 'ArticleView' })`
- 실패 이유는 `err.response.data`로 확인
- **Preflight**: JSON 본문을 보내는 POST처럼 단순 요청이 아니면 브라우저가 먼저 `OPTIONS` 요청으로 허용 여부를 확인

## 09 Vue with DRF 02 (Auth with DRF)

### 인증 vs 권한

| 구분 | 인증 (Authentication) | 권한 (Permission) |
|---|---|---|
| 질문 | **누구인가?** | **해도 되는가?** |
| 실패 응답 | **401 Unauthorized** (자격 증명 없음·무효) | **403 Forbidden** (누구인지는 알지만 권한 없음) |

- 인증은 view 함수 시작 시 **가장 먼저 실행**되며, 자격 증명을 **식별만** 함 (허용/거부는 권한이 결정)
- Token 인증에서 헤더 없이 보호된 view에 요청하면 **401**, 일반 사용자 토큰으로 `IsAdminUser` view에 요청하면 **403**

### Token 인증 설정

```python
# settings.py
INSTALLED_APPS = [..., 'rest_framework.authtoken', 'dj_rest_auth', ...]
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': ['rest_framework.authentication.TokenAuthentication'],
}
```

- 인증 정책: 전역 `DEFAULT_AUTHENTICATION_CLASSES` 또는 view별 `@authentication_classes([...])`
- Session 인증은 쿠키 + CSRF 토큰 필요, **Token 인증**은 헤더에 직접 담아 출처가 다른 Vue ↔ Django에 적합
- 토큰은 `authtoken_token` 테이블에 저장, 기본 Token은 **만료 없음** (로그아웃하면 삭제)

### dj-rest-auth

- 회원가입·로그인·로그아웃 등 인증 기능을 **API 엔드포인트**로 제공 (`django.contrib.auth` 위에서 확장)
- `path('accounts/', include('dj_rest_auth.urls'))`, 회원가입은 `dj-rest-auth[with-social]` 설치 후 `path('accounts/signup/', include('dj_rest_auth.registration.urls'))` + `SITE_ID = 1`
- 로그인 성공 응답: `{"key": "토큰값"}`

### 토큰 보내기 형식

```text
Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b
```

- 헤더 이름 **`Authorization`**, 값은 **`Token` + 공백 + 키** (공백 없으면 익명 요청으로 처리)

### 권한 정책

| 클래스 | 허용 대상 |
|---|---|
| **IsAuthenticated** | 인증된 사용자만 |
| **IsAdminUser** | `is_staff=True`인 관리자만 |
| **IsAuthenticatedOrReadOnly** | 비인증은 읽기(GET·HEAD·OPTIONS)만, 인증은 모두 |
| **AllowAny** | 모두 (기본값) |

```python
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def article_list(request):
    ...
    serializer.save(user=request.user)   # 작성자를 현재 로그인한 사용자로 저장
```

- 권한 정책: 전역 `DEFAULT_PERMISSION_CLASSES` 또는 view별 `@permission_classes([...])`
- 작성자 필드는 serializer의 `read_only_fields = ('user',)`로 유효성 검사에서 제외

## 10 Vue with DRF 03 (Auth with Vue · Custom User)

### Vue 인증 흐름

1. 회원가입: SignUpView → `accountStore.signUp(payload)` → `POST /accounts/signup/` (`username`, `password1`, `password2`)
2. 로그인: LogInView → `accountStore.logIn(payload)` → `POST /accounts/login/` → 응답의 `res.data.key`를 `token`에 저장 후 `router.push`
3. 인증이 필요한 요청마다 헤더에 토큰 포함

```js
// stores/accounts.js
const token = ref(null)
const isLogin = computed(() => token.value ? true : false)   // 토큰 유무로 로그인 상태 계산
...
}, { persist: true })   // 새로고침해도 토큰 유지 (Local Storage)

// 요청 시
axios({
  method: 'get',
  url: `${API_URL}/api/v1/articles/`,
  headers: { Authorization: `Token ${accountStore.token}` }
})
```

- store 안에서도 `useRouter()` 사용 가능 (Pinia store도 앱 안에서 만들어짐)
- 토큰이 필요한지는 **Django view의 권한 설정**이 결정 (상세 조회는 권한 설정이 없어 토큰 불필요)
- `isLogin`은 토큰이 **있는지만** 확인 → 서버에서 무효가 된 토큰이어도 true, 요청은 401

### 내비게이션 가드로 접근 제어

```js
// router/index.js
router.beforeEach((to) => {
  const accountStore = useAccountStore()
  if (to.name === 'ArticleView' && !accountStore.isLogin) {
    window.alert('로그인이 필요합니다.')
    return { name: 'LogInView' }
  }
  if ((to.name === 'SignUpView' || to.name === 'LogInView') && accountStore.isLogin) {
    window.alert('이미 로그인 되어 있습니다.')
    return { name: 'ArticleView' }
  }
})
```

- 가드는 조건에 적은 페이지만 검사 → 로그인이 필요한 페이지가 늘면 조건에 추가

### User Customize (회원가입에 age 추가)

1. **모델**: `User(AbstractUser)`에 `age = models.PositiveIntegerField(null=True, blank=True)` → `makemigrations`, `migrate`
2. **Vue**: SignUpView에 `<input type="number" v-model.number="age">`, payload와 axios `data`에 `age` 추가
3. 이대로면 age는 **저장되지 않음**: 기본 `RegisterSerializer`는 `username`, `email`, `password1`, `password2`만 알고 모르는 필드는 버림
4. **CustomRegisterSerializer**: `RegisterSerializer`를 상속해 `age` 필드 추가 + `save()` 오버라이드
5. **settings.py**: `REST_AUTH`에 등록

```python
# accounts/serializers.py
class CustomRegisterSerializer(RegisterSerializer):
    age = serializers.IntegerField(min_value=0)   # 음수는 400으로 거절

    def save(self, request):
        user = super().save(request)               # 기본 정보 저장
        user.age = self.validated_data.get('age')  # 추가 필드 저장
        user.save()
        return user

# my_api/settings.py
REST_AUTH = {
    'REGISTER_SERIALIZER': 'accounts.serializers.CustomRegisterSerializer',
}
```

[07~10 숨김] 끝 -->

## 헷갈리는 차이점 한눈에

| 비교 | 앞의 것 | 뒤의 것 |
|---|---|---|
| SSR vs CSR | 서버가 완성된 HTML 생성 | 브라우저가 JS로 화면 생성 |
| MPA vs SPA | 페이지마다 새 HTML (새로고침) | 한 HTML에서 일부만 교체 |
| `{{ }}` vs `v-html` | 텍스트로 출력 | HTML로 해석해 출력 |
| `v-bind` vs `v-on` | 속성 바인딩, 약어 `:` | 이벤트 수신, 약어 `@` |
| `.stop` vs `.prevent` | 이벤트 전파(버블링) 차단 | 브라우저 기본 동작 취소 |
| `:value` + `@input` vs `v-model` | 한글 한 글자마다 반응 | 축약형, IME는 조합 완료 후 갱신 |
| computed vs method | 의존 데이터 바뀔 때만 계산, **캐시**, 괄호 없이 | 호출(렌더링)마다 실행, 인자 가능, 괄호 |
| computed vs watch | 계산된 **값을 반환** (필터링 목록, 길이) | 변화에 반응해 **동작 수행** (API 요청, 저장, 로그) |
| v-if vs v-show | DOM 제거·생성, 초기 비용 ↓ 토글 비용 ↑, 조건이 잘 안 바뀔 때 | `display: none`, 항상 렌더링, 초기 비용 ↑ 토글 비용 ↓, 자주 토글할 때 |
| key: id vs index | 고유 식별 → 상태 유지 | 자리 번호 → 삭제·추가 시 상태가 엉뚱한 항목에 붙음 |
| `public/` vs `src/assets/` | 그대로 복사, 절대 경로 | import, 최적화 + 해시 |
| `package.json` vs `package-lock.json` | 버전 **범위** | 설치된 **정확한 버전** |
| props vs emit | 부모 → 자식 데이터 (읽기 전용) | 자식 → 부모 이벤트 알림 |
| props/emit 이름 | 부모 템플릿: kebab-case | 자식 script: camelCase |
| `router.push` vs `router.replace` | history에 쌓음, 뒤로 가기 가능 | 현재 기록 교체, 뒤로 가기 불가 |
| `useRoute` vs `useRouter` | 현재 경로 정보 읽기 | 이동·제어 |
| `beforeEnter` vs `onBeforeRouteUpdate` | 다른 URL에서 진입할 때 | 같은 라우트 안에서 params가 바뀔 때 |
| `beforeEach` vs `afterEach` | 이동 직전, 취소·redirect 가능 | 확정 후, 취소 불가 |

<!-- [07~10 숨김] 시작 — 다시 보이게 하려면 이 줄과 아래 "[07~10 숨김] 끝" 줄을 지우세요
| 비교 | 앞의 것 | 뒤의 것 |
|---|---|---|
| props·emit vs Pinia (07) | 부모·자식 사이로 한 단계씩 전달 | 중앙 저장소에 어떤 컴포넌트든 직접 접근 |
| getters vs actions (07) | state에서 계산된 값 (computed) | state 변경·비동기·API 호출 (function) |
| `store.count` vs `storeToRefs` (07) | 그대로 접근, `.value` 없음 | 구조분해해도 반응형 유지, 스크립트에서 `.value` |
| SOP vs CORS (08) | 다른 출처 응답 읽기를 **막는** 브라우저 정책 | 서버가 허용한 출처에 한해 **풀어 주는** 정책 |
| 401 vs 403 (09) | 인증 실패: 누구인지 모름 | 권한 없음: 누구인지는 앎 |
| 인증 vs 권한 (09) | 누구인가? (식별만) | 해도 되는가? (허용·거부 결정) |
| Session vs Token 인증 (09) | 쿠키(sessionid) + CSRF 필요 | 헤더에 직접, 다른 출처 프로젝트에 적합 |
| IsAuthenticated vs IsAuthenticatedOrReadOnly (09) | 비인증은 모든 요청 거부 | 비인증도 읽기(GET 등)는 허용 |
[07~10 숨김] 끝 -->

## 단답형 철자·기호 체크

| 무엇 | 정확한 표기 |
|---|---|
| 앱 생성 / 연결 | `createApp()` / `mount('#app')` |
| 반응형 상태 / 값 접근 | `ref()` / `.value` |
| 템플릿 보간 | `{{ }}` |
| v-bind 약어 / v-on 약어 | `:` / `@` |
| 이벤트 객체 전달 | `$event` |
| 기본 동작 취소 / 전파 차단 | `.prevent` / `.stop` |
| v-model 수식어 | `.lazy` / `.number` / `.trim` |
| 계산된 속성 / 감시자 | `computed()` / `watch()` |
| v-for 구문 / key | `item in items` / `:key` |
| 생명주기 | `onMounted` / `onUpdated` / `onUnmounted` |
| SFC 스크립트 / 스타일 | `<script setup>` / `<style scoped>` |
| 프로젝트 생성 / 설치 / 실행 | `npm create vue@latest` / `npm install` / `npm run dev` |
| src 경로 별칭 | `@` (`@/components/...`) |
| props / emit 선언 | `defineProps()` / `defineEmits()` |
| 템플릿에서 이벤트 발신 | `$emit('someEvent')` |
| 라우터 컴포넌트 | `RouterLink` / `RouterView` |
| 이름으로 링크 | `:to="{ name: 'home' }"` |
| 동적 경로 / 템플릿에서 매개변수 | `/user/:id` / `$route.params.id` |
| 중첩 라우트 옵션 | `children` |
| 경로 정보 / 라우터 인스턴스 | `useRoute()` / `useRouter()` |
| 이동 / 교체 | `router.push()` / `router.replace()` |
| 전역 가드 | `beforeEach` / `beforeResolve` / `afterEach` |
| 라우터 가드 | `beforeEnter` |
| 컴포넌트 가드 | `onBeforeRouteLeave` / `onBeforeRouteUpdate` |

<!-- [07~10 숨김] 시작 — 다시 보이게 하려면 이 줄과 아래 "[07~10 숨김] 끝" 줄을 지우세요
| 무엇 | 정확한 표기 |
|---|---|
| store 정의 / 이름 패턴 (07) | `defineStore('id', () => {...})` / `use…Store` |
| 반응형 구조분해 (07) | `storeToRefs(store)` |
| persist 설정 (07) | `pinia.use(piniaPluginPersistedstate)` / `{ persist: true }` |
| CORS 허용 출처 (08) | `CORS_ALLOWED_ORIGINS` |
| 토큰 인증 앱 / 클래스 (09) | `rest_framework.authtoken` / `TokenAuthentication` |
| 인증·권한 전역 설정 (09) | `DEFAULT_AUTHENTICATION_CLASSES` / `DEFAULT_PERMISSION_CLASSES` |
| view별 권한 (09) | `@permission_classes([IsAuthenticated])` |
| 토큰 헤더 (09·10) | `Authorization: Token <key>` |
| 작성자 저장 (09) | `serializer.save(user=request.user)` |
| 로그인 응답 토큰 (10) | `res.data.key` |
| 회원가입 Serializer 등록 (10) | `REST_AUTH = { 'REGISTER_SERIALIZER': ... }` |
[07~10 숨김] 끝 -->

## 서술형 한 문장 정리

::: note
노트 내용을 30자 이상 한 문장으로 줄인 예시입니다. 그대로 외우기보다 **핵심 단어**(굵은 글씨)가 빠지지 않게 쓰는 연습용으로 보세요.
:::

- **CSR 단점**: JS가 다운로드·실행될 때까지 화면이 완성되지 않아 **초기 로딩이 느리고**, 콘텐츠가 나중에 생겨 **SEO에 불리**하다.
- **computed vs method**: computed는 의존하는 반응형 데이터가 바뀔 때만 다시 계산하고 결과를 **캐시**하지만, method는 **렌더링(호출)될 때마다 항상 실행**된다.
- **v-if vs v-show**: v-if는 조건에 따라 요소를 **DOM에서 제거·생성**해 토글 비용이 크고, v-show는 항상 렌더링한 뒤 **CSS display 속성**만 바꿔 자주 토글할 때 유리하다.
- **v-for key**: key는 Vue가 각 항목을 **고유하게 식별**해 변경 시 올바른 요소만 효율적으로 업데이트하고 **상태를 일관되게 유지**하기 위해 필요하며, index 대신 고유 id를 쓴다.
- **v-for와 v-if**: 같은 요소에서는 **v-if의 우선순위가 더 높아** v-for의 변수에 접근할 수 없으므로, **computed로 필터링**한 목록을 반복하거나 **template 요소로 v-if 위치를 옮긴다**.
- **computed vs watch**: computed는 의존 데이터로 **계산된 값을 반환**하는 데 쓰고, watch는 데이터 변화를 감시하다가 API 요청·저장 같은 **특정 동작(side effect)을 수행**할 때 쓴다.
- **One-Way Data Flow**: props는 부모에서 자식으로만 흐르는 **하향식 단방향 바인딩**이며, 자식이 실수로 부모 상태를 바꿔 데이터 흐름을 **예측하기 어렵게 만드는 것을 막기** 위함이다.
- **props 수정**: 자식은 props를 직접 수정할 수 없으므로(읽기 전용) **emit으로 부모에게 이벤트를 알리고**, 실제 데이터 변경은 **부모 컴포넌트**가 한다.
- **package-lock.json**: 실제 설치된 패키지의 **정확한 버전**을 기록해 협업·배포 환경에서도 **동일한 패키지 구성을 재현**할 수 있게 한다.
- **SPA 라우팅이 필요한 이유**: 라우팅이 없으면 URL로 페이지 변화를 알 수 없어 **새로고침 시 첫 페이지로 돌아가고**, 링크 공유와 **브라우저 뒤로 가기**를 쓸 수 없다.
- **push vs replace**: router.push는 history stack에 **새 기록을 쌓아** 뒤로 가기가 가능하고, router.replace는 **현재 기록을 교체**해 이전 URL로 돌아갈 수 없다.
- **onBeforeRouteUpdate가 필요한 이유**: 같은 라우트에서 params만 바뀌면 **컴포넌트가 재사용되어 setup이 다시 실행되지 않으므로**, 처음 복사해 둔 값을 이 가드에서 **직접 갱신**해야 한다.

<!-- [07~10 숨김] 시작 — 다시 보이게 하려면 이 줄과 아래 "[07~10 숨김] 끝" 줄을 지우세요
- **Pinia가 필요한 이유 (07)**: 여러 컴포넌트가 같은 상태를 쓰거나 바꿔야 할 때 props·emit 전달이 깊어지므로, 공유 상태를 **중앙 저장소(store)** 에 두고 어떤 컴포넌트든 **직접 접근**하게 한다.
- **storeToRefs (07)**: store를 그냥 구조분해하면 **값만 복사되어 반응형이 끊기므로**, state와 getters는 **storeToRefs로 꺼내** 반응형을 유지한다.
- **CORS (08)**: 브라우저는 SOP로 **다른 출처의 응답을 읽지 못하게** 막으므로, 서버가 응답 헤더로 **허용할 출처를 알려 주어야** 다른 출처의 Vue가 데이터를 받을 수 있다.
- **401 vs 403 (09)**: 401은 유효한 자격 증명이 없어 **사용자를 식별하지 못한** 경우이고, 403은 사용자가 누구인지는 알지만 **해당 요청에 대한 권한이 없는** 경우이다.
- **Vue의 토큰 활용 (10)**: 로그인 응답으로 받은 토큰을 **Pinia store에 저장**하고, 인증이 필요한 요청마다 **Authorization 헤더에 Token 형식으로 담아** 보낸다.
[07~10 숨김] 끝 -->
