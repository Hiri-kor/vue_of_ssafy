## 학습 시작 & 학습 목표

> **지난 시간, DRF에 권한 설정을 추가하자 게시글 조회가 401 Unauthorized 오류와 함께 막혔습니다. 어떻게 해결할 수 있을까요?**

- 인증 과정 중에서 프론트엔드(Vue)의 역할을 알아봅시다.

1. Vue에서 로그인을 요청하여 DRF로부터 토큰을 받습니다.
2. 이 토큰을 Pinia에 저장한 뒤, 모든 게시글 조회 요청에 토큰을 포함하여 보내면 됩니다.

- 이 과정을 구현하여 401 오류를 해결하고 완전한 인증 시스템을 구축합니다.

### 학습 목표

- DRF에 로그인 요청 후 Pinia store에 인증 토큰을 저장한다.
- Pinia store의 토큰을 Authorization 헤더에 담아 요청한다.
- store의 토큰 유무에 따라 computed로 로그인 상태를 관리한다.
- Navigation Guard를 사용해 인증 여부에 따라 접근을 제어한다.
- dj-rest-auth의 회원가입 Serializer를 커스터마이징한다.
- Vue에서 회원가입 form을 만들고 DRF 서버에 데이터를 전송한다.
- 로그아웃 요청 후 store의 토큰 정보를 삭제할 수 있다.

### 목차

| 인증 with Vue | User Customize | 참고 |
|---|---|---|
| 회원가입<br>로그인<br>요청과 토큰<br>인증 여부 확인 | User Model Field 수정<br>RegisterSerializer 수정 | 로그아웃<br>기타 기능 구현<br>환경 변수<br>Vue 참고 자료<br>설치한 라이브러리 정리 |

## 인증 with Vue

### 사전 준비

- DB 초기화: (이전 수업에서 사용하던 DB가 있다면) `db.sqlite3` 삭제
- Migration 과정 재진행
- 관리자 계정 생성
- 관리자 페이지(`/admin`)에서 게시글 1개 이상 작성
  - 기존 fixtures 데이터는 user 정보가 없으므로 사용 불가

::: warn 게시글을 미리 1개 이상 작성해 두기
게시글이 0개면 목록 조회 결과가 404(`get_list_or_404`)이므로, 401이 해결됐는지 확인할 수 없습니다.
:::

### 시작하기 전에 (1/2)

- 정상 작동하던 게시글 전체 조회가 작동하지 않음 → **401 status code** 확인
- 게시글 조회 요청 시 인증에 필요한 수단(token)을 보내지 않고 있으므로 게시글 조회가 불가능해진 것

```text
GET http://127.0.0.1:8000/api/v1/articles/ 401 (Unauthorized)
AxiosError: Request failed with status code 401
```

### 시작하기 전에 (2/2)

- 이번 시간에는 회원가입/로그인 과정에서 token을 발급받아 store에 저장하고, 인증이 필요한 요청마다 token을 함께 보내는 과정을 진행
- 401 오류가 해결되고 게시글이 정상적으로 출력되는 모습을 확인하는 게 목표

### 오늘 만들 인증 흐름

로그인으로 받은 key를 Pinia에 저장 → 요청마다 헤더에 담아 보냄 → 페이지 이동은 가드가 `isLogin`으로 검사

| 순서 | 흐름 | 내용 |
|---|---|---|
| ① | 회원가입·로그인 화면 → dj-rest-auth | SignUpView·LogInView에서 `accountStore.signUp` / `logIn` 호출 → `accounts/signup/`, `accounts/login/` 요청 |
| ② | dj-rest-auth → Vue | 응답 `{ key: '...' }` |
| ③ | Vue 내부 | 응답 key를 accountStore의 `token`에 저장 (`isLogin`: token이 있으면 true, Local Storage에 persist되어 새로고침해도 유지) |
| ④ | 게시글 화면 → 게시글 API | `getArticles`·`createArticle`이 store의 token을 꺼내 요청 headers에 담음 (`Token <key>`) |
| ⑤ | 게시글 API → Vue | 200·201 (토큰이 무효면 401) |
| ⑥ | 로그아웃 | Authorization 헤더와 함께 `accounts/logout/` 요청 → 서버 토큰 삭제 · store token = null |

- **Router beforeEach**: 페이지 이동마다 `isLogin` 검사
  - 로그인 X → 로그인 페이지로
  - 로그인 O → 회원가입·로그인 페이지 막기

## 회원가입

### 회원가입 로직 구현 (1/9) — route 추가

- `SignUpView` route 관련 코드 주석 해제

```javascript
// router/index.js

import SignUpView from '@/views/SignUpView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...,
    {
      path: '/signup',
      name: 'SignUpView',
      component: SignUpView
    },
  ]
})
export default router
```

### 회원가입 로직 구현 (2/9) — RouterLink 추가

- App 컴포넌트에 `SignUpView` 컴포넌트로 이동하는 `RouterLink` 작성

