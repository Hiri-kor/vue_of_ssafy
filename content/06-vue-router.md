## 학습 시작 & 학습 목표

> **웹사이트에 Home과 About 페이지를 만들려고 합니다.
> SPA(Single Page Application)에서는 어떻게 페이지를 나눌 수 있을까요?**

- ➤ Vue Router는 이 문제를 해결하는 공식 도구입니다.

1. 우리는 페이지 이동 링크인 `<RouterLink>`
2. 현재 주소에 맞는 컴포넌트가 그려질 위치인 `<RouterView>`

- SPA에서 페이지를 바꾸지 않고 링크를 설정하는 방법을 배워봅시다.

### 학습 목표

- `RouterLink`와 `RouterView`를 사용해 기본 라우팅을 구현한다.
- 경로 대신 이름을 사용한 Named Routes로 페이지를 이동한다.
- 동적 라우팅을 설정하고 `useRoute`로 파라미터 값을 얻는다.
- `useRouter`의 push 메서드를 사용해 프로그래밍 방식으로 이동한다.
- `children` 속성을 사용하여 중첩된 라우트를 구성할 수 있다.
- 전역 가드 `beforeEach`를 사용해 라우팅을 제어할 수 있다.
- 컴포넌트 가드로 페이지를 떠나거나 업데이트될 때를 제어한다.

### 목차

| Routing | Vue Router | route와 router | Navigation Guard | 참고 |
|---|---|---|---|---|
| | Basic Routing<br>Named Routes<br>Dynamic Route Matching<br>Nested Routes<br>Programmatic Navigation | route<br>router | Globally Guard<br>Per-route Guard<br>In-component Guard | Lazy Loading Routes |

## Routing

**Routing** — 네트워크에서 경로를 선택하는 프로세스

::: key
라우팅은 사용자가 접속한 URL 주소에 따라 적절한 페이지(컴포넌트)를 보여주는 기능입니다.
`/home` 주소는 Home 컴포넌트로, `/about` 주소는 About 컴포넌트로 연결하는 등 미리 정의된 경로에 따라 어떤 내용을 보여줄지 결정합니다.
:::

### SSR에서의 Routing

- SSR에서 routing은 **서버** 측에서 수행
- 서버가 사용자가 방문한 URL 경로를 기반으로 응답을 전송
- 링크를 클릭하면 브라우저는 서버로부터 HTML 응답을 수신하고 새 HTML로 전체 페이지를 다시 로드

```
Client ── 요청 ──▶ Server
Client ◀── HTML ── Server   (매 요청마다 새 HTML)
```

::: note SSR
서버에서 완성된 HTML 페이지를 만들어, 브라우저에 보내는 방식
:::

### CSR에서의 Routing

- CSR에서 routing은 **클라이언트** 측(브라우저)에서 수행
- 클라이언트 측 JavaScript가 새 데이터를 동적으로 가져와 전체 페이지를 다시 로드 하지 않음

```
Client ── 최초 요청 ──▶ Server
Client ◀── HTML ─────── Server
Client ── Ajax ───────▶ Server
Client ◀── JSON ─────── Server
```

::: note CSR
서버는 뼈대만 주고, 브라우저가 직접 페이지를 그리는 방식
:::

### SPA에서 Routing이 없다면

- 유저가 URL을 통한 페이지의 변화를 감지할 수 없음
- 페이지가 무엇을 렌더링 중인지에 대한 상태를 알 수 없음
  - URL이 1개이기 때문에 새로 고침 시 처음 페이지로 되돌아감
  - 링크를 공유할 시 첫 페이지만 공유 가능
- 브라우저의 뒤로 가기 기능을 사용할 수 없음
- ➤ 페이지는 1개이지만, **주소에 따라 여러 컴포넌트를 새로 렌더링**하여 마치 **여러 페이지를 사용하는 것처럼** 보이도록 해야 함

::: note SPA
하나의 페이지 안에서, 내용만 바꿔가며 보여주는 웹 앱
:::

## Vue Router

**Vue Router** — Vue 공식 라우터

::: key
Vue.js의 공식 라우팅 라이브러리로, Vue로 만든 SPA에서 페이지 이동 기능을 구현할 때 사용됩니다.
페이지를 새로고침 하지 않는 링크를 만드는 `<RouterLink>`와, 현재 URL에 맞는 컴포넌트를 보여주는 `<RouterView>`라는 핵심 컴포넌트를 제공합니다.
어떤 URL 경로에 어떤 컴포넌트를 보여줄지 정의하기만 하면, Vue Router가 연결해줍니다.
:::

### 사전 준비 (1/2)

- create-vue로 프로젝트 생성 (`$ npm create vue@latest`) 시 **Router 추가**

```
◆ Select features to include in your project:
│ ◼ Router (SPA development)
│ ◻ Pinia (state management)
│ ...
◆ Skip all example code and start with a blank Vue project?
│ ○ Yes / ● No
```

::: note
- 기능 선택(Select features)에서 Router는 **space로 체크**해야 선택됨 (enter만 누르면 Router 없이 생성)
- 마지막 질문(Skip all example code ...?)은 **No** (이번에는 생성된 라우터 예시 코드를 분석하기 때문)
- 그 외 질문은 Single File Components 교재 "프로젝트 생성 시 선택 가이드"와 동일
:::

### 사전 준비 (2/2)

- 서버 실행 후 Router로 인한 프로젝트 변화 확인
- ➤ Home, About 링크에 따라 변경되는 URL과 새로 렌더링 되는 화면 확인 ("You did it!" 화면 / "This is an about page")

### Vue 프로젝트 구조 변화

1. `App.vue` 코드 변화
2. `router` 폴더 신규 생성
3. `views` 폴더 신규 생성
4. `main.js` 변화

```js
// main.js

import router from './router'
...
app.use(router)  // 앱에 라우터 플러그인 등록
```

```
src
├── assets/
├── components/
├── router/          ← 신규
│   └── index.js
├── views/           ← 신규
│   ├── AboutView.vue
│   └── HomeView.vue
├── App.vue
└── main.js
```

### 1. App.vue 코드 변화: RouterLink

- 페이지를 다시 로드 하지 않고 URL을 변경하여 URL 생성 및 관련 로직을 처리
- HTML의 `<a>` 태그를 렌더링

