## 학습 시작 & 학습 목표

> **'게시글 목록 보기' 버튼을 클릭하면, 데이터는 어떤 과정을 거쳐 화면에 나타날까요?**

1. Vue에서 시작해 `______`를 통해 DRF 서버로 전달됩니다.
2. 이때 `______`라는 보안 확인 절차를 거칩니다.
3. DRF는 요청받은 데이터를 처리 후 `______` 형태로 응답합니다.
4. `______`가 응답받은 데이터를 중앙 저장소(store)에 저장하고, 컴포넌트는 이 데이터를 화면에 렌더링합니다.

- 데이터의 전체 과정을 직접 작성해보며, 서비스를 완성해 봅시다.
- 그리고 각 과정에서 필요한 기술이 어떤 건지 살펴봅니다.

### 학습 목표

- CORS 정책을 이해하고 Django 서버에 허용 출처를 설정한다.
- Pinia action 내에서 Axios로 DRF API에 데이터를 요청한다.
- Pinia store의 데이터를 컴포넌트에서 렌더링 할 수 있다.
- RouterLink를 사용해 동적 경로의 상세 페이지로 이동한다.
- `useRoute`로 ID를 얻어 DRF로부터 단일 데이터를 조회한다.
- `v-model`을 사용해 게시글 생성을 위한 form을 작성한다.
- Axios POST 요청으로 DRF 서버에 새로운 데이터를 생성한다.

### 목차

| 프로젝트 개요 | 메인 페이지 구현 | CORS Policy | 게시글 생성/조회 구현 |
|---|---|---|---|
| DRF 프로젝트 안내<br>Vue 프로젝트 안내 | 게시글 목록 출력<br>DRF와의 요청과 응답 | CORS Headers 설정 | 전체 게시글 조회<br>단일 게시글 조회<br>게시글 작성 |

## 프로젝트 개요

### 앞으로 수업에서 진행할 프로젝트

1. Vue와 DRF 간 기본적인 요청과 응답
2. Vue와 DRF에서의 인증 시스템
3. User 커스터마이징

::: note DRF (Django REST Framework)
장고(Django)로 API 서버를 쉽게 만들도록 도와주는 도구
:::

## DRF 프로젝트 안내

- 스켈레톤 프로젝트 `django-pjt` 제공
- 외부 패키지 및 라이브러리는 `requirements.txt`에 작성되어 있음
- ➤ DRF 프로젝트는 제공된 스켈레톤 코드의 **주석을 해제**하며 진행합니다.

### Skeleton code 살펴보기 (1/11) — Model

```python
# articles/models.py

class Article(models.Model):
    # user = models.ForeignKey(
    #     settings.AUTH_USER_MODEL, on_delete=models.CASCADE
    # )
    title = models.CharField(max_length=100)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
```

```python
# accounts/models.py

class User(AbstractUser):
    pass
```

### Skeleton code 살펴보기 (2/11) — URL

```python
# my_api/urls.py

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include('articles.urls')),
    # path('accounts/', include('dj_rest_auth.urls')),
    # path('accounts/signup/', include('dj_rest_auth.registration.urls')),
]
```

```python
# articles/urls.py

urlpatterns = [
    path('articles/', views.article_list),
    path('articles/<int:article_pk>/', views.article_detail),
]
```

### Skeleton code 살펴보기 (3/11) — Serializers

```python
# articles/serializers.py

class ArticleListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = ('id', 'title', 'content')


class ArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = '__all__'
        # read_only_fields = ('user',)
```

### Skeleton code 살펴보기 (4/11) — views.py의 import

```python
# articles/views.py

from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework import status

# permission Decorators
# from rest_framework.decorators import permission_classes
# from rest_framework.permissions import IsAuthenticated

from django.shortcuts import get_object_or_404, get_list_or_404

from .serializers import ArticleListSerializer, ArticleSerializer
from .models import Article
```

### Skeleton code 살펴보기 (5/11) — View 함수

```python
# articles/views.py

@api_view(['GET', 'POST'])
# @permission_classes([IsAuthenticated])
def article_list(request):
    if request.method == 'GET':
        articles = get_list_or_404(Article)
        serializer = ArticleListSerializer(articles, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = ArticleSerializer(data=request.data)
        if serializer.is_valid(raise_exception=True):
            serializer.save()
            # serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
def article_detail(request, article_pk):
    article = get_object_or_404(Article, pk=article_pk)

    if request.method == 'GET':
        serializer = ArticleSerializer(article)
        print(serializer.data)
        return Response(serializer.data)
```

::: code articles/views.py

### Skeleton code 살펴보기 (6/11) — settings.py (1/2)

```python
# my_api/settings.py

INSTALLED_APPS = [
    'articles',
    'accounts',
    'rest_framework',
    # 'rest_framework.authtoken',
    # 'dj_rest_auth',
    # 'corsheaders',
    # 'django.contrib.sites',
    # 'allauth',
    # 'allauth.account',
    # 'allauth.socialaccount',
    # 'dj_rest_auth.registration',
    'django.contrib.admin',
    'django.contrib.auth',
    ...
]

# REST_FRAMEWORK = {
#     # Authentication
#     'DEFAULT_AUTHENTICATION_CLASSES': [
#         'rest_framework.authentication.TokenAuthentication',
#     ],
#     # permission
#     'DEFAULT_PERMISSION_CLASSES': [
#         'rest_framework.permissions.AllowAny',
#     ],
# }
```

### Skeleton code 살펴보기 (7/11) — settings.py (2/2)