```html
<!-- App.vue -->

<template>
  <header>
    <nav>
      <RouterLink :to="{ name: 'ArticleView' }">Articles</RouterLink> |
      <RouterLink :to="{ name: 'SignUpView' }">SignUpPage</RouterLink>
    </nav>
  </header>
  <RouterView />
</template>
```

### 회원가입 로직 구현 (3/9 ~ 5/9) — form과 반응형 변수

- 회원가입 form 확인 후, 사용자 입력 데이터와 바인딩 될 반응형 변수 작성

```html
<!-- views/SignUpView.vue -->

<template>
  <div>
    <h1>SignUp Page</h1>
    <form>
      <label for="username">username: </label>
      <input type="text" id="username" v-model.trim="username"><br>

      <label for="password1">password: </label>
      <input type="password" id="password1" v-model.trim="password1"><br>

      <label for="password2">password confirmation: </label>
      <input type="password" id="password2" v-model.trim="password2"><br>

      <input type="submit" value="signup">
    </form>
  </div>
</template>
```

```javascript
// views/SignUpView.vue

import { ref } from 'vue'

const username = ref(null)
const password1 = ref(null)
const password2 = ref(null)
```

- `http://localhost:5173/signup`에서 SignUpView 컴포넌트 출력 확인

### 회원가입 로직 구현 (6/9) — store에 signUp 함수 준비

- 회원가입 요청을 보내기 위한 `signUp` 함수가 해야 할 일
  1. 사용자 입력 데이터를 받아
  2. 서버로 회원가입 요청을 보냄

```javascript
// stores/accounts.js

export const useAccountStore = defineStore('account', () => {
  const API_URL = 'http://127.0.0.1:8000'
  const signUp = function () {
  }
  return { signUp }
}, { persist: true })
```

> ※ `API_URL`: 요청을 보낼 Django 서버 주소 (articles store와 같은 값)

### 회원가입 로직 구현 (7/9) — 컴포넌트에서 store 함수 호출

- 컴포넌트에 사용자 입력 데이터를 저장 후 store의 `signUp` 함수를 호출하는 함수 작성

```javascript
// views/SignUpView.vue

import { useAccountStore } from '@/stores/accounts'

const accountStore = useAccountStore()

const signUp = function () {
  const payload = {
    username: username.value,
    password1: password1.value,
    password2: password2.value,
  }
  accountStore.signUp(payload)
}
```

```html
<!-- views/SignUpView.vue -->

<template>
  <div>
    <h1>SignUp Page</h1>
    <form @submit.prevent="signUp">
      ...
    </form>
  </div>
</template>
```

### 회원가입 로직 구현 (8/9) — 실제 회원가입 요청

- 실제 회원가입 요청을 보내는 store의 `signUp` 함수 작성

```javascript
// stores/accounts.js

const signUp = function (payload) {
  const username = payload.username
  const password1 = payload.password1
  const password2 = payload.password2
  // const { username, password1, password2 } = payload

  axios({
    method: 'post',
    url: `${API_URL}/accounts/signup/`,
    data: {
      username, password1, password2
    }
  })
    .then(res => {
      console.log('회원가입이 완료되었습니다.')
    })
    .catch(err => console.log(err))
}
```

### 회원가입 로직 구현 (9/9) — 결과 확인

- 회원가입 테스트 후 콘솔에 `회원가입이 완료되었습니다.` 출력 확인
- Django DB의 `accounts_user` 테이블에 새 사용자(test1)가 생성된 것 확인

::: code SignUpView

## 로그인

### 로그인 로직 구현 (1/9) — route 추가

- `LogInView` route 관련 코드 주석 해제

```javascript
// router/index.js

import LogInView from '@/views/LogInView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...,
    {
      path: '/login',
      name: 'LogInView',
      component: LogInView
    }
  ]
})
```

### 로그인 로직 구현 (2/9) — RouterLink 추가

```html
<!-- App.vue -->

<template>
  <header>
    <nav>
      <RouterLink :to="{ name: 'ArticleView' }">Articles</RouterLink> |
      <RouterLink :to="{ name: 'SignUpView' }">SignUpPage</RouterLink> |
      <RouterLink :to="{ name: 'LogInView' }">LogInPage</RouterLink>
    </nav>
  </header>
  <RouterView />
</template>
```

### 로그인 로직 구현 (3/9 ~ 5/9) — form과 반응형 변수

```html
<!-- views/LogInView.vue -->

<template>
  <div>
    <h1>LogIn Page</h1>
    <form>
      <label for="username">username: </label>
      <input type="text" id="username" v-model.trim="username"><br>

      <label for="password">password:</label>
      <input type="password" id="password" v-model.trim="password"><br>

      <input type="submit" value="LogIn">
    </form>
  </div>
</template>
```

```javascript
// views/LogInView.vue

import { ref } from 'vue'

const username = ref(null)
const password = ref(null)
```

- `http://localhost:5173/login`에서 LogInView 컴포넌트 출력 확인

### 로그인 로직 구현 (6/9) — store에 logIn 함수 준비