```vue
<!-- App.vue -->

<template>
  <header>
    <div class="wrapper">
      <HelloWorld msg="You did it!" />

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>
```

### 1. App.vue 코드 변화: RouterView

- RouterLink URL에 해당하는 컴포넌트를 표시
- 원하는 곳에 배치하여 컴포넌트를 레이아웃에 표시 할 수 있음

### RouterLink와 RouterView

- 왼쪽 Home | About 링크 영역 = **RouterLink**, 오른쪽 내용 영역 = **RouterView**

::: note 비유
RouterView는 **TV 화면**, RouterLink는 **리모컨 채널 버튼** ➔ 새로고침 없이 화면 속 프로그램(컴포넌트)만 바뀜
:::

### 2. router/index.js

- 라우팅에 관련된 정보 및 설정이 작성 되는 곳
- 웹 사이트 여러 페이지들의 주소 목록을 작성(`'/'`, `'home'`, …)
- 각 주소로 접속했을 때, 어떤 Vue 컴포넌트(페이지 화면)를 보여줄 지 연결

::: note
`router/index.js`는 **TV 채널 편성표** — 어떤 채널(주소)에 어떤 프로그램(컴포넌트)을 띄울지 정해 둔 목록
:::

::: tip
- 프로젝트 규모가 작을 때는 `index.js` 하나로 관리해도 충분합니다.
- 프로젝트 규모가 커질 때는 기능별로 경로를 분리해 관리하고, `index.js`에서 합치는 방식으로 운영합니다.
:::

### 3. views

- RouterView 위치에 렌더링 할 컴포넌트를 배치
- 기존 components 폴더와 기능적으로 다른 것은 없으며 **단순 분류의 의미**로 구성됨

::: note
일반 컴포넌트와 구분하기 위해 컴포넌트 이름을 **View로 끝나도록** 작성하는 것을 권장
:::

## Basic Routing

### 라우팅 기본 동작 순서

1. `index.js`에 라우터 관련 설정 작성
2. `RouterLink`에 index에 정의한 주소 값 작성
3. `RouterLink` 클릭 시 경로와 일치하는 컴포넌트가 `RouterView`에서 렌더링

### 라우팅 기본 동작 살펴보기 (1/3)

1. `index.js`에 라우터 관련 설정 작성 (주소, 이름, 컴포넌트)

```js
// index.js
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    }, ...
  ]
})
```

::: tip createWebHistory
- 주소를 `/about`처럼 `#` 없이 깔끔하게 사용 (HTML5 History API)
- 개발 서버(Vite)는 알아서 처리하지만, 실제 배포 서버에서는 `/about`에서 새로고침하면 404가 날 수 있음
- ➤ 서버에서 모든 경로를 `index.html`로 보내는 설정 필요
:::

### 라우팅 기본 동작 살펴보기 (2/3)

2. RouterLink의 `'to'` 속성으로 `index.js`에서 정의한 주소 값(path)을 사용

```vue
<!-- App.vue -->
<template>
  <header>
    <div class="wrapper">
      <HelloWorld msg="You did it!" />
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>
  <RouterView />
</template>
```

::: tip 활성 링크 클래스
- RouterLink는 현재 주소와 맞으면 클래스를 자동으로 붙임
- `router-link-active`: 현재 경로를 포함할 때
- `router-link-exact-active`: 정확히 일치할 때
- ➤ App.vue `<style>`의 `nav a.router-link-exact-active`가 현재 메뉴를 강조하는 원리
:::

### 라우팅 기본 동작 살펴보기 (3/3)

3. RouterLink 클릭 시 경로와 일치하는 컴포넌트가 `<RouterView />`에서 렌더링 됨

## Named Routes

### path 경로를 그대로 사용하기

- 현재는 `index.js`에서 입력한 path 경로를 그대로 RouterLink에 사용하고 있음
- 이 방식은 URL 경로를 변경할 때, 해당 경로를 사용한 모든 파일을 일일이 찾아다니며 사용해야 하는 단점이 있음 (유지보수 난이도 증가)

```js
// index.js
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [ {
    path: '/',
    name: 'home',
    component: HomeView,
  }, {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
  }]})
```

```vue
<!-- App.vue -->
<RouterLink to="/">Home</RouterLink>
<RouterLink to="/about">About</RouterLink>
```

### Named Routes

- `name` 속성 값에 경로에 대한 이름을 지정
- 경로에 연결하려면 RouterLink에 **v-bind**를 사용해 'to' **props 객체**로 전달 가능
- 하드 코딩된 URL을 사용하지 않아도 되며, 오타를 방지할 수 있음

```vue
<!-- App.vue -->
<RouterLink :to="{ name: 'home' }">Home</RouterLink>
<RouterLink :to="{ name: 'about' }">About</RouterLink>
```

::: note 용어
- **v-bind** : 콜론(:)을 사용해, HTML 속성을 데이터와 실시간으로 연동
- **props 객체** : 부모 컴포넌트가 자식 컴포넌트에게 데이터를 전달하는 통로
:::

공식 문서: <https://router.vuejs.org/guide/essentials/named-routes.html>

::: code src/router/index.js

## Dynamic Route Matching

### 일정한 패턴의 URL 작성을 반복해야 하는 경우

- 주어진 패턴의 여러 경로를 하나의 컴포넌트에 매핑해야 하는 경우는 어떻게 할까요?
- 예) 모든 사용자의 ID를 활용하여 프로필 페이지 URL을 설계
  - `user/1`
  - `user/2`
  - `user/3`
  - ➤ 일정한 패턴의 URL 작성을 반복해야 함
- ➤ 이럴 때 사용하는 것이 바로 **Dynamic Route Matching**

### Dynamic Route Matching

**Dynamic Route Matching** — URL의 일부를 변수로 사용하여 경로를 동적으로 매칭

::: key
동적 라우트 매칭은 `/user/1`, `/user/2` 처럼 패턴은 같지만 ID 값만 다른 여러 URL을 하나의 라우트 설정으로 처리하는 기능입니다.
이를 통해 수백 개의 상품 상세 페이지나 사용자 프로필 페이지를 각각 만들 필요 없이, 하나의 컴포넌트를 재사용하여 효율적으로 개발할 수 있습니다.
:::