```python
# my_api/settings.py

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    # 'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
    # 'allauth.account.middleware.AccountMiddleware',
]

# CORS_ALLOWED_ORIGINS = [
#     'http://127.0.0.1:5173',
#     'http://localhost:5173',
# ]
```

### Skeleton code 살펴보기 (8/11) — Fixtures

- `articles/fixtures/articles.json`에 게시글 3개의 초기 데이터가 들어 있음

```json
[
  {
    "model": "articles.article",
    "pk": 1,
    "fields": {
      "title": "title",
      "content": "content",
      "created_at": "2023-07-04T08:21:53.976Z",
      "updated_at": "2023-07-04T08:21:53.976Z"
    }
  },
  ...
]
```

### Skeleton code 살펴보기 (9/11 ~ 11/11) — 실행 준비

```bash
# 가상 환경 생성 및 활성화
$ python -m venv venv
$ source venv/Scripts/activate

# 패키지 설치
$ pip install -r requirements.txt

# Migration 진행
$ python manage.py makemigrations
$ python manage.py migrate

# Fixtures 데이터 로드
$ python manage.py loaddata articles.json

# 서버 실행
$ python manage.py runserver
```

- Django 서버 실행 후 전체 게시글 조회 요청하기 (<http://127.0.0.1:8000/api/v1/articles/>)
- ➤ 브라우저 주소창(DRF 화면)과 Postman 모두에서 게시글 3개의 JSON이 정상 조회됨

## Vue 프로젝트 안내

- 스켈레톤 프로젝트 `vue-pjt` 제공
- create-vue로 생성할 때 **Router, Pinia**를 선택한 프로젝트
- `pinia-plugin-persistedstate`가 설치 및 등록 되어있음 (**axios는 직접 설치 필요**)
- Vue 프로젝트는 제공된 스켈레톤 코드 위에 **직접 코드를 작성**하며 진행

### Vue 컴포넌트와 프로젝트 구조

```
                        App
   ┌──────────┬──────────┼──────────┬──────────┐   ← Router
ArticleView DetailView CreateView SignUpView LogInView
   │
ArticleList
   │
ArticleListItem
```

```
src
├── components/
│   ├── ArticleList.vue
│   └── ArticleListItem.vue
├── router/
│   └── index.js
├── stores/
│   └── articles.js
├── views/
│   ├── ArticleView.vue
│   ├── CreateView.vue
│   ├── DetailView.vue
│   ├── LogInView.vue
│   └── SignUpView.vue
├── App.vue
└── main.js
```

### Skeleton code 살펴보기 (1/8) — App 컴포넌트

```vue
<!-- App.vue -->
<template>
  <header>
    <nav>
    </nav>
  </header>
  <RouterView />
</template>

<script setup>
import { RouterView } from 'vue-router'
</script>

<style scoped>
</style>
```

### Skeleton code 살펴보기 (2/8 ~ 4/8) — 컴포넌트

- route에 등록된 컴포넌트(Article, Create, Detail, LogIn, SignUp)는 빈 `<template>`·`<script setup>`·`<style>`만 있음
- `ArticleList` 컴포넌트

```vue
<!-- components/ArticleList.vue -->
<template>
  <div>
    <h3>Article List</h3>
    <ArticleListItem />
  </div>
</template>

<script setup>
import ArticleListItem from '@/components/ArticleListItem.vue'
</script>
```

- `ArticleListItem` 컴포넌트도 빈 상태로 제공

### Skeleton code 살펴보기 (5/8) — router/index.js

```js
// router/index.js

import { createRouter, createWebHistory } from 'vue-router'
// import ArticleView from '@/views/ArticleView.vue'
// import DetailView from '@/views/DetailView.vue'
// import CreateView from '@/views/CreateView.vue'
// import SignUpView from '@/views/SignUpView.vue'
// import LogInView from '@/views/LogInView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: '/',
    //   name: 'ArticleView',
    //   component: ArticleView
    // },
    ...
```

### Skeleton code 살펴보기 (6/8) — store

```js
// stores/articles.js

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useArticleStore = defineStore('article', () => {
  return { }
}, { persist: true })
```

### Skeleton code 살펴보기 (7/8) — main.js

```js
// src/main.js

import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const app = createApp(App)
const pinia = createPinia()

pinia.use(piniaPluginPersistedstate)
// app.use(createPinia())
app.use(pinia)
app.use(router)

app.mount('#app')
```

### Skeleton code 살펴보기 (8/8) — 실행

```bash
$ npm install   # 패키지 설치
$ npm run dev   # 서버 실행
```

## 메인 페이지 구현

### 시작하기 전에..

- 완벽한 프로젝트를 만드는 것이 목표가 아닙니다.
- 프론트엔드와 백엔드 프레임워크 간의 요청과 응답, 그리고 그 과정에서 마주치는 새로운 개념과 문제를 해결하며 **하나의 웹 애플리케이션을 완성하는 과정**에 집중해 주세요.

## 게시글 목록 출력

### 게시글 목록 출력 (1/6)

- 게시글을 출력하는 컴포넌트를 연결하는 ArticleView의 route 관련 코드 주석 해제하기

```js
// router/index.js

import ArticleView from '@/views/ArticleView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'ArticleView',
      component: ArticleView
    },
  ]
})
```

### 게시글 목록 출력 (2/6)

- App 컴포넌트에 ArticleView 컴포넌트로 이동하는 RouterLink 작성

```vue
<!-- App.vue -->
<template>
  <header>
    <nav>
      <RouterLink :to="{ name: 'ArticleView' }">Articles</RouterLink>
    </nav>
  </header>
  <RouterView />
</template>

<script setup>
import { RouterView, RouterLink } from 'vue-router'
</script>
```

### 게시글 목록 출력 (3/6)

- 게시글 목록을 담당하는 ArticleList 컴포넌트를 ArticleView 컴포넌트에 등록하기

```vue
<!-- views/ArticleView.vue -->
<template>
  <div>
    <h1>Article Page</h1>
    <ArticleList />
  </div>
</template>

<script setup>
import ArticleList from '@/components/ArticleList.vue'
</script>
```

### 게시글 목록 출력 (4/6)

- store에 임시 데이터 articles 배열 작성하기

```js
// stores/articles.js

export const useArticleStore = defineStore('article', () => {
  const articles = ref([
    { id: 1, title: 'Article 1', content: 'Content of article 1' },
    { id: 2, title: 'Article 2', content: 'Content of article 2' }
  ])

  return { articles }
}, { persist: true })
```

### 게시글 목록 출력 (5/6)

- ArticleList 컴포넌트에서 게시글 목록 출력
- store의 articles 데이터 참조
- `v-for`를 활용하여 하위 컴포넌트에서 사용할 article 단일 객체 정보를 props로 전달

```vue
<!-- components/ArticleList.vue -->
<template>
  <div>
    <h3>Article List</h3>
    <ArticleListItem
      v-for="article in store.articles"
      :key="article.id"
      :article="article"
    />
  </div>
</template>

<script setup>
import { useArticleStore } from '@/stores/articles'
import ArticleListItem from '@/components/ArticleListItem.vue'

const store = useArticleStore()
</script>
```

### 게시글 목록 출력 (6/6)

- ArticleListItem 컴포넌트는 내려 받은 props를 정의
- 메인 페이지에서 게시글 목록 출력 확인

```vue
<!-- components/ArticleListItem.vue -->
<template>
  <div>
    <h5>{{ article.id }}</h5>
    <p>{{ article.title }}</p>
    <p>{{ article.content }}</p>
    <hr>
  </div>
</template>

<script setup>
defineProps({
  article: Object
})
</script>
```

::: code ArticleList

## DRF와의 요청과 응답

### 게시글 목록이 화면에 나타나기까지

- 이번 챕터에서 구현할 ①~⑦ 흐름 / ⑤ CORS 검사에서 막히는 이유는 CORS Policy 챕터에서 확인

| 단계 | 위치 | 하는 일 |
|---|---|---|
| ① | ArticleView | `onMounted`에서 `store.getArticles()` 호출 |
| ② | Pinia action | axios GET `/api/v1/articles/` |
| ③ | → Django | 요청 |
| ④ | Django (DRF) | ORM 조회 ➔ Serializer ➔ JSON 응답 + **CORS 헤더** |
| ⑤ | 브라우저 CORS 검사 | 허용 출처 헤더 있음 ➔ 통과 / 없음 ➔ **JS가 응답을 못 읽음** |
| ⑥ | store.articles | `articles.value = res.data` (persist ➔ Local Storage) |
| ⑦ | ArticleList / Item | `v-for` + props로 렌더링 |

### DRF로 부터 응답 데이터 받기

- 이전에 임시 데이터를 작성했던 부분을 DRF 서버에 요청하고, 데이터를 응답 받아 store에 저장 후 출력하기
- ※ 임시 articles 배열 ➔ DRF 서버로부터 받은 데이터로 저장하는 것으로 변경

### DRF와의 요청과 응답 (1/6)

- DRF 서버로의 AJAX 요청을 위한 axios 설치 및 관련 코드 작성

```bash
$ npm install axios   # Vue 서버 종료 ➔ 설치 ➔ 서버 재실행
```

```js
// stores/articles.js

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'

export const useArticleStore = defineStore('article', () => {
  const articles = ref([])
  const API_URL = 'http://127.0.0.1:8000'

  return { articles, API_URL }
}, { persist: true })
```

::: note 용어
- **Axios** : Promise 기반의 HTTP 클라이언트 라이브러리
- **Promise** : JavaScript에서 비동기 작업의 결과를 나타내는 객체
:::

### DRF와의 요청과 응답 (2/6)

- DRF 서버로 요청을 보내고 응답 데이터를 처리하는 `getArticles` 함수 작성

```js
// stores/articles.js

export const useArticleStore = defineStore('article', () => {
  const articles = ref([])
  const API_URL = 'http://127.0.0.1:8000'

  const getArticles = function () {
    axios({
      method: 'get',
      url: `${API_URL}/api/v1/articles/`
    })
      .then(res => {
        console.log(res)
        console.log(res.data)
      })
      .catch(err => console.log(err))
  }
  return { articles, API_URL, getArticles }
}, { persist: true })
```

### DRF와의 요청과 응답 (3/6)

- ArticleView 컴포넌트가 마운트 될 때 `getArticles` 함수가 실행되도록 함
- ➤ 해당 컴포넌트가 렌더링 될 때 항상 최신 게시글 목록을 불러오기 위함

```vue
<!-- views/ArticleView.vue -->
<script setup>
import { onMounted } from 'vue'
import { useArticleStore } from '@/stores/articles'
import ArticleList from '@/components/ArticleList.vue'

const store = useArticleStore()

onMounted(() => {
  store.getArticles()
})
</script>
```

### DRF와의 요청과 응답 (4/6)

- Vue와 DRF 서버를 모두 실행한 후 응답 데이터 확인
- ➤ **에러 발생**

```
Access to XMLHttpRequest at 'http://127.0.0.1:8000/api/v1/articles/' from origin
'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin'
header is present on the requested resource.
AxiosError: Network Error
GET http://127.0.0.1:8000/api/v1/articles/ net::ERR_FAILED 200 (OK)
```

### DRF와의 요청과 응답 (5/6)

- 그런데 DRF 서버 측에서는 문제 없이 응답했음 (**200 OK**)
- ➤ 서버는 응답했으나 **브라우저 측에서 거절**한 것

```
"GET /api/v1/articles/ HTTP/1.1" 200 216
```

::: note
CORS는 **브라우저 안의 JavaScript 요청에만** 적용되는 규칙 ➔ 주소창 직접 접속, Postman에는 적용되지 않아서 문제없이 조회되었음
:::

### DRF와의 요청과 응답 (6/6)

- 브라우저가 거절한 이유
- ➤ `localhost:5173`에서 `127.0.0.1:8000/api/v1/articles/`의 XMLHttpRequest에 대한 접근이 **CORS policy**에 의해 차단

### CORS 차단 흐름 정리

- 요청도 응답도 정상 — 응답을 읽지 못하게 막은 것은 **"브라우저"**

```
브라우저 (Chrome)                                        Django (DRF) 127.0.0.1:8000
┌───────────────────────────┐  ① GET /api/v1/articles/   ┌────────────────────────┐
│ Vue (axios) localhost:5173│ ─────(요청은 서버에 도착)──▶ │ 요청을 정상 처리        │
│                           │                            │ 200 OK + 게시글 JSON    │
│   보안 검사 (SOP)          │ ◀──── ② 200 OK + JSON ──── │ CORS 헤더를 붙이지 않음 │
│   "응답 헤더에              │                            │ (아직 설정 전)          │
│   Access-Control-Allow-   │                            └────────────────────────┘
│   Origin이 있나?"          │
│   없음 ➔ JS에 넘겨주지 않음 │
│ ③ 브라우저가 응답 읽기를 차단│
└───────────────────────────┘
```

::: key
그래서 해결책은 Vue가 아니라 **서버(Django)가 "읽어도 된다"는 CORS 헤더를 붙여 응답**하는 것
:::

## CORS Policy

### 웹 브라우저의 동일 출처 정책과 보안

- 기본적으로 웹 브라우저는 같은 출처의 응답만 스크립트가 읽도록 허용
- 다른 출처의 응답을 스크립트가 읽는 것은 보안상의 이유로 차단 (요청 자체는 서버에 도착함)
- 이는 **SOP(동일 출처 정책)**에 의해 다른 출처의 리소스와 상호작용 하는 것이 기본적으로 제한 됨

### SOP

**SOP (Same-origin policy)** — 동일 출처 정책

::: key
동일 출처 정책(SOP)은 '같은 출처에서만 리소스를 자유롭게 공유할 수 있다'는 웹 브라우저의 가장 기본적인 보안 규칙입니다.
이 정책은 한 출처에서 실행된 스크립트가 다른 출처의 데이터를 마음대로 읽어오지 못하도록 막아, 악의적인 사이트가 나의 개인 정보를 탈취하는 것을 방지합니다.
:::

### SOP (Same-origin policy)

- 어떤 출처(**Origin**)에서 불러온 문서나 스크립트가 다른 출처에서 가져온 리소스와 상호 작용하는 것을 제한하는 보안 방식
- ➤ "다른 곳에서 가져온 자료는 일단 못 읽게 막는다."
- ➤ 웹 애플리케이션의 도메인이 다른 도메인의 리소스에 접근하는 것을 제어하여 사용자의 개인 정보와 데이터의 보안을 보호하고, 잠재적인 보안 위협을 방지
- ➤ 잠재적으로 해로울 수 있는 문서를 분리함으로써 공격받을 수 있는 경로를 줄임

공식 문서: <https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy>

### Origin (출처) (1/2)

- URL의 **Protocol, Host, Port**를 모두 포함하여 "출처"라고 부름
- Same Origin 예시
  - 아래 **세 영역이 일치하는 경우에만** 동일 출처(Same-origin)로 인정

```
 Scheme/Protocol   Host        Port   Path
 http://           localhost   :3000  /posts/3
 └──────────── 출처(Origin) ────────┘
```

### Origin (출처) (2/2)

- `http://localhost:3000/articles/3/`을 기준으로 동일 출처 여부를 비교

| URL | 결과 | 이유 |
|---|---|---|
| `http://localhost:3000/articles/` | 성공 | Path만 다름 |
| `http://localhost:3000/comments/3/` | 성공 | Path만 다름 |
| `https://localhost:3000/articles/3/` | 실패 | Protocol 다름 |
| `http://localhost:80/articles/3/` | 실패 | Port 다름 |
| `http://yahuua:3000/articles/3/` | 실패 | Host 다름 |

### CORS Policy의 등장

- 기본적으로 웹 브라우저는 같은 출처의 응답만 스크립트가 읽도록 허용
- 다른 출처의 응답을 스크립트가 읽는 것은 보안상의 이유로 차단 (요청 자체는 서버에 도착함)
- 이는 SOP에 의해 다른 출처의 리소스와 상호작용 하는 것이 기본적으로 제한 됨
- 하지만 현대 웹 애플리케이션은 다양한 출처로부터 리소스를 요청하는 경우가 많기 때문에 CORS 정책이 필요하게 되었음
- ➤ **CORS**는 웹 서버가 리소스에 대한 서로 다른 출처 간 접근을 허용하도록 선택할 수 있는 기능을 제공

### CORS

**CORS (Cross-Origin Resource Sharing)** — 교차 출처 리소스 공유

::: key
CORS는 다른 출처의 자원 공유를 허용하기 위해 서버가 발급하는 '허가증'과 같은 정책입니다.
서버는 자신의 응답에 "이 출처에서 온 요청은 내 데이터를 읽어가도 좋아"라고 브라우저에게 알려줍니다.
이를 통해 동일 출처 정책(SOP)을 안전하게 우회하고, 서로 다른 서버간의 통신을 가능하게 만듭니다.
:::

### CORS (Cross-Origin Resource Sharing)

- 특정 출처에서 실행 중인 웹 애플리케이션이 **다른 출처의 자원에 접근할 수 있는 권한을 부여**하도록 브라우저에 알려주는 체제
- ➤ 만약 다른 출처의 리소스를 가져오기 위해서는 이를 제공하는 서버가 브라우저에게 다른 출처지만 접근해도 된다는 사실을 알려야 함
- ➤ **"CORS policy"** (교차 출처 리소스 공유 정책)

### CORS Policy (Cross-Origin Resource Sharing Policy)

- 다른 출처에서 온 리소스를 공유하는 것에 대한 정책
- **서버에서 설정**되며, 브라우저가 해당 정책을 확인하여 응답을 읽어도 되는지 여부를 결정
- ➤ 다른 출처의 리소스를 불러오려면 그 다른 출처에서 올바른 **CORS header를 포함한 응답을 반환**해야 함

공식 문서: <https://developer.mozilla.org/ko/docs/Web/HTTP/CORS>

### CORS 적용 방법

- **Server(도메인 B)**
  - HTTP Header에 `"Access-Control-Allow-Origin: 도메인A"`가 포함되면, 이제 도메인 A에서의 요청은 서버의 자원에 접근 할 수 있음
- **Browser(도메인 A)**
  - Server(도메인 B)에 등록됐기 때문에 안전하게 Server(도메인 B)의 데이터를 사용할 수 있음

```
Browser (도메인 A) ──────── 요청 ────────▶ Server (도메인 B)
Browser (도메인 A) ◀── 응답 + "HTTP Response Header"
                       (Access-Control-Allow-Origin) ── Server (도메인 B)
```

### CORS policy 정리

- 웹 애플리케이션이 다른 도메인에 있는 리소스에 안전하게 접근할 수 있도록 허용 또는 차단하는 보안 메커니즘
- 서버가 약속된 `CORS Header`를 포함하여 응답한다면, 브라우저는 해당 요청을 허용
- ➤ **서버에서 CORS Header를 만들어야 한다.**

::: note 비유
택배(응답)는 아파트(브라우저)에 도착했지만, 경비실은 "이 집에서 받아도 된다"는 서명(Access-Control-Allow-Origin)이 없으면 집(JavaScript)까지 올려 보내지 않음 ➔ 서명은 **보내는 쪽(서버)**이 붙여야 함
:::

## CORS Headers 설정

### Django에서 CORS Headers 설정하기 (1/4)

- Django에서는 **django-cors-headers** 라이브러리 활용
  - ➤ 손쉽게 응답 객체에 CORS header를 추가해주는 라이브러리
- 설치 (`requirements.txt`로 인해 사전에 설치되어 있음)

```bash
$ pip install django-cors-headers
```

공식 문서: <https://github.com/adamchainz/django-cors-headers>

### Django에서 CORS Headers 설정하기 (2/4)

- `django-cors-headers` 관련 코드 주석 해제 및 CORS를 허용할 Vue 프로젝트의 Domain 등록

```python
# settings.py

INSTALLED_APPS = [
    ...,
    'corsheaders',
    ...,
]

MIDDLEWARE = [
    ...
    'corsheaders.middleware.CorsMiddleware',
    ...
]

CORS_ALLOWED_ORIGINS = [
    'http://127.0.0.1:5173',
    'http://localhost:5173',
]
```

::: note
`CorsMiddleware`는 `CommonMiddleware`보다 위에 작성 (응답이 나가기 전에 CORS 헤더를 붙여야 하기 때문, 가능한 한 위쪽 권장)
:::

::: tip
- CORS 에러가 다시 나면 먼저 Vue 주소창의 포트 확인
- Vue 서버를 두 번 실행하면 5174 등 다른 포트로 실행됨
- ➤ 등록한 출처와 프로토콜·호스트·포트가 모두 같아야 함
:::

::: code my_api/settings.py

### Django에서 CORS Headers 설정하기 (3/4)

- 메인 페이지에서 DRF 응답 데이터 재확인
  - `console.log(res)` ➔ axios 응답 객체 전체 (`data`, `status: 200`, `headers` 등)
  - `console.log(res.data)` ➔ 게시글 배열 `[{id: 1, title: 'title', content: 'content'}, ...]`

### Django에서 CORS Headers 설정하기 (4/4)

- 응답 객체에서 `'Access-Control-Allow-Origin'` Header 확인
  - 개발자도구 - Network - Fetch/XHR ➔ `articles/` 요청 ➔ Headers ➔ Response headers
  - `Access-Control-Allow-Origin: http://localhost:5173`

## 전체 게시글 조회

### 전체 게시글 목록 저장 및 출력 (1/2)

- 응답 받은 데이터에서 각 게시글의 데이터 구성 확인 (`id`, `title`, `content`)

### 전체 게시글 목록 저장 및 출력 (2/2)

- store에 게시글 목록 데이터 저장 후 store에 저장된 게시글 목록 출력 확인
  - `pinia-plugin-persistedstate`에 의해 브라우저 Local Storage에 저장됨

```js
// stores/articles.js

export const useArticleStore = defineStore('article', () => {
  const articles = ref([])
  const API_URL = 'http://127.0.0.1:8000'

  const getArticles = function () {
    axios({
      method: 'get',
      url: `${API_URL}/api/v1/articles/`
    })
      .then(res => {
        articles.value = res.data
      })
      .catch(err => console.log(err))
  }
  return { articles, API_URL, getArticles }
}, { persist: true })
```

::: note
새로고침하면 Local Storage의 목록이 먼저 보이고, onMounted 요청이 끝나면 서버의 최신 목록으로 교체됨 (기준은 항상 서버)
:::

::: code src/stores/articles.js

## 단일 게시글 조회

### 단일 게시글 데이터 출력 (1/5)

- DetailView 관련 route 주석 해제

```js
// router/index.js

import DetailView from '@/views/DetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'ArticleView',
      component: ArticleView
    },
    {
      path: '/articles/:id',
      name: 'DetailView',
      component: DetailView
    },
    ...
  ]
})
```

### 단일 게시글 데이터 출력 (2/5)

- ArticleListItem에 DetailView 컴포넌트로 가기 위한 RouterLink 작성

```vue
<!-- components/ArticleListItem.vue -->
<template>
  <div>
    <h5>{{ article.id }}</h5>
    <p>{{ article.title }}</p>
    <p>{{ article.content }}</p>
    <RouterLink :to="{ name: 'DetailView', params: { id: article.id } }">
      [DETAIL]
    </RouterLink>
    <hr>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
...
</script>
```

### 단일 게시글 데이터 출력 (3/5)

- DetailView가 마운트 될 때, 특정 게시글을 조회하는 AJAX 요청을 보낸 후 응답 데이터 확인
  - <http://localhost:5173/articles/1/>

```js
// views/DetailView.vue

import axios from 'axios'
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useArticleStore } from '@/stores/articles'

const store = useArticleStore()
const route = useRoute()

onMounted(() => {
  axios({
    method: 'get',
    url: `${store.API_URL}/api/v1/articles/${route.params.id}/`,
  })
    .then((res) => {
      console.log(res.data)
    })
    .catch(err => console.log(err))
})
```

### 단일 게시글 데이터 출력 (4/5)

- 응답 데이터 저장 후 출력

```vue
<!-- views/DetailView.vue -->
<template>
  <div>
    <h1>Detail</h1>
    <div v-if="article">
      <p>글 번호 : {{ article.id }}</p>
      <p>제목 : {{ article.title }}</p>
      <p>내용 : {{ article.content }}</p>
      <p>작성시간 : {{ article.created_at }}</p>
      <p>수정시간 : {{ article.updated_at }}</p>
    </div>
  </div>
</template>
```

```js
// views/DetailView.vue

import axios from 'axios'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useArticleStore } from '@/stores/articles'

const store = useArticleStore()
const route = useRoute()
const article = ref(null)

onMounted(() => {
  axios({
    method: 'get',
    url: `${store.API_URL}/api/v1/articles/${route.params.id}/`,
  })
    .then((res) => {
      article.value = res.data
    })
    .catch(err => console.log(err))
})
```

::: note
`article`의 처음 값은 `null` ➔ 응답이 오기 전에 `article.id`를 읽으면 에러이므로 `v-if="article"`로 응답이 온 뒤에만 렌더링
:::

### 단일 게시글 데이터 출력 (5/5)

- 결과 확인: `/articles/1` ➔ Detail / 글 번호 : 1 / 제목 : title / 내용 : content / 작성시간 / 수정시간

::: code DetailView

## 게시글 작성

### 게시글 작성 (1/7)

- CreateView 관련 route 주석 해제

```js
// router/index.js

import CreateView from '@/views/CreateView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...,
    {
      path: '/create',
      name: 'CreateView',
      component: CreateView
    }
  ]
})
```

### 게시글 작성 (2/7)

- ArticleView에 CreateView 컴포넌트로 가기 위한 RouterLink 작성

```vue
<!-- views/ArticleView.vue -->
<template>
  <div>
    <h1>Article Page</h1>
    <RouterLink :to="{ name: 'CreateView' }">
      [CREATE]
    </RouterLink>
    <hr>
    <ArticleList />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useArticleStore } from '@/stores/articles'
import { RouterLink } from 'vue-router'
import ArticleList from '@/components/ArticleList.vue'
</script>
```

### 게시글 작성 (3/7)

- `v-model`을 사용해 사용자 입력 데이터를 양방향 바인딩
- `v-model`의 `trim` 수식어를 사용해 사용자 입력 데이터의 공백을 제거

```vue
<!-- views/CreateView.vue -->
<template>
  <div>
    <h1>게시글 작성</h1>
    <form>
      <label for="title">제목 : </label>
      <input type="text" id="title" v-model.trim="title"><br>
      <label for="content">내용 : </label>
      <textarea id="content" v-model.trim="content"></textarea><br>
      <input type="submit">
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref(null)
const content = ref(null)
</script>
```

### 게시글 작성 (4/7)

- 양방향 바인딩 데이터 입력 확인 (Vue DevTools ➔ CreateView ➔ setup의 `title`, `content` Ref 값)

### 게시글 작성 (5/7)

- 게시글 생성 요청을 담당하는 `createArticle` 함수 작성
- 게시글 생성이 성공하면, ArticleView 컴포넌트로 이동시킴

```js
// views/CreateView.vue

import axios from 'axios'
import { useArticleStore } from '@/stores/articles'
import { useRouter } from 'vue-router'

const store = useArticleStore()
const router = useRouter()

const createArticle = function () {
  axios({
    method: 'post',
    url: `${store.API_URL}/api/v1/articles/`,
    data: {
      title: title.value,
      content: content.value
    },
  })
    .then(() => {
      router.push({ name: 'ArticleView' })
    })
    .catch(err => console.log(err.response.data))
}
```

::: note err.response.data
실패 이유를 담은 응답 데이터 — 제목을 비우고 작성하면 400과 함께 `{"title": ["This field may not be null."], ...}` (Django Form 교재의 `form.errors`와 같은 역할)
:::

### 게시글 작성 (6/7)

- submit 이벤트가 발생하면 `createArticle` 함수를 호출
- v-on의 `prevent` 수식어를 사용해 submit 이벤트의 기본 동작 취소

```vue
<!-- views/CreateView.vue -->
<template>
  <div>
    <h1>게시글 작성</h1>
    <form @submit.prevent="createArticle">
      <label for="title">제목 : </label>
      <input type="text" id="title" v-model.trim="title"><br>
      <label for="content">내용 : </label>
      <textarea id="content" v-model.trim="content"></textarea><br>
      <input type="submit">
    </form>
  </div>
</template>
```

### 게시글 작성 (7/7)

- 게시글 생성 결과 및 DB 확인 (목록에 4번 글 추가, Pinia store의 articles에 4번째 Object, DB `articles_article` 테이블에 4번 행)

::: note
Network 탭에 `articles/` 요청이 두 번(OPTIONS ➔ POST) 보임 — JSON을 보내는 POST는 먼저 "보내도 되나요?"를 묻는 OPTIONS 요청(Preflight)을 보냄 ➔ django-cors-headers가 자동으로 응답
:::

### Preflight 요청 흐름

- JSON을 보내는 POST는 `OPTIONS`로 허용 여부를 먼저 확인한 뒤 실제 요청 전송

| 순서 | 방향 | 내용 |
|---|---|---|
| ① | 브라우저 ➔ Django | `OPTIONS /api/v1/articles/` — "POST, JSON 보내도 되나요?" (django-cors-headers가 **view까지 가지 않고** 자동 응답) |
| ② | Django ➔ 브라우저 | `200` + `Access-Control-Allow-...` — "허용된 출처·메서드·헤더" |
| ③ | 브라우저 ➔ Django | 실제 `POST` (게시글 데이터) — 이 요청만 view에서 처리 |
| ④ | Django ➔ 브라우저 | `201 Created` + CORS 헤더 |

::: note Preflight
본 요청을 보내기 전에, 브라우저가 서버에 "이 요청을 보내도 되나요?"를 OPTIONS로 먼저 묻는 사전 확인 요청
:::

💡 단순한 GET은 Preflight 없이 바로 요청 ➔ Network 탭에서 `articles/`가 두 번(OPTIONS, POST) 보이는 이유

::: code CreateView

## 실습

| 프로젝트 구현 | CORS Policy |
|---|---|
| 2777. 개인 블로그 만들기 - back | 2775. Vue3와 DRF 연동하기 - CORS |
| 2778. 개인 블로그 만들기 - front | 2779. 개인 블로그 만들기 - CORS |
| 2780. 개인 블로그 만들기 - CR | |
| 2781. 개인 블로그 만들기 - UD | |

## 확인 문제

각 문제에 올바른 답안을 생각해봅시다.

1. 다른 출처의 리소스 공유를 막는 브라우저 보안 정책은?
   a) CORS  b) SOP  c) API  d) JSON