- 로그인 요청을 보내기 위한 `logIn` 함수가 해야 할 일
  1. 사용자 입력 데이터를 받아
  2. 서버로 로그인 요청 및 응답 받은 **토큰 저장**

```javascript
// stores/accounts.js

export const useAccountStore = defineStore('account', () => {
  ...,
  const logIn = function () {
  }

  return { signUp, logIn }
}, { persist: true })
```

### 로그인 로직 구현 (7/9) — 컴포넌트에서 store 함수 호출

```javascript
// views/LogInView.vue

import { useAccountStore } from '@/stores/accounts.js'

const accountStore = useAccountStore()

const logIn = function () {
  const payload = {
    username: username.value,
    password: password.value
  }
  accountStore.logIn(payload)
}
```

```html
<!-- views/LogInView.vue -->

<template>
  <div>
    <h1>LogIn Page</h1>
    <form @submit.prevent="logIn">
      ...
    </form>
  </div>
</template>
```

### 로그인 로직 구현 (8/9) — 실제 로그인 요청

```javascript
// stores/accounts.js

const logIn = function (payload) {
  const username = payload.username
  const password = payload.password

  axios({
    method: 'post',
    url: `${API_URL}/accounts/login/`,
    data: {
      username, password
    }
  })
    .then(res => {
      console.log('로그인이 완료되었습니다.')
      console.log(res.data)
    })
    .catch(err => console.log(err))
}
```

### 로그인 로직 구현 (9/9) — 응답의 Token 확인

- 로그인 후 응답 객체 안에 Django가 발급한 Token이 함께 온 것을 확인

```text
로그인이 완료되었습니다.
{key: 'ac236257ef92b6c6a42afea1b57b81e130a751f9'}
```

- ➤ 이제 **Token을 store에 저장**하여 **인증이 필요한 요청마다 함께 보내기**

::: code LogInView

## 요청과 토큰

### 토큰 저장 로직 구현 (1/3) — token 선언 및 저장

- 반응형 변수 `token` 선언 및 토큰 저장

```javascript
// stores/accounts.js

export const useAccountStore = defineStore('account', () => {
  const token = ref(null)

  const logIn = function (payload) {
    ...
      .then(res => {
        token.value = res.data.key
      })
      .catch(err => console.log(err))
  }
  return { signUp, logIn, token }
}, { persist: true })
```

### 토큰 저장 로직 구현 (2/3) — store에 저장된 토큰 확인

- 다시 로그인 요청 후 Vue DevTools의 Pinia 탭에서 `account` store의 `token` 값 확인

### 토큰 저장 로직 구현 (3/3) — 로그인 후 메인 페이지로 이동

```javascript
// stores/accounts.js

import { useRouter } from 'vue-router'

export const useAccountStore = defineStore('account', () => {
  const router = useRouter()

  const logIn = function (payload) {
    ...
      .then(res => {
        token.value = res.data.key
        router.push({ name: 'ArticleView' })
      })
      .catch(err => console.log(err))
  }
})
```

::: tip store 안에서 useRouter()
store 안에서도 `useRouter()`를 사용할 수 있습니다. Pinia store도 앱 안에서 만들어지기 때문입니다.
:::

### 토큰이 필요한 요청

1. 게시글 전체 목록 조회 시
2. 게시글 작성 시

::: note 상세 조회는 토큰이 필요 없음
게시글 상세 조회(`article_detail`)에는 권한 설정이 없어 토큰 없이도 조회됩니다(AllowAny).
➤ 토큰이 필요한지는 **Django view의 권한 설정**이 결정합니다.
:::

### 게시글 전체 목록 조회 with token

- 게시글 전체 목록 조회 요청 함수(`getArticles`)에 token 추가 후 게시글 전체 목록 조회하기

```javascript
// stores/articles.js

import { useAccountStore } from './accounts'

export const useArticleStore = defineStore('article', () => {
  const accountStore = useAccountStore()

  const getArticles = function () {
    axios({
      method: 'get',
      url: `${API_URL}/api/v1/articles/`,
      headers: {
        Authorization: `Token ${accountStore.token}`
      }
    })
    ...
```

::: code src/stores/articles.js

### 게시글 생성 with token

- 게시글 생성 요청 함수(`createArticle`)에 token 추가 후 게시글 생성하기

```javascript
// views/CreateView.vue

import { useAccountStore } from '@/stores/accounts'

const accountStore = useAccountStore()

const createArticle = function () {
  axios({
    method: 'post',
    url: `${store.API_URL}/api/v1/articles/`,
    data: {
      ...
    },
    headers: {
      Authorization: `Token ${accountStore.token}`
    }
  })
  ...
```

::: code CreateView

## 인증 여부 확인

### 사용자의 인증(로그인) 여부에 따른 추가 기능 구현

1. 인증되지 않은 사용자 ➤ 메인 페이지 접근 제한
2. 인증된 사용자 ➤ 회원가입 및 로그인 페이지에 접근 제한

### 인증 상태 여부를 나타낼 속성 값 지정

- token 소유 여부에 따라 로그인 상태를 나타낼 `isLogin` 변수 작성
- 그리고 `computed`를 활용해 token 값이 변경될 때만 이 상태를 다시 계산하도록 함