공식 문서: <https://router.vuejs.org/guide/essentials/dynamic-matching.html>

### 매개변수를 사용한 동적 경로 매칭 활용 (1/5)

- 프로필 페이지로 활용하기 위한 컴포넌트 작성하기
- views 폴더 내 UserView 컴포넌트 작성

```vue
<!-- UserView.vue -->

<template>
  <div>
    <h1>UserView</h1>
  </div>
</template>
```

### 매개변수를 사용한 동적 경로 매칭 활용 (2/5)

- 라우터 관련 설정을 하는 `router/index.js` 파일에 코드 작성
- 매개변수는 콜론(`":"`)으로 표기하고, UserView 컴포넌트 라우터를 등록

```js
// index.js

import UserView from '../views/UserView.vue'

const router = createRouter({
  routes: [
    {
      path: '/user/:id',
      name: 'user',
      component: UserView
    },
  ]
})
```

### 매개변수를 사용한 동적 경로 매칭 활용 (3/5)

- 매개변수는 객체의 `params` 속성의 객체 타입으로 전달
- UserView 컴포넌트로 이동하기 위한 RouterLink 작성

::: warn
단, 객체의 key 이름과 index.js에서 지정한 매개변수 이름이 같아야 함
:::

```vue
<!-- App.vue-->
<script setup>
import { ref } from 'vue'

const userId = ref(1)
</script>

<RouterLink :to="{ name: 'user', params: { id: userId } }">User</RouterLink>
```

```js
// index.js — path: '/user/:id' 의 id 와 params 의 id 가 같아야 함
```

### 매개변수를 사용한 동적 경로 매칭 활용 (4/5)

- 경로가 일치하면 라우트의 매개변수는 컴포넌트에서 `$route.params`로 참조 가능
- ➤ 현재 사용자의 id를 출력하기

```vue
<!-- UserView.vue -->

<template>
  <div>
    <h1>UserView</h1>
    <h2>{{ $route.params }}번 User 페이지</h2>
    <h2>{{ $route.params.id }}번 User 페이지</h2>
  </div>
</template>
```

결과: `{ "id": "1" }번 User 페이지` / `1번 User 페이지`

### 매개변수를 사용한 동적 경로 매칭 활용 (5/5)

- 스크립트에서 route 정보가 필요하면 `useRoute()` 함수로 route 객체를 가져와 사용
- 템플릿에서 `$route`를 사용하는 것과 동일

```vue
<!-- UserView.vue -->

<template>
  <div>
    <h2>{{ userId }}번 User 페이지</h2>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const userId = ref(route.params.id)
</script>
```

::: note
`ref()`에 넣으면 지금 값만 복사됨 ➔ URL이 바뀌어도 그대로 (In-component Guard 챕터에서 확인)
:::

::: code UserView

## Nested Routes

### 애플리케이션의 UI는 여러 레벨 깊이로 중첩된 컴포넌트로 구성되기도 함

- 이 경우, URL 또한 중첩된 컴포넌트 구조에 맞춰 표현할 수 있음
- 이를 Nested Routes라 부름

```
/user/:id/profile          /user/:id/posts
┌ User ───────────┐        ┌ User ───────────┐
│                 │   ⟷    │                 │
│   [ Profile ]   │        │   [ Posts ]     │
└─────────────────┘        └─────────────────┘
```

### Nested Routes

**Nested Routes** — 중첩된 라우팅

::: key
중첩 라우트는 특정 페이지(부모)의 레이아웃은 유지한 채, 그 안의 일부 영역만 다른 내용으로 교체하는 라우팅 방식입니다.
'사용자' 페이지의 사이드바는 그대로 두고, 주된 내용 영역만 '프로필', '게시글 목록' 등으로 바꿔 보여주는 대시보드 형태의 UI를 만들 때 매우 유용합니다.
:::

공식 문서: <https://router.vuejs.org/guide/essentials/nested-routes.html#Nested-Routes>

### 중첩된 라우팅 활용 (1/4)

- 유저 프로필 내부에 중첩으로 사용할 컴포넌트 생성
- components 폴더에 UserProfile, UserPosts 컴포넌트 작성 후 라우터 등록

```vue
<!-- UserProfile.vue -->
<template>
  <div>
    <h1>UserProfile</h1>
  </div>
</template>
```

```vue
<!-- UserPosts.vue -->
<template>
  <div>
    <h1>UserPosts</h1>
  </div>
</template>
```

```js
// index.js

import UserProfile from '@/components/UserProfile.vue'
import UserPosts from '@/components/UserPosts.vue'
```

### 중첩된 라우팅 활용 (2/4)

- **"children"** 옵션을 사용해 중첩된 라우터에 컴포넌트를 등록
  - `children` 옵션은 배열 형태로 필요한 만큼 중첩 관계를 표현할 수 있음

```js
// index.js
{
  path: '/user/:id',
  component: UserView,
  name: 'user',
  children: [
    // UserProfile은 UserView의 <RouterView> 내부에 렌더링
    { path: 'profile', name: 'userProfile', component: UserProfile},

    // UserPosts는 UserView의 <RouterView> 내부에 렌더링
    { path: 'posts', name: 'userPosts', component: UserPosts}
  ],
},
```

### 중첩된 라우팅 활용 (3/4)

- 두 컴포넌트(userProfile, userPosts)에 대한 RouterLink 및 RouterView 작성
- Profile과 Posts 링크를 클릭해서 렌더링 결과 확인

```vue
<!-- UserView.vue -->
<script setup>
import { useRoute, RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div>
    <RouterLink :to="{ name: 'userProfile' }">Profile</RouterLink>
    <RouterLink :to="{ name: 'userPosts' }">Posts</RouterLink>
    <h1>UserView</h1>
    <h2>{{ userId }}번 User 페이지</h2>
    <hr>
    <RouterView />
  </div>
</template>
```

결과: `/user/1/profile` → UserView 아래 `UserProfile`, `/user/1/posts` → UserView 아래 `UserPosts`

::: note
params를 생략하면 현재 route의 params(`:id`)를 그대로 사용 ➔ `/user/1/profile`, `/user/1/posts`
:::

### 중첩된 라우팅 활용 (4/4)