2. SOP 제한을 완화하여 다른 출처 간 리소스 공유를 허용하는 정책은?
   a) CORS  b) SOP  c) DRF  d) DOM
3. Django에서 CORS 설정을 위해 등록해야 하는 앱은?
   a) django-cors-headers  b) django-rest-framework  c) django-axios  d) django-vue
4. DRF 서버에 비동기 요청을 보내는 Pinia의 구성 요소는?
   a) state  b) getters  c) actions  d) plugins
5. DRF view에서 JSON 데이터를 응답하기 위해 사용하는 것은?
   a) `render()`  b) `redirect()`  c) `HttpResponse()`  d) `Response()`
6. Django에서 CORS를 허용할 출처를 등록하는 설정은?
   a) ALLOWED_HOSTS  b) CORS_ALLOWED_ORIGINS  c) INSTALLED_APPS  d) CSRF_TRUSTED_ORIGINS
7. 컴포넌트가 마운트될 때 API 요청을 보내는 훅은?
   a) onUpdated  b) onCreated  c) onMounted  d) onBeforeMount
8. 상세 페이지에서 URL의 id 값을 가져오는 방법은?
   a) `useRouter().params.id`  b) `useRoute().params.id`  c) `defineProps().id`  d) `this.$route.id`
9. 게시글 생성 시 DRF 서버에 보내는 HTTP 메서드는?
   a) GET  b) POST  c) PUT  d) DELETE