**computed** — 원본 데이터가 바뀔 때만, 값을 알아서 다시 계산하는 ref

```javascript
// stores/accounts.js

import { ref, computed } from 'vue'

export const useAccountStore = defineStore('account', () => {
  ...
  const isLogin = computed(() => {
    return token.value ? true : false
  })

  return { signUp, logIn, token, isLogin }
}, { persist: true })
```

::: note isLogin은 token이 '있는지'만 확인
서버에서 무효가 된 토큰(DB 초기화 등)이어도 `isLogin`은 true입니다. 이때 요청은 401이 응답됩니다.
:::

### 1. 인증되지 않은 사용자는 메인 페이지 접근 제한 (1/2)

- 전역 내비게이션 가드 `beforeEach`를 활용하여, 인증되지 않은 사용자가 보호된 페이지(예: 메인 페이지)로 이동하려 할 때 로그인 페이지로 Redirect

**beforeEach** — 모든 페이지 이동 직전에 수행

```javascript
// router/index.js

import { useAccountStore } from '@/stores/accounts'

const router = createRouter({ ... })

router.beforeEach((to) => {
  const accountStore = useAccountStore()

  if (to.name === 'ArticleView' && !accountStore.isLogin) {
    window.alert('로그인이 필요합니다.')
    return { name: 'LogInView' }
  }
})
export default router
```

### 1. 인증되지 않은 사용자는 메인 페이지 접근 제한 (2/2)

- 브라우저 **local storage**에서 token을 삭제 후 메인 페이지 접속 시도 → `로그인이 필요합니다.` 알림 확인
- 개발자 도구 → Application → Local storage → `http://localhost:5173`의 `account` 항목에 token이 저장되어 있음

**local storage** — 브라우저를 껐다 켜도, 데이터가 사라지지 않는 저장 공간

::: tip Local Storage 보안
- Local Storage는 같은 사이트의 JavaScript가 모두 읽을 수 있습니다 → 다른 사람 PC에서는 반드시 로그아웃
- 실제 서비스는 `HttpOnly` 쿠키 등 더 안전한 저장 방법도 함께 검토합니다.
:::

### 2. 인증된 사용자는 회원가입과 로그인 페이지에 접근 제한 (1/2)

- 다른 주소에서 회원가입 또는 로그인 페이지로 이동 시 이미 인증된 사용자라면 메인 페이지로 이동시키기

```javascript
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

export default router
```

### 2. 인증된 사용자는 회원가입과 로그인 페이지에 접근 제한 (2/2)

- 로그인 후 회원가입, 로그인 페이지 접속 시도 → `이미 로그인 되어 있습니다.` 알림 확인

::: tip 가드는 작성한 페이지만 검사
- 가드는 `to.name`에 작성한 페이지만 검사합니다 → 로그인하지 않고 `/create`로 들어가면 페이지는 열리고 작성 시 401
- 로그인이 필요한 페이지(CreateView 등)가 늘어나면 조건에 함께 추가합니다.
:::

::: code src/router/index.js

## User Customize

### User Customize

- dj-rest-auth를 활용한 회원가입 시 User Model Customize 해보기

### 사전 준비

- **DB 초기화 없이 진행**
  - `age`는 비워 둘 수 있는 필드(`null=True`) → 기존 DB에 makemigrations, migrate로 추가
  - DB를 지우면 브라우저에 남은 token도 무효 → 로그인 페이지에 들어갈 수 없는 상태가 됨

### 1. User Model에 필드 추가 (1/2)

- 사용자의 나이 정보를 저장할 `PositiveIntegerField` 주석 해제

**PositiveIntegerField** — 음수가 될 수 없는 숫자가 저장되는 필드

```python
# accounts/models.py

from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.
class User(AbstractUser):
    pass
    age = models.PositiveIntegerField(null=True, blank=True)
```

> ※ 스켈레톤의 age 필드 주석만 해제 (`pass`는 그대로 두어도 됨)

### 1. User Model에 필드 추가 (2/2)

- makemigrations, migrate 작업 진행 후 `accounts_user` 테이블에 `age` 필드 추가 확인

```bash
$ python manage.py makemigrations
Migrations for 'accounts':
  accounts\migrations\0002_user_age.py
    + Add field age to user

$ python manage.py migrate
```

::: code accounts/models.py

### 2. Vue 회원 가입 기능 수정 (1/2)

- age 입력을 위한 input과 변수 및 payload data 수정

**payload data** — 헤더, 메타데이터를 제외한 전송의 목적이 되는 데이터

```html
<!-- views/SignUpView.vue -->

<template>
  <div>
    <h1>Sign Up Page</h1>
    <form @submit.prevent="signUp">
      ...
      <label for="age">age: </label>
      <input type="number" id="age" v-model.number="age"><br>

      <input type="submit" value="signup">
    </form>
  </div>
</template>

<script setup>
...
const age = ref(0)
...
const signUp = function () {
  const payload = {
    ...,
    age: age.value
  }
  accountStore.signUp(payload)
}
</script>
```