- 중첩된 Named Routes를 다룰 때는 일반적으로 **"하위 경로에만 이름을 지정"**
- 이렇게 하면 `/user/:id`로 이동했을 때 항상 중첩된 경로를 바로 렌더링 가능
  - `/user/:id` 접속 시 바로 중첩된 경로가 표시 (UserProfile)

```js
// index.js
{
  path: '/user/:id',
  // name: 'user',
  component: UserView,
  children: [
    { path: '', name: 'user', component: UserProfile},
    { path: 'profile', name: 'userProfile', component: UserProfile},
    { path: 'posts', name: 'userPosts', component: UserPosts}
  ],
},
```

::: note
상위 경로에 이름을 두면, 그 이름으로 이동할 때 빈 경로(`''`) 자식이 렌더링되지 않음 (콘솔 경고)
➔ 이름은 자식에게 두는 것이 공식 권장
:::

### 중첩된 라우팅 주의사항

- 컴포넌트 간 부모-자식 관계 관점이 아닌 **"URL에서의 중첩된 관계를 표현"** 하는 관점으로 바라보기
- 자식 라우트의 path는 `/` 없이 작성해야, 부모 경로 뒤에 자동으로 연결 됨
- 부모 라우트의 파라미터(`:id`)는 자식 컴포넌트에서도 바로 접근해서 사용할 수 있음

::: code UserProfile

## Programmatic Navigation

**Programmatic Navigation** — `<RouterLink>`를 사용하는 대신, **JavaScript 코드를 사용**해 페이지를 이동시키는 것

::: key
Programmatic Navigation은 사용자가 `<router-link>`를 클릭하는 대신, JavaScript 코드(로직)를 통해 특정 URL로 이동시키는 기능입니다.
뒤에서 배울 `router.push()`와 같은 메서드를 호출하여, 원하는 경로로 강제 이동시킬 수 있습니다.
:::

공식 문서: <https://router.vuejs.org/guide/essentials/navigation.html#Programmatic-Navigation>

### Programmatic Navigation

- 프로그래밍으로 URL 이동하기
- router의 인스턴스 메서드를 사용해 RouterLink로 `<a>` 태그를 만드는 것처럼 프로그래밍으로 내비게이션 관련 작업을 수행할 수 있음
- router의 메서드
  1. `router.push()` — 다른 위치로 이동하기
  2. `router.replace()` — 현재 위치 바꾸기

### 1. router.push()

- 다른 URL로 이동하는 메서드
- 새 항목을 history stack에 push하므로 사용자가 브라우저 뒤로 가기 버튼을 클릭하면 이전 URL로 이동할 수 있음
- RouterLink를 클릭했을 때 내부적으로 호출되는 메서드이므로 RouterLink를 클릭하는 것은 `router.push()`를 호출하는 것과 같음

| 선언적 표현 | 프로그래밍적 표현 |
|---|---|
| `<RouterLink :to="...">` | `router.push(...)` |

### router.push() 활용

- UserView 컴포넌트에서 HomeView 컴포넌트로 이동하는 버튼 만들기

```js
// UserView.vue

import { useRoute, useRouter } from 'vue-router'

const router = useRouter()

const goHome = function () {
  router.push({ name: 'home' })
}
```

```vue
<!-- UserView.vue -->

<button @click="goHome">홈으로!</button>
```

### 2. router.replace()

- 현재 위치를 바꾸는 메서드
- push 메서드와 달리 history stack에 새로운 항목을 push 하지 않고 다른 URL로 이동 (즉, 이동 전 URL로 뒤로 가기 불가)

| 선언적 표현 | 프로그래밍적 표현 |
|---|---|
| `<RouterLink :to="..." replace>` | `router.replace(...)` |

### push와 replace의 history stack

- `push`는 기록을 쌓고, `replace`는 현재 기록을 교체 ➔ 뒤로 가기 결과가 다름

**router.push() vs router.replace(): history stack**

| `push({ name: 'home' })` — /user/1 에서 이동 | `replace({ name: 'home' })` — /user/1 에서 이동 |
|---|---|
| `/home` ← 새로 쌓임<br>`/user/1`<br>`/`<br>뒤로 가기 ⇒ **/user/1** | `/home` ← /user/1 자리를 교체<br>`/`<br>뒤로 가기 ⇒ **/ (그 이전 페이지)** |

💡 replace 활용: 로그인 성공 후 이동, 결제 완료 페이지 등 "다시 돌아오면 안 되는" 페이지

### router.replace() 활용

- UserView 컴포넌트에서 HomeView 컴포넌트로 이동하는 버튼 만들기

```js
// UserView.vue

import { useRoute, useRouter } from 'vue-router'

const router = useRouter()

const goHome = function () {
  router.replace({ name: 'home' })
}
```

```vue
<!-- UserView.vue -->

<button @click="goHome">홈으로!</button>
```

### [참고] router.push의 인자 활용

```js
// 문자열 경로
router.push('/user/1')

// path를 담은 객체
router.push({ path: '/user/1' })

// 이름 + params (라우터가 URL을 만들어 줌)
router.push({ name: 'user', params: { id: 1 } })

// query 포함 => /about?tab=info
router.push({ name: 'about', query: { tab: 'info' } })
```

공식 문서: <https://router.vuejs.org/guide/essentials/navigation.html>

## route와 router

### route — useRoute()

- 현재 활성화된 "경로 정보(route)"를 담은 **route 객체**를 반환
- `useRoute()`는 컴포넌트의 `setup` 함수나 `<script setup>` 최상단에서만 호출해야 함

```js
// UserView.vue

import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const userId = ref(route.params.id)
```

### route 객체

- 현재 URL 상태를 보여주는 역할
  - route 객체 자체를 통해 페이지 이동(내비게이션)을 직접 제어 할 수는 없음
- 읽기 전용이며, 현재 URL/파라미터/쿼리/name/matched 된 라우트 정보 등을 담고 있음
  - 경로 파라미터(`route.params`), 쿼리(`route.query`), name(`route.name`)등을 통해 현재 페이지 상태를 알 수 있음
- 반응형이며, URL이 변경되면 route 객체도 자동으로 변경됨
  - 예) `route.params.id`를 참조하고 있다면, URL이 바뀌어 id가 변경될 때 해당 값이 자동으로 반영됨

### router — useRouter()