10. 게시글 생성 성공 후, 목록 페이지로 이동하는 방법은?
    a) `router.push({ name: 'ArticleView' })`  b) `route.push({ name: 'ArticleView' })`  c) `location.href = '/'`  d) `window.reload()`

<details><summary>정답 및 해설</summary>

**1.** b) SOP **2.** a) CORS **3.** a) django-cors-headers **4.** c) actions **5.** d) `Response()` **6.** b) CORS_ALLOWED_ORIGINS **7.** c) onMounted **8.** b) `useRoute().params.id` **9.** b) POST **10.** a) `router.push({ name: 'ArticleView' })`

1. 동일 출처 정책(SOP)은 다른 출처에서 받은 응답을 스크립트가 읽지 못하도록 막는 보안 정책입니다.
2. CORS(교차 출처 리소스 공유)는 서버가 허용된 출처에 한해 리소스 접근을 허용하는 정책입니다.
3. django-cors-headers 라이브러리를 설치하고 앱과 미들웨어에 등록하여 사용합니다.
4. actions 내에서 Axios 같은 HTTP 클라이언트를 사용하여 외부 API에 비동기 요청을 보냅니다.
5. DRF의 Response는 serializer 데이터를 요청에 맞는 형식(JSON 등)으로 변환하여 응답합니다.
6. CORS_ALLOWED_ORIGINS에 등록한 출처(프로토콜·호스트·포트)의 요청에만 CORS 헤더를 붙여 응답합니다.
7. onMounted 훅은 컴포넌트가 DOM에 렌더링된 직후에 실행되므로, 초기 데이터 로드에 적합합니다.
8. useRoute 함수는 현재 경로의 파라미터 등 라우트 정보에 접근할 수 있게 해줍니다.
9. 새로운 리소스를 생성하기 위해서는 서버에 POST 메서드로 데이터를 전송해야 합니다.
10. useRouter로 가져온 router 인스턴스의 push 메서드를 사용하여 프로그래밍 방식으로 이동합니다.