### 2. Vue 회원 가입 기능 수정 (2/2)

- `signUp` 함수에 age 정보 추가

```javascript
// stores/accounts.js

const signUp = function (payload) {
  ...
  const age = payload.age
  // const { username, password1, password2, age } = payload

  axios({
    method: 'post',
    url: `${API_URL}/accounts/signup/`,
    data: {
      username, password1, password2, age
    }
  })
  ...
}
```

### 회원 가입 성공? (1/2)

- 회원가입 요청 후 콘솔에 `회원가입이 완료되었습니다.` 출력 확인

### 회원 가입 성공? (2/2)

- 요청 보낸 유저 명으로 잘 생성되었으나, **age 정보는 누락**되었음 (DB에 `NULL`)

::: warn RegisterSerializer는 모르는 필드를 버림
RegisterSerializer는 자신이 모르는 필드(`age`)를 에러 없이 버립니다.
➤ 저장하려면 Serializer에 age를 알려 줘야 합니다.
:::

### RegisterSerializer

- dj-rest-auth의 `RegisterSerializer`의 field 정보 확인
- `username`, `email`, `password1`, `password2` 필드만 정의되어 있음

```python
class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField(
        max_length=get_username_max_length(),
        min_length=allauth_account_settings.USERNAME_MIN_LENGTH,
        required=_signup_field_required('username'),
    )
    email = serializers.EmailField(required=_signup_field_required('email'))
    password1 = serializers.CharField(write_only=True)
    password2 = serializers.CharField(write_only=True)
```

- 출처: https://github.com/iMerica/dj-rest-auth/blob/7.2.0/dj_rest_auth/registration/serializers.py#L233

## Customize RegisterSerializer

### 회원 가입 기능 수정 (1/3) — CustomRegisterSerializer

- `CustomRegisterSerializer` 주석 해제 (RegisterSerializer 상속)
- `age` 필드 추가 (필요하다면, `first_name` 등 기본 제공 필드 추가 가능)

```python
# accounts/serializers.py

from dj_rest_auth.registration.serializers import RegisterSerializer
from rest_framework import serializers


class CustomRegisterSerializer(RegisterSerializer):
    age = serializers.IntegerField(min_value=0)
```

::: note min_value=0
음수 age는 Serializer에서 **400**으로 거절됩니다.
(없으면 DB의 PositiveIntegerField 제약에서 막혀 **500** 에러)
:::

### 회원 가입 기능 수정 (2/3) — save 오버라이드

- save 함수를 오버라이드하여, 기본 정보 저장 후 추가 필드(age)도 저장

```python
# 참고: dj-rest-auth의 RegisterSerializer.save()
def save(self, request):
    adapter = get_adapter()
    user = adapter.new_user(request)
    self.cleaned_data = self.get_cleaned_data()
    user = adapter.save_user(request, user, self, commit=False)
    if "password1" in self.cleaned_data:
        try:
            adapter.clean_password(self.cleaned_data['password1'], user=user)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(
                detail=serializers.as_serializer_error(exc)
            )
    user.save()
    self.custom_signup(request, user)
    setup_user_email(request, user, [])
    return user
```

```python
# accounts/serializers.py

from dj_rest_auth.registration.serializers import RegisterSerializer
from rest_framework import serializers

class CustomRegisterSerializer(RegisterSerializer):
    age = serializers.IntegerField(min_value=0)

    def save(self, request):
        user = super().save(request)
        user.age = self.validated_data.get('age')
        user.save()
        return user
```

::: key 왜 save를 오버라이드할까?
dj-rest-auth의 save는 username, email, password만 저장합니다.
➤ `super().save()`로 기본 저장을 마친 뒤 age를 넣고 다시 저장합니다.
:::

::: code accounts/serializers.py

### 회원 가입 기능 수정 (3/3) — settings.py 설정

- dj-rest-auth가 `CustomRegisterSerializer`를 사용하도록 `settings.py`에 설정
- `REST_AUTH` 주석 해제

```python
# my_api/settings.py

REST_AUTH = {
    'REGISTER_SERIALIZER': 'accounts.serializers.CustomRegisterSerializer',
}
```

::: code my_api/settings.py

### 회원 가입 요청 및 결과 확인

- 이전과 달리 정상적으로 age 정보가 기입된 것을 확인 (test3 → age 20)

## 참고: 로그아웃

### 로그아웃 구현 (1/2) — logOut 작성

- 로그아웃도 토큰을 헤더에 담아 보내야 서버가 그 토큰을 삭제 (헤더가 없으면 200이 응답와도 DB에 토큰이 남음)

```javascript
// stores/accounts.js
import { useRouter } from 'vue-router'

export const useAccountStore = defineStore('account', () => {
  const router = useRouter()
  const logOut = function () {
    axios({
      method: 'post',
      url: `${API_URL}/accounts/logout/`,
      headers: {
        Authorization: `Token ${token.value}`
      }
    })
      .then(res => {
        token.value = null
        router.push({ name: 'LogInView' })
      })
      .catch(err => {
        // 이미 무효가 된 토큰(401)이어도 Vue의 로그아웃은 진행
        console.log(err)
        token.value = null
        router.push({ name: 'LogInView' })
      })
  }
  return { signUp, logIn, token, isLogin, logOut }
}, { persist: true })
```