- 라우터 인스턴스 router 객체를 반환
- `useRouter`는 **페이지 이동** 등 액션용, `useRoute`는 경로 정보 읽기용으로 역할이 다름

```js
// UserView.vue

import { useRoute, useRouter } from 'vue-router'

const router = useRouter()

const goHome = function () {
  router.push({ name: 'home' })
}
```

### router 객체

- 애플리케이션 전체 라우팅 로직을 제어할 수 있는 핵심 객체
- 페이지 이동, 내비게이션 관련 메서드 제공
  - `router.push('~')`, `router.replace('~')` 등을 통해 **프로그래밍적**으로 라우트를 변경할 수 있음
- **내비게이션 가드 등록**, 히스토리 제어 같은 기능 사용 가능 (※ 바로 이어서 학습 예정)

### route와 router 정리

- `useRoute()` — 현재 라우트 "상태"를 읽어오는 전용 객체
- `useRouter()` — 라우팅 로직 "제어" 및 페이지 이동을 담당하는 인스턴스

| 구분 | useRoute()로 얻은 객체(route) | useRouter()로 얻은 객체(router) |
|---|---|---|
| 개념 | 현재 경로(페이지) 정보 읽기용 | 전체 라우팅 관리용 인스턴스 |
| 역할 | 현재 상태 확인 | 경로 변경, 이동 |
| 주용도 | params, query, name 등 현재 라우트 정보 확인 | push, replace 등으로 라우트 변경 (내비게이션) |
| 예제 | `route.params.id` 확인 | `router.push('/home')`로 페이지 이동 |

## Navigation Guard

**Navigation Guard** — Vue router를 통해 특정 URL에 접근할 때 다른 URL로 redirect를 하거나 취소하여 내비게이션을 보호하는 기능

::: key
내비게이션 가드는 특정 URL로 이동하기 전이나 후에 실행되는 기능입니다.
라우트 전환 전/후에 자동으로 실행되며 사용자의 로그인 상태나 권한을 확인하여, 내비게이션을 허용하거나, 취소하거나, 다른 페이지로 리다이렉트시킬 수 있습니다.
주로 로그인하지 않은 사용자가 '마이페이지'에 접근하는 것을 막고 로그인 페이지로 보내는 등, 인증 기반의 라우팅 로직을 구현할 때 사용됩니다.
:::

공식 문서: <https://router.vuejs.org/guide/advanced/navigation-guards.html>

### Navigation Guard 종류

1. **Globally (전역 가드)** — 애플리케이션 전역에서 모든 라우트 전환에 적용되는 가드
2. **Per-route (라우터 가드)** — 특정 라우트에만 적용되는 가드
3. **In-component (컴포넌트 가드)** — 컴포넌트 내에서만 적용되는 가드

## Globally Guard

### 1. Globally Guard (전역 가드)

- 애플리케이션 전역에서 동작하는 가드 — ※ 작성 위치: `index.js`
- Globally Guard 종류
  1. **`beforeEach()`**
  2. `beforeResolve()`
  3. `afterEach()`

### beforeEach() 구조 (1/2)

- 다른 URL로 이동하기 직전에 실행되는 함수 (Global Before Guards)

```js
router.beforeEach((to, from) => {
  ...
  return false 또는 return { name: 'about' }
})
```

- 모든 가드의 콜백 함수는 **2개의 인자**를 받음
  - `to` : 이동 할 URL 정보가 담긴 Route 객체
  - `from` : 현재 URL 정보가 담긴 Route 객체

### beforeEach() 구조 (2/2)

- 선택적으로 다음 값 중 하나를 반환
  1. **false**
     - 현재 내비게이션을 취소
     - 브라우저 URL이 변경된 경우(사용자가 수동으로 또는 뒤로가기 버튼을 통해) 'from' 경로의 URL로 재설정
  2. **Route Location**
     - `router.push()`를 호출하는 것처럼 경로 위치를 전달하여 다른 위치로 redirect
     - return이 없다면 자동으로 'to' URL Route 객체로 이동

### beforeEach() 예시

- 전역 가드 beforeEach 작성
- HomeView에서 UserView로 이동 했을 때 각 인자 값 출력 확인하기

```js
// index.js

router.beforeEach((to, from) => {
  console.log(to)
  console.log(from)
})

export default router
```

- ➤ **to**에는 **이동할** URL인 user 라우트에 대한 정보가, **from**에는 **현재 URL**인 home 라우트에 대한 정보가 들어있음

```
to   ▶ {fullPath: '/user/1', hash: '', query: {…}, name: 'user', path: '/user/1', …}
from ▶ {fullPath: '/', path: '/', query: {…}, hash: '', name: 'home', …}
```

### beforeEach() 활용

- "Login이 되어있지 않다면 페이지 진입을 막고 Login 페이지로 이동시키기"
- 만약 로그인이 되어있지 않고(1), 이동하는 주소 이름이 login이 아니라면(2) login 페이지로 redirect

```vue
<!-- LoginView.vue -->
<template>
  <div>
    <h1>Login View</h1>
  </div>
</template>
```

```js
// index.js

router.beforeEach((to, from) => {
  const isAuthenticated = false

  if (!isAuthenticated && to.name !== 'login') {
    console.log('로그인이 필요합니다.')
    return { name: 'login' }
  }
})
```

```vue
<!-- App.vue -->
<RouterLink :to="{ name: 'login' }">Login</RouterLink>
```

::: note
(2) 조건이 없으면 login으로 가는 이동도 다시 막혀 무한 반복 ➔ Vue Router가 경고 후 이동 중단
:::

### 2. Globally Guard: beforeResolve()

- beforeEach와 모든 컴포넌트 단위 가드가 실행된 후, 내비게이션이 확정되기 직전에 호출
- 모든 비동기 컴포넌트가 로드되고, 모든 가드가 통과된 상태에서 마지막으로 무언가를 확인하고 싶을 때 사용
- 주로 사용 예시
  - 페이지에 진입하기 전에, 사용자의 권한과 관련된 데이터를 미리 가져오는 등의 작업에 사용
- 비교적 사용 빈도가 beforeEach보다 낮음

### 3. Globally Guard: afterEach()