</details>

## 활동 정리

### 핵심 키워드

| 개념 | 설명 | 예시 |
|---|---|---|
| CORS | 다른 출처의 리소스 공유를 허용 | Django corsheaders 설정 |
| SOP | 동일 출처의 응답만 스크립트가 읽도록 허용 | 다른 출처 API 응답 읽기 차단 |
| Response | DRF view에서 데이터를 응답 | `return Response(serializer.data)` |
| axios | Promise 기반 HTTP 요청 라이브러리 | `axios({ method: 'get', url })` |
| onMounted | 컴포넌트가 화면에 그려진 뒤 실행 | `onMounted(() => store.getArticles())` |
| Pinia action | Axios로 DRF 서버에 데이터 요청 | `store.getArticles()` |
| 동적 세그먼트 | useRoute로 URL 파라미터 조회 | `route.params.id` |

### 오늘 공부한 내용 요약 및 정리

- **동일 출처 정책 (SOP, Same-Origin Policy)**
  - 웹 브라우저의 기본 보안 정책
  - 한 출처(Origin)에서 로드된 문서나 스크립트가 다른 출처의 리소스와 상호작용하는 것을 제한
  - 여기서 '출처'는 프로토콜, 호스트, 포트 번호의 조합을 의미
- **CORS (Cross-Origin Resource Sharing)**
  - SOP 제한을 완화하기 위한 정책으로 서버가 특정 출처의 요청을 허용하도록 설정
  - 서버가 자신의 응답 헤더에 `Access-Control-Allow-Origin` 같은 정보를 포함하여 브라우저에게 다른 출처의 요청을 허용한다고 알리는 정책