::: note catch에서도 token을 비우는 이유
이미 무효가 된 토큰(401)이어도 catch에서 token을 비우고 로그인 페이지로 이동하므로, 로그아웃이 막히지 않습니다.
:::

### 로그아웃 구현 (2/2) — App 컴포넌트에 form 작성

```html
<!-- App.vue -->

<nav>
  ...
  <form @submit.prevent="logOut">
    <input type="submit" value="Logout">
  </form>
</nav>
```

```javascript
// App.vue

import { useAccountStore } from '@/stores/accounts'

const accountStore = useAccountStore()
const logOut = function () {
  accountStore.logOut()
}
```

::: code src/App.vue

::: code src/stores/accounts.js

::: note 강의 코드와 함수 이름
강의안은 `signUp` / `logIn` / `logOut`으로, 저장소의 강의 코드(`10_Vue_with_DRF`)는 `signup` / `login` / `logout`으로 작성되어 있습니다. 동작은 같습니다.
:::

## 참고: 기타 기능 구현

### 자연스러운 흐름을 위한 기타 기능 구현

- 회원가입 성공 후 자동으로 로그인까지 진행하기

```javascript
// stores/accounts.js

const signUp = function (payload) {
  ...
    .then(res => {
      const password = password1
      logIn({ username, password })
    })
    .catch(err => console.log(err))
}
```

## 참고: 환경 변수

### 환경 변수 (environment variable)

- 애플리케이션의 설정이나 동작을 제어하기 위해 사용되는 변수
- 개발, 테스트 및 프로덕션 환경에서 다르게 설정되어야 하는 설정 값이나 **민감한 정보(ex. API key)를 포함**
- 환경 변수를 사용하여 애플리케이션의 설정을 관리하면, 다양한 환경에서 일관된 동작을 유지하면서 필요에 따라 변수를 쉽게 변경할 수 있음
- **보안적인 이슈를 피하고**, 애플리케이션을 다양한 환경에 대응하기 쉽게 만들어 줌

### Vite에서 환경 변수를 사용하는 법

- 프로젝트 루트(`vue-project/`)에 `.env.local` 파일 생성 및 API 변수 작성
- 주의사항
  - 변수명은 반드시 `VITE_` 접두어를 작성해야 함
  - 변수명과 값은 `=`로 연결 (`VITE_API_URL=http://...`, 공백 없이 쓰는 것이 관례)

```text
# .env.local
VITE_TMDB_API_KEY=eyJhfiwnfdk202f...
```

```javascript
const API_KEY = import.meta.env.VITE_TMDB_API_KEY
```

- 참고: https://vite.dev/guide/env-and-mode.html

### 환경 변수 노출 범위

- `VITE_` 변수만 클라이언트 코드에 포함 → 빌드 결과에서 누구나 확인 가능

| 단계 | 내용 |
|---|---|
| `.env.local` | `VITE_API_URL=http://127.0.0.1:8000`<br>`SECRET_KEY=abc123` |
| Vite (`npm run dev` / `build`) | `VITE_`로 시작하는 변수만 `import.meta.env`에 넣음 → `SECRET_KEY`는 **제외** |
| 브라우저 (번들에 포함) | 빌드된 JS 안에 값이 **그대로** 들어감 → 개발자도구로 누구나 확인 가능 |

::: warn VITE_ 변수는 공개되는 값
- `VITE_` 변수는 빌드된 JavaScript에 그대로 들어가 브라우저에서 누구나 볼 수 있습니다.
- ➤ 공개돼도 되는 값만 작성 (API 주소, 공개용 키)
- ➤ 비밀 키는 서버(Django)의 환경 변수로 관리
:::

## 참고: Vue 참고 자료

### Vue 프로젝트 진행 시 유용한 자료

- **Awesome Vue.js**
  - Vue와 관련하여 엄선된 유용한 자료를 아카이빙 및 관리하는 프로젝트
  - https://github.com/vuejs/awesome-vue
  - https://next.awesome-vue.js.org/
- **Vuetify**
  - Vue를 위한 UI 라이브러리 (ex. 'Bootstrap')
  - https://vuetifyjs.com/en/

## 참고: 설치한 라이브러리 정리

| 라이브러리 | 설명 |
|---|---|
| pinia-plugin-persistedstate | Pinia의 상태를 브라우저의 localStorage에 자동으로 저장해주는 플러그인 |
| axios | Vue가 Django 서버와 데이터를 주고받기 위해 사용하는 HTTP 통신 라이브러리 |
| djangorestframework | Django로 REST API를 구축하기 위한 핵심 프레임워크 |
| django-cors-headers | CORS(교차 출처 리소스 공유) 헤더를 처리해주는 라이브러리 |
| dj-rest-auth | Django의 기본 인증 시스템을 기반으로 로그인, 로그아웃, 비밀번호 변경 등의 기능을 API 엔드포인트로 제공 |
| 'dj-rest-auth[with-social]' | 기본 dj-rest-auth 기능에 더해 API를 구현하는 데 필요한 django-allauth 라이브러리를 함께 설치 |