- 내비게이션이 **확정된 직후** 호출 (화면 갱신은 그 다음)
- 이미 이동이 완료된 상태이므로, 내비게이션을 중단시키거나 변경할 수 없음
- 주로 사용 예시
  - 페이지 이동 기록을 로깅(logging)하거나, 이동한 페이지에 맞춰 문서의 제목(document.title)을 변경하는 등 **후처리 작업**에 적합

## Per-route Guard

### 2. Per-route Guard (라우터 가드)

※ 작성 위치: `index.js`의 각 routes

- 특정 라우트(경로)에 진입할 때만 실행되도록 라우트 설정 객체에 직접 정의하는 가드
- 주로 `beforeEnter` 가드를 많이 사용

### Per-route Guard: beforeEnter()

- 특정 route에 진입했을 때만 실행되는 함수

```js
routes: [
  {
    path: '/user/:id',
    name: 'user',
    component: UserView,
    beforeEnter: (to, from) => {
      ...,
      return false
    }
  }, ...
]
```

- 단순히 URL의 매개변수나 쿼리 값이 변경될 때는 실행되지 않고, **다른 URL에서 탐색해 올 때만 실행**됨

### beforeEnter() 예시

- 라우터 가드 beforeEnter 작성
- HomeView에서 LoginView로 이동 후 각 인자 값 출력 확인하기
- to에는 이동할 URL인 login 라우트에 대한 정보, from에는 현재 URL인 home 라우트에 대한 정보가 있음
- 다른 경로에서 login 라우트를 탐색 했을 때 실행된 것

```js
// index.js
{
  path: '/login',
  name: 'login',
  component: LoginView,
  beforeEnter: (to, from) => {
    if (isAuthenticated === true) {
      console.log('이미 로그인 상태입니다.')
      return { name: 'home' }
    }
  }
}
```

```
▶ {fullPath: '/login', hash: '', query: {…}, name: 'login', path: '/login', …}
▶ {fullPath: '/', path: '/', query: {…}, hash: '', name: 'home', …}
```

### beforeEnter() 활용

※ 전역 가드 beforeEach 관련 코드는 주석 처리 후 진행

- 이미 로그인 한 상태라면 LoginView 진입을 막고 HomeView로 이동 시키기
- 로그인 상태라면 HomeView로 이동, 로그인 상태가 아니라면 LoginView로 이동

```js
// index.js

const isAuthenticated = true

const router = createRouter({
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      beforeEnter: (to, from) => {
        if (isAuthenticated === true) {
          console.log('이미 로그인 상태입니다.')
          return { name: 'home' }
        }
      }
    }, ... ]})
```

콘솔: `이미 로그인 상태입니다.` (Login 링크를 눌러도 Home 화면 유지)

::: note
지금은 isAuthenticated를 상수로 두었지만, Vue with DRF 수업에서는 특정 저장소(Pinia store)에 저장한 토큰이 있는지로 판단할 예정
:::

## In-component Guard

### 3. In-component Guard (컴포넌트 가드)

※ 작성 위치: 각 컴포넌트의 `<script>` 내부

- 특정 컴포넌트 내에서만 동작하는 가드
- In-component Guard 종류
  - **`onBeforeRouteLeave()`**
    - 현재 라우트에서 다른 라우트로 이동하기 전에 실행
    - ➤ 사용자가 현재 페이지를 떠나는 동작에 대한 로직을 처리
  - **`onBeforeRouteUpdate()`**
    - 이미 렌더링 된 컴포넌트가 같은 라우트 내에서 업데이트 되기 전에 실행
    - ➤ 라우트 업데이트 시 추가적인 로직을 처리

### onBeforeRouteLeave 활용

- 사용자가 UserView를 떠날 시 팝업 창 출력하기

```vue
<!-- UserView.vue -->
<script setup>
import { onBeforeRouteLeave } from 'vue-router'

onBeforeRouteLeave((to, from) => {
  const answer = window.confirm('정말 떠나실 건가요?')
  if (answer === false) {
    return false
  }
})
</script>
```

결과: 다른 페이지로 이동하려 하면 `정말 떠나실 건가요?` 확인창 → 취소 시 이동하지 않음

### onBeforeRouteUpdate 활용 (1/2)

- UserView 페이지에서 다른 id를 가진 User의 UserView 페이지로 이동하기
- 같은 라우트 내에서 업데이트 되는 경우 (`/user/1` ➔ `/user/100`)

```vue
<!-- UserView.vue -->
<button @click="routeUpdate">100번 유저 페이지</button>
```

```vue
<!-- UserView.vue -->
<script setup>
import { onBeforeRouteUpdate } from 'vue-router'

const routeUpdate = function () {
  router.push({ name: 'user', params: { id: 100 } })
}

onBeforeRouteUpdate((to, from) => {
  userId.value = to.params.id
})
</script>
```

결과: `100번 User 페이지`

### onBeforeRouteUpdate 활용 (2/2)

- 만약 onBeforeRouteUpdate를 사용하지 않았다면?
- ➤ onBeforeRouteUpdate에서 userId를 변경하지 않으면 userId는 갱신되지 않음 (컴포넌트가 재사용되었기 때문)

```js
// UserView.vue

// onBeforeRouteUpdate((to, from) => {
//   userId.value = to.params.id
// })
```

결과: URL은 `/user/100`인데 화면은 여전히 `1번 User 페이지`

### route 값을 사용하는 3가지 방법

- 같은 라우트 안에서 이동하면 컴포넌트를 새로 만들지 않고 재사용
- ➤ setup 코드가 다시 실행되지 않음 ➔ 처음에 복사해 둔 값은 그대로 (이전 82 페이지 실패의 진짜 이유)

| 작성 방법 | `/user/1` ➔ `/user/100` 이동 시 | 비고 |
|---|---|---|
| `const userId = ref(route.params.id)` | 갱신 안 됨 (1 그대로) | 처음 값만 복사 ➔ `onBeforeRouteUpdate`로 직접 갱신 |
| 템플릿에서 `{{ route.params.id }}` | 자동 갱신 (100) | route 객체 자체가 반응형 |
| `const userId = computed(() => route.params.id)` | 자동 갱신 (100) | 스크립트에서 계산이 필요할 때 |

::: note
route 객체는 반응형 - 값을 꺼내 다른 변수에 복사하는 순간 연결이 끊김
:::

::: code UserView

### Navigation Guard 정리