- **전체 게시글 조회**
  - ArticleView가 마운트될 때 getArticles 액션을 호출하여 모든 게시글 데이터를 받아오기
  - ArticleList 컴포넌트는 store의 articles 배열을 v-for로 순회
  - 각 게시글 데이터를 ArticleListItem 자식 컴포넌트에 props로 전달하여 화면에 목록을 출력
- **단일 게시글 조회**
  - 동적 라우팅
    - `router/index.js`에 `/articles/:id`와 같은 동적 경로를 설정
  - 페이지 이동
    - ArticleListItem에서 각 게시글의 고유 id를 포함한 RouterLink를 만들어 상세 페이지 이동 링크 생성
  - 데이터 조회
    - DetailView 컴포넌트가 마운트되면, `useRoute()`를 사용해 URL의 id 파라미터 값을 가져오기
    - 이 id를 이용해 DRF 서버에 특정 게시글 하나에 대한 데이터를 요청하고 받아와 화면에 렌더링
- **게시글 작성**
  - 폼 작성
    - CreateView 컴포넌트에서 v-model을 사용해 `<input>`과 `<textarea>`의 값을 반응형 변수와 양방향 바인딩
  - 데이터 전송
    - form을 제출(`@submit.prevent`)하면 createArticle 함수가 호출
    - 이 함수는 axios를 사용해 title과 content 데이터를 담아 DRF 서버에 POST 요청 보내기
  - 페이지 이동
    - 게시글 생성이 성공하면, `useRouter()`의 push 메서드를 사용해 사용자를 게시글 목록 페이지로 이동시키기

### 처음 질문으로 돌아가기

**'게시글 목록 보기' 버튼을 클릭하면, 데이터는 어떤 과정을 거쳐 화면에 나타날까요?**

1. Vue에서 시작해 **Axios**를 통해 DRF 서버로 전달됩니다.
2. 이때 **CORS** 라는 보안 확인 절차를 거칩니다.
3. DRF는 요청받은 데이터를 처리 후 **JSON** 형태로 응답합니다.
4. **Pinia**가 응답받은 데이터를 중앙 저장소(store)에 저장하고, 컴포넌트는 이 데이터를 화면에 렌더링합니다.

- 각 과정을 직접 구현하며, 과정에 필요한 기술을 학습했습니다.
- 지금까지 배워온 프론트엔드(Vue)와 백엔드(Django)를 연결하여, 하나의 완전한 웹 애플리케이션을 만들었습니다.