## 실습

| 인증 - Vue |
|---|
| 2783. Vue3와 DRF 연동하기 - 인증 시스템 1 |
| 2786. 개인 블로그 만들기 - 회원 가입 / 로그인 |
| 3115. TODO 애플리케이션 만들기 - 회원 가입 및 로그인 페이지 구현 |
| 3116. TODO 애플리케이션 만들기 - pinia를 활용한 인증 기능 수정 |

## 확인 문제

각 문제에 올바른 답안을 생각해봅시다.

1. 로그인 성공 후, DRF가 보내준 토큰을 저장하는 곳은?
   a) 로컬 변수  b) Pinia store의 state  c) 브라우저 쿠키  d) 컴포넌트 props
2. 인증이 필요한 요청 시, 토큰을 보내는 방법은?
   a) URL 파라미터에 포함  b) Axios 요청 data에 포함  c) Axios 요청 headers에 포함  d) Pinia getters에 포함
3. Pinia store에서 로그인 여부를 판단하는 가장 좋은 방법은?
   a) ref를 사용한 변수  b) computed를 사용한 속성  c) watch를 사용한 감시자  d) actions에 함수 작성
4. 로그인 여부에 따라 페이지 접근을 제어하는 기능은?
   a) Props와 Emit  b) 라이프사이클 훅  c) 내비게이션 가드  d) v-if 디렉티브
5. DRF User 모델에 새 필드를 추가한 후 해야 할 일은?
   a) npm install  b) makemigrations & migrate  c) collectstatic  d) createsuperuser
6. 회원가입 시 추가된 필드를 처리하기 위해 수정할 것은?
   a) User 모델  b) dj-rest-auth의 RegisterSerializer  c) settings.py의 AUTH_USER_MODEL  d) urls.py의 회원가입 경로
7. Vite 프로젝트에서 환경 변수 이름에 필요한 접두사는? <span class="badge ref-tag" title="이 문항은 교재의 참고 챕터 내용입니다 (시험 범위 예외)">참고 챕터</span>
   a) VUE_APP_  b) VITE_  c) APP_  d) ENV_
8. DRF가 커스텀 Serializer를 사용하게 하는 설정은?
   a) SERIALIZER_CLASSES  b) CUSTOM_SERIALIZERS  c) REST_FRAMEWORK  d) REST_AUTH
9. 로그아웃 시 Vue에서 가장 중요한 처리 로직은? <span class="badge ref-tag" title="이 문항은 교재의 참고 챕터 내용입니다 (시험 범위 예외)">참고 챕터</span>
   a) Pinia store의 토큰을 null로 변경  b) DRF에 로그아웃 요청만 보내기  c) 브라우저 쿠키 삭제  d) 페이지를 새로고침
10. 회원가입 성공 후 바로 로그인 시키는 방법은? <span class="badge ref-tag" title="이 문항은 교재의 참고 챕터 내용입니다 (시험 범위 예외)">참고 챕터</span>
    a) 회원가입 응답의 username을 저장한다.  b) 로그인 페이지로 이동시킨다.  c) 회원가입 액션에서 로그인 액션을 호출한다.  d) localStorage에 직접 토큰을 저장한다.

<details><summary>정답 및 해설</summary>

**1.** b) Pinia store의 state **2.** c) Axios 요청 headers에 포함 **3.** b) computed를 사용한 속성 **4.** c) 내비게이션 가드 **5.** b) makemigrations & migrate **6.** b) dj-rest-auth의 RegisterSerializer **7.** b) VITE_ **8.** d) REST_AUTH **9.** a) Pinia store의 토큰을 null로 변경 **10.** c) 회원가입 액션에서 로그인 액션을 호출한다.

1. 여러 컴포넌트에서 공유하고 상태를 유지하기 위해 Pinia 중앙 저장소에 토큰을 저장합니다.
2. Authorization 헤더에 `Token "key"` 형식으로 토큰을 담아 서버에 전송해야 합니다.
3. 토큰의 존재 여부에 따라 로그인 상태를 계산하는 computed 속성을 만드는 것이 효율적입니다.
4. Vue Router의 beforeEach 같은 내비게이션 가드를 사용하여 페이지 접근 권한을 제어합니다.
5. 모델의 변경 사항을 데이터베이스 스키마에 반영하기 위해 마이그레이션을 진행해야 합니다.
6. 기본 RegisterSerializer를 상속받아, 추가된 필드를 처리하도록 커스터마이징해야 합니다.
7. Vite는 보안을 위해 `VITE_` 접두사가 붙은 환경 변수만 클라이언트 측 코드에 노출합니다.
8. settings.py의 REST_AUTH 딕셔너리에서 REGISTER_SERIALIZER를 지정합니다.
9. DRF 로그아웃 요청 후, 클라이언트의 로그인 상태를 관리하는 Pinia의 토큰을 반드시 제거해야 합니다.
10. 회원가입 성공 후, 해당 정보로 로그인 액션을 호출하여 토큰을 발급받는 것이 일반적입니다.