1. **Globally (전역 가드)**
   - 애플리케이션 전역에서 동작
   - 작성위치: `index.js`
2. **Per-route (라우터 가드)**
   - 특정 route에서만 동작
   - 작성위치: `index.js`의 각 routes
3. **In-component (컴포넌트 가드)**
   - 특정 컴포넌트 내에서만 동작
   - 작성위치: 각 컴포넌트의 script

### Navigation Guard 실행 순서

- 떠나는 컴포넌트 가드 ➔ 전역 ➔ 라우트 ➔ 확정 직전 ➔ afterEach ➔ 화면 갱신

**Navigation Guard 실행 순서 (/user/1 ⇒ /login 이동)**

| 순서 | 가드 | 설명 |
|---|---|---|
| 1 | `onBeforeRouteLeave` | 떠나는 컴포넌트 |
| 2 | `beforeEach` | 전역 |
| 3 | `beforeEnter` | 들어갈 route |
| 4 | `beforeResolve` | 전역, 확정 직전 |
| 5 | `afterEach` | 이동 확정 후 · 취소 불가 |
| 6 | 화면 갱신 (DOM) | 새 컴포넌트 렌더링 |

1~4: `return false`(취소) 또는 **route 위치**(redirect) 가능 &nbsp;|&nbsp; 같은 route에서 params만 바뀌면 beforeEnter 대신 `onBeforeRouteUpdate` 실행

## 참고: Lazy Loading Routes

### Lazy Loading Routes

- 앱을 처음 열 때 모든 페이지 코드를 한 번에 내려받지 않고, "해당 경로에 처음 방문할 때 그 컴포넌트 파일을 내려받는" 것
  - ➤ 모든 페이지를 처음부터 내려받으면 페이지가 많을수록 첫 화면이 늦게 뜨기 때문

```js
// index.js

{
  path: '/about',
  name: 'about',
  // 이 경로에 처음 방문할 때 AboutView 파일을 내려받음 (빌드 시 별도 파일로 분리)
  component: () => import('../views/AboutView.vue')
},
```

### Lazy Loading 동작 비교

- `() => import()` 형태로 작성하면 해당 경로에 처음 방문할 때 별도 파일 다운로드

**Lazy Loading Routes: 처음 방문할 때 내려받기**

| 일반 import | Lazy Loading |
|---|---|
| `import AboutView from '../views/AboutView.vue'`<br>첫 접속 시 **모든 페이지**를 한 번에 다운로드<br>`index.js` = Home + About + User + ...<br>**페이지가 많을수록 첫 화면이 늦게 뜸** | `component: () => import('../views/AboutView.vue')`<br>첫 화면: `index.js` (Home만)<br>/about 첫 방문: `AboutView-xxxx.js` 추가 다운로드<br>**첫 화면이 가벼워짐** (이후 방문은 다시 받지 않음) |

💡 개발자도구 Network 탭에서 /about을 처음 누를 때 JS 파일이 하나 더 받아지는 것으로 확인 (빌드 결과 기준)

## 실습

| Vue Router | Navigation Guard |
|---|---|
| 2761. 라우터를 활용한 컴포넌트 관리하기 1 | 2767. 퀴즈 앱 만들기 - Navigation Guard |
| 2762. 라우터를 활용한 컴포넌트 관리하기 2 | 3107. 프로필 페이지 만들기 - 동적 라우팅과 내비게이션 가드 |
| 2764. 퀴즈 앱 만들기 - 퀴즈 목록 및 상세 페이지 | |
| 3106. 프로필 페이지 만들기 - 기본 라우팅 | |
| 3108. 프로필 페이지 만들기 - 중첩된 라우팅 | |

## 확인 문제

각 문제에 올바른 답안을 생각해봅시다.

1. SPA에서 URL에 따라 다른 컴포넌트를 보여주는 기술은?
   a) 렌더링 (Rendering)  b) 라우팅 (Routing)  c) 컴포넌트 (Component)  d) 디렉티브 (Directive)
2. 페이지 새로고침 없이 이동할 링크를 만드는 컴포넌트는?
   a) `<RouterView />`  b) `<RouterLink />`  c) `<a href="...">`  d) `<Link />`
3. 현재 URL에 맞는 컴포넌트가 렌더링되는 위치는?
   a) `<RouterView />`  b) `<RouterLink />`  c) `<template>`  d) `<component />`
4. 경로 대신 이름을 사용한 라우팅의 장점은?
   a) 성능 향상  b) 코드량 감소  c) 유지보수성 향상  d) 초기 로딩 속도 개선
5. 동적 경로 매칭을 위해 사용하는 기호는?
   a) `@` (at)  b) `$` (dollar)  c) `:` (colon)  d) `#` (hash)
6. 컴포넌트 내에서 라우트 파라미터 값을 얻는 함수는?
   a) `useRouter()`  b) `useRoute()`  c) `defineProps()`  d) `ref()`
7. JavaScript 코드로 페이지를 이동시킬 때 사용하는 함수는?
   a) `useRoute()`  b) `useRouter()`  c) `navigateTo()`  d) `goPage()`
8. 뒤로 가기 기록을 남기지 않고 페이지를 이동하는 메서드는?
   a) `router.push()`  b) `router.go()`  c) `router.back()`  d) `router.replace()`
9. 라우터 설정에서 중첩된 라우트를 정의하는 속성은?
   a) nested  b) routes  c) children  d) components
10. URL 접근을 제어하고 리다이렉트하는 기능은?
    a) 라우트 필터  b) 접근 제어 목록  c) 내비게이션 가드  d) URL 방화벽
11. 모든 라우트 이동 전에 실행되는 전역 가드는?
    a) beforeEnter  b) afterEach  c) beforeEach  d) onBeforeRouteUpdate
12. 현재 페이지를 떠나기 전에 실행되는 컴포넌트 가드는?
    a) onBeforeRouteLeave  b) onBeforeRouteUpdate  c) beforeEnter  d) beforeEach

<details><summary>정답 및 해설</summary>

**1.** b) 라우팅 (Routing) **2.** b) `<RouterLink />` **3.** a) `<RouterView />` **4.** c) 유지보수성 향상 **5.** c) `:` (colon) **6.** b) useRoute() **7.** b) useRouter() **8.** d) router.replace() **9.** c) children **10.** c) 내비게이션 가드 **11.** c) beforeEach **12.** a) onBeforeRouteLeave