</details>

## 활동 정리

### 핵심 키워드

| 개념 | 설명 | 예시 |
|---|---|---|
| 토큰 인증 | 발급된 토큰으로 사용자를 인증 | `Authorization: Token <key>` |
| dj-rest-auth | DRF 인증 기능 제공 라이브러리 | 회원가입, 로그인 API 제공 |
| Pinia에 토큰 저장 | 로그인 성공 시 응답 토큰을 저장 | `token.value = res.data.key` |
| 인증된 요청 | 요청 헤더에 토큰을 포함하여 전송 | `headers: { Authorization }` |
| 내비게이션 가드 | 인증 여부에 따라 페이지 접근 제어 | `router.beforeEach((to, from) => {})` |

### 오늘 공부한 내용 요약 및 정리

- **DRF 인증과 Vue 연동**
  - DRF 서버의 토큰 기반 인증 시스템을 Vue 애플리케이션과 연동하여 회원가입, 로그인, 로그아웃 기능을 구현
  - 회원가입
    - Vue에서 회원가입 폼을 만들고 v-model로 사용자 입력 받기
    - 폼을 제출하면 Pinia의 signUp 액션을 호출
    - signUp 액션은 axios를 사용해 DRF의 회원가입 API(`/accounts/signup/`)로 POST 요청 보내기
  - 로그인 및 토큰 관리
    - Vue에서 로그인 폼을 만들고 v-model로 사용자 입력을 받기
    - 폼을 제출하면 Pinia의 logIn 액션을 호출
    - logIn 액션은 axios를 사용해 DRF의 로그인 API(`/accounts/login/`)로 POST 요청을 보내기
    - 요청이 성공하면 DRF 서버는 응답으로 인증 토큰(Token)을 보내주고, Pinia state에 token을 저장하여 로그인 상태를 유지
  - 인증된 요청 보내기
    - 게시글 조회처럼 인증이 필요한 API를 요청할 때는, Pinia에 저장된 토큰을 axios 요청 헤더에 포함하기
    - 헤더 형식은 ``headers: { 'Authorization': `Token ${token}` }``와 같이 구성
- **인증 여부에 따른 접근 제어**
  - 로그인 상태 확인
    - Pinia store에 token의 존재 여부에 따라 true 또는 false를 반환하는 computed 속성(isLogin)을 만들어 로그인 상태를 쉽게 확인
  - 내비게이션 가드 활용
    - Vue Router의 전역 가드(beforeEach)를 사용하여 페이지 접근을 제어
    - 로그인이 필요한 페이지에 비로그인 사용자가 접근하면 로그인 페이지로 리다이렉트
    - 로그인된 사용자가 회원가입이나 로그인 페이지에 접근하면 메인 페이지로 리다이렉트
- **DRF User 모델 커스터마이징**
  - dj-rest-auth의 기본 회원가입 기능에 age와 같은 추가 필드를 포함시키기 위해 Serializer를 커스터마이징
  - Django 모델 수정
    - `accounts/models.py`의 User 모델에 age 필드를 추가하고 makemigrations 및 migrate를 실행
  - 커스텀 Serializer 생성
    - dj-rest-auth의 RegisterSerializer를 상속받는 CustomRegisterSerializer를 생성하고, age 필드를 추가
    - save 메서드를 오버라이딩하여 age 데이터를 저장하도록 수정
  - Django 설정
    - settings.py에서 dj-rest-auth가 이 커스텀 Serializer를 사용하도록 REST_AUTH 설정을 추가
  - Vue 폼 수정
    - Vue의 회원가입 폼에도 age를 입력받는 `<input>` 필드를 추가

### 처음 질문으로 돌아가기

**지난 시간, DRF에 권한 설정을 추가하자 게시글 조회가 401 Unauthorized 오류와 함께 막혔습니다. 어떻게 해결할 수 있을까요?**

- 인증 과정 중에서 프론트엔드(Vue)의 역할을 알아봤습니다.
- 로그인을 통해 DRF로부터 토큰을 발급받아 Pinia에 저장했고, 이후 모든 요청 헤더에 토큰을 담아 보내면서 권한 문제를 해결했습니다.

```javascript
// 1. 로그인 요청 후, 응답받은 토큰을 state에 저장합니다.
export const useAccountStore = defineStore('account', () => {
  const token = ref(null)
  const logIn = function (payload) {
    ...
      .then(res => {
        token.value = res.data.key
      })
      .catch(err => console.log(err))
  }
  return { signUp, logIn, token }
}, { persist: true })
```

```javascript
// 2. 인증이 필요한 요청 시, 저장된 토큰을 헤더에 담아 보냅니다.
axios({
  method: 'get',
  url: API_URL,
  headers: {
    Authorization: `Token ${accountStore.token}`
  }
})
```