1. 라우팅은 사용자가 요청한 URL에 따라 해당하는 화면(컴포넌트)으로 연결해주는 과정입니다.
2. `<RouterLink />`는 페이지를 다시 로드하지 않고 URL을 변경하여 SPA의 장점을 살립니다.
3. `<RouterView />`는 현재 경로와 일치하는 컴포넌트를 표시하는 자리 표시자 역할을 합니다.
4. URL 경로가 변경되어도 링크 코드를 수정할 필요가 없어 유지보수에 매우 유리합니다.
5. `path: '/user/:id'`와 같이 콜론을 사용하여 경로의 일부를 동적 파라미터로 만들 수 있습니다.
6. `useRoute()`는 현재 활성화된 경로의 파라미터, 쿼리 등 정보가 담긴 객체를 반환합니다.
7. `useRouter()`는 라우터 인스턴스를 반환하며, `router.push()` 등으로 페이지를 이동시킵니다.
8. replace는 현재 히스토리 항목을 새 주소로 교체하므로, 뒤로 가기를 눌러도 현재 페이지로 돌아오지 않습니다.
9. 부모 라우트 객체의 children 배열 안에 자식 라우트 객체들을 정의하여 중첩 구조를 만듭니다.
10. 내비게이션 가드는 라우트 이동 전후에 실행되어, 인증 확인 등 접근 제어 로직을 구현합니다.
11. `router.beforeEach`는 어떤 페이지로 이동하든 모든 이동 직전에 실행되는 전역 가드입니다.
12. 컴포넌트 내에서 정의하며, 사용자가 페이지를 떠나는 것을 확인하거나 막을 때 사용합니다.

</details>

## 활동 정리

### 핵심 키워드

| 개념 | 설명 | 예시 |
|---|---|---|
| Vue 라우터 | Vue의 공식 라우팅 라이브러리 | URL에 따라 다른 컴포넌트 표시 |
| RouterLink | 페이지 이동을 위한 링크 컴포넌트 | `<RouterLink to="/about">` |
| RouterView | 현재 경로의 컴포넌트를 렌더링 | `<RouterView />` |
| 이름 있는 라우트 | 경로 대신 이름으로 라우트를 연결 | `:to="{ name: 'home' }"` |
| 동적 라우팅 | URL 일부를 변수로 사용해 매칭 | `path: '/user/:id'` |
| 프로그래밍 방식 이동 | JS 코드로 페이지를 이동시키는 기능 | `router.push({ name: 'home' })` |
| 내비게이션 가드 | URL 접근 제어 및 리다이렉트 | `router.beforeEach((to, from) => { … })` |

### 오늘 공부한 내용 요약 및 정리

- **라우팅**
  - 사용자가 접속한 URL 주소에 따라 적절한 페이지(컴포넌트)를 보여주는 과정
  - SPA(Single Page Application)에서의 라우팅
    - SPA는 단일 페이지로 구성되므로, 페이지 이동 시 새로고침 없이 화면을 동적으로 교체하기 위해 클라이언트 측 라우팅은 필수
  - Vue Router — Vue.js의 공식 라우팅 라이브러리로, SPA에서 페이지 이동 기능을 구현함
- **Vue Router**
  - RouterLink
    - 페이지를 새로고침하지 않고 URL을 변경하는 링크를 생성
    - `<a>` 태그로 렌더링
  - RouterView — 현재 URL 경로와 일치하는 컴포넌트를 렌더링하는 자리 표시자 역할
  - 라우터 설정 (`router/index.js`) — 각 URL 경로(path)에 어떤 컴포넌트(component)를 보여줄지 정의하는 설정 파일
- **다양한 라우팅 기법 (1/2)**
  - Named Routes
    - 경로에 name을 부여하고, path 대신 이 이름을 사용해 라우트를 연결하는 방식
    - `:to="{ name: 'routeName' }"` URL 경로가 변경되어도 링크 코드를 수정할 필요가 없어 유지보수에 유리
  - Dynamic Route Matching
    - `/user/:id`와 같이 URL 경로의 일부를 변수(파라미터)로 사용하여, 여러 URL을 하나의 컴포넌트에 연결
    - 컴포넌트 내에서는 `useRoute()` 함수를 사용해 `route.params.id`와 같이 파라미터 값 가져오기 가능
- **다양한 라우팅 기법 (2/2)**
  - Programmatic Navigation
    - `<RouterLink>`를 클릭하는 대신 JavaScript 코드 내에서 페이지를 이동시키는 기능
    - `useRouter()` 함수로 라우터 인스턴스를 가져온 후, `router.push({ name: 'routeName' })`와 같은 메서드를 호출하여 사용
  - Nested Routes
    - 라우터 설정에서 children 옵션을 사용하여 라우트를 중첩
    - 부모 컴포넌트의 `<RouterView>` 내부에 자식 컴포넌트가 렌더링되어, 대시보드 같은 UI를 구성할 때 유용
- **내비게이션 가드 (Navigation Guards)**
  - 특정 URL로의 이동을 허용하거나 취소하고, 다른 경로로 리다이렉트하는 등 라우팅을 제어하는 기능
  - 주로 사용자 인증 여부를 확인할 때 사용
  - 전역 가드 (beforeEach)
    - 모든 라우트 변경이 일어나기 직전에 실행되는 가드
    - `router/index.js` 파일에 `router.beforeEach((to, from) => { ... })` 형태로 등록
    - to는 이동할 라우트 객체, from은 현재 라우트 객체를 의미
    - 콜백 함수 내에서 조건에 따라 `return { name: 'login' }`과 같이 다른 페이지로 리다이렉트하거나, `return false`로 이동 취소 가능

### 처음 질문으로 돌아가기

**웹사이트에 Home과 About 페이지를 만들려고 합니다. SPA(Single Page Application)에서는 어떻게 페이지를 나눌 수 있을까요?**

```js
// 1. URL 주소와 보여줄 컴포넌트를 짝지어 정의합니다.
const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
]
```

```vue
<!-- 2. 라우터링크에 따른 경로를 설정해주고, View로 화면을 구성합니다. -->
<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
  </nav>
  <RouterView />
</template>
```
