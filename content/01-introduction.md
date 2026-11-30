## 학습 시작 & 학습 목표

> "지난 시간, 우리는 서버에서 데이터를 받아와 DOM을 직접 수정하는 AJAX 방식을 배웠습니다.
> 하지만 데이터가 바뀔 때마다 매번 DOM 요소를 찾아 수정하는 작업, 더 편하게 할 수는 없을까요?"

- Vue는 이 과정을 완전히 **자동화**합니다.
- 우리가 할 일은 '데이터가 바뀌면 UI는 이런 모습이어야 한다'고 **선언**하는 것뿐입니다.
- 데이터가 바뀌면 화면이 '알아서' 바뀌는 Vue의 **반응성** 덕분에, 우리는 더 이상 번거로운 DOM 조작에 신경 쓸 필요가 없습니다.

### 학습 목표

- SPA와 CSR의 개념과 현대 웹 개발에서의 역할을 설명한다.
- Vue의 핵심 기능인 **선언적 렌더링**과 **반응성**을 이해한다.
- `createApp`과 `mount`를 사용해 Vue 앱 인스턴스를 생성한다.
- `ref` 함수를 사용해 반응형 상태를 선언하고 사용할 수 있다.
- 콧수염 구문(`{{ }}`)을 사용해 데이터를 템플릿에 연결한다.
- `v-on` 디렉티브로 DOM 이벤트를 처리하고 상태를 변경한다.
- 컴포넌트 기반 아키텍처의 개념과 장점을 설명할 수 있다.

### 목차

| Frontend Development | Vue | Vue tutorial | 참고 |
|---|---|---|---|
| Client-side frameworks<br>SPA<br>CSR | Component | Vue Application 생성<br>반응형 상태<br>Vue 기본 구조 | ref 객체<br>Ref Unwrap 주의사항<br>SEO<br>CSR과 SSR |

## Frontend Development

### Frontend Development란?

- 웹사이트와 웹 애플리케이션의 **사용자 인터페이스(UI)와 사용자 경험(UX)** 을 만들고 디자인하는 것
- HTML, CSS, JavaScript 등을 활용하여 **사용자가 직접 상호작용하는 부분**을 개발

```
Client  ⇄  [ Frontend Framework (React / Angular / Vue) ]  ⇄  Server (Django)
```

## Client-side frameworks

**Client-side frameworks** — 클라이언트 측에서 UI와 상호작용을 개발하기 위해 사용되는 JavaScript 기반 프레임워크

::: key
웹사이트의 사용자 인터페이스(UI)를 효율적으로 만들기 위해 미리 짜놓은 코드의 뼈대입니다.
복잡한 웹 애플리케이션을 마치 레고 조립하듯, 가능한 부품 단위로 쉽게 개발할 수 있게 도와줍니다.
오늘날 대부분의 동적인 웹사이트는 이 프레임워크를 사용하며, **Vue, React, Angular**가 가장 대표적입니다.
:::

### Client-side frameworks가 필요한 이유 - 1

- 단순히 **무언가를 읽는 곳**에서 → **무언가를 하는 곳**으로 변화
  - 사용자는 이제 웹에서 문서만을 읽는 것이 아닌 음악을 스트리밍하고, 영화를 보고, 지구 반대편 사람들과 텍스트 및 영상 채팅을 통해 즉시 통신하고 있음
  - 이처럼 현대적이고 복잡한 대화형 웹 사이트를 **"웹 애플리케이션(web applications)"** 이라 부름
  - JavaScript 기반의 Client-side frameworks가 등장하면서 매우 동적인 대화형 애플리케이션을 훨씬 더 쉽게 구축할 수 있게 됨

### Client-side frameworks가 필요한 이유 - 2

- **다루는 데이터가 많아짐**
  - 만약 친구가 이름을 변경했다면?
  - 친구 목록, 타임라인, 스토리 등 친구 이름이 출력되는 모든 곳이 함께 변경되어야 함
  - 애플리케이션의 기본 데이터를 안정적으로 추적하고 업데이트(렌더링, 추가, 삭제 등) 하는 도구가 필요
  - 애플리케이션의 상태가 변경될 때마다 UI가 일관성 있게 업데이트되어야 함

### Vanilla JS만으로는 간단하지 않음 — 불필요한 코드의 반복

같은 값(`username`)을 4곳에 출력하려면, 출력하는 곳마다 요소를 찾고 값을 넣는 코드가 반복됩니다.

::: code 01_vanilla_js.html

### Client-side frameworks의 필요성

1. **동적이고 반응적인 웹 애플리케이션 개발**
   - 실시간 데이터 업데이트
2. **코드 재사용성 증가**
   - 컴포넌트 기반 아키텍처
   - 모듈화 된 코드 구조
3. **개발 생산성 향상**
   - 강력한 개발 도구 지원

## SPA (Single Page Application)

**Single Page Application (SPA)** — 단일 페이지에서 동작하는 웹 애플리케이션

::: key
하나의 HTML 파일 위에서 JavaScript가 필요한 부분만 교체하며 '진짜' 페이지 이동 없이 동작합니다.
마치 하나의 무대에서 배우와 배경만 계속 바꾸는 연극과 같습니다.
앱처럼 빠르고 부드러운 사용자 경험을 제공합니다.
:::

### SPA 작동 원리

1. 최초 로드 시, 애플리케이션에 필요한 주요 리소스를 다운로드
2. 페이지 갱신에 대해 필요한 데이터만을 비동기적으로 전달 받아 화면의 필요한 부분만 동적으로 갱신
   - AJAX와 같은 기술을 사용하여 필요한 데이터만 비동기적으로 로드
   - 페이지 전체를 다시 로드할 필요 없이, 필요한 데이터만 서버로부터 가져와서 화면에 표시
3. JavaScript를 사용하여 클라이언트 측에서 동적으로 콘텐츠를 생성하고 업데이트
   - ➤ **CSR 방식**

## CSR (Client Side Rendering)

**Client Side Rendering (CSR)** — 클라이언트에서 콘텐츠를 렌더링 하는 방식

::: key
일단 빈 집(HTML)에 들어간 뒤, 가구(JavaScript)를 배송받아 직접 조립하는 방식.
브라우저는 거의 텅 빈 HTML과 JavaScript 파일을 받아옵니다.
그 후 JavaScript가 실행되어 데이터를 요청하고 화면을 동적으로 완성합니다.
:::

### CSR 작동 원리

1. 사용자가 웹사이트에 요청을 보냄
2. 서버는 최소한의 HTML과 JavaScript 파일을 클라이언트로 전송
3. 클라이언트는 HTML과 JavaScript를 다운로드 받음
4. 브라우저가 JavaScript를 실행하여 동적으로 페이지 콘텐츠를 생성
5. 필요한 데이터는 API를 통해 서버로부터 **비동기**적으로 가져옴

::: note 용어
- **비동기** : 하나의 작업이 끝날 때까지 기다리지 않고, 다른 작업을 실행
- **DOM** : 자바스크립트가 HTML을 조작할 수 있도록 만든 객체 모델
:::

### CSR 작동 예시

1. 클라이언트는 서버로부터 최소한의 HTML 페이지와 애플리케이션 실행에 필요한 JavaScript를 응답 받음
2. 그런 다음 클라이언트 측에서 JavaScript를 사용하여 **DOM**을 업데이트하고 페이지를 렌더링
3. 이후 서버는 더 이상 HTML을 제공하지 않고 요청에 필요한 데이터만 응답
4. Google Maps, Facebook, Instagram 등의 서비스에서 페이지 갱신 시 새로고침이 없는 이유

```
Client ── 최초 요청 ──▶ Server
Client ◀── HTML ────── Server
Client ── Ajax ──────▶ Server
Client ◀── JSON ────── Server
```

### CSR과 SPA의 장점

1. **빠른 페이지 전환**
   - 페이지가 처음 로드된 후에는 필요한 데이터만 가져오면 되고 JavaScript는 전체 페이지를 새로 고칠 필요 없이 페이지의 일부를 다시 렌더링할 수 있기 때문
   - 서버가 매번 HTML 전체를 만들지 않고 필요한 데이터(JSON)만 보내므로 서버 부하가 줄어듦
2. **사용자 경험**
   - 새로고침이 발생하지 않아 네이티브 앱과 유사한 사용자 경험을 제공
3. **Frontend와 Backend의 명확한 분리**
   - Frontend는 UI 렌더링 및 사용자 상호 작용 처리를 담당 & Backend는 데이터 및 API 제공을 담당
   - 대규모 애플리케이션을 더 쉽게 개발하고 유지 관리 가능

### CSR과 SPA의 단점

1. **느린 초기 로드 속도**
   - 전체 페이지를 보기 전에 약간의 지연을 느낄 수 있음
   - JavaScript가 다운로드, 구문 분석 및 실행될 때까지 페이지가 완전히 렌더링 되지 않기 때문
2. **SEO(검색 엔진 최적화) 문제**
   - 페이지를 나중에 그려 나가는 것이기 때문에 검색에 잘 노출되지 않을 수 있음
   - 검색엔진 입장에서 HTML을 읽어서 분석해야 하는데 아직 콘텐츠가 모두 존재하지 않기 때문

::: tip
- 초기 로딩 속도가 느리지만, 초기 로딩만 끝나고 나면 훌륭한 UX(사용자 경험)를 주는 장점이 단점을 상쇄합니다.
- 위에서 언급한 단점은 Next.js, Nuxt 같은 하이브리드 프레임워크를 통해 대부분 해결할 수 있게 되었습니다. 이들은 SEO와 초기 로딩 속도 문제를 해결하면서 SPA의 장점을 그대로 누릴 수 있게 해줍니다.
:::

### SPA vs. MPA / CSR vs. SSR

| | 지금까지 (Django) | 앞으로 (Vue) |
|---|---|---|
| 방식 | MPA + SSR | SPA + CSR |
| 첫 요청에 받는 것 | 완성된 HTML | 거의 빈 HTML + JS |
| 링크 클릭 시 | 새 HTML 요청 (새로고침) | JS가 화면 일부만 교체 |
| 이후 서버가 주는 것 | HTML | **JSON 데이터** |
| 화면을 그리는 곳 | 서버 (Django Template) | 브라우저 (Vue) |
| 강점 | 첫 화면 속도, SEO | 화면 전환 속도, 앱 같은 경험 |

::: note
그래서 Vue와 연결할 Django는 HTML 대신 JSON만 응답하는 **DRF**로 바뀝니다.
:::

## Vue

**Vue** — 사용자 인터페이스를 구축하기 위한 JavaScript 프레임워크

::: key
Vue는 웹사이트 UI를 쉽고 빠르게 만들 수 있게 도와주는 프론트엔드 프레임워크입니다.
레고 블록처럼 재사용 가능한 부품(컴포넌트)으로 화면을 조립하고, 데이터가 바뀌면 화면도 자동으로 바뀌는 **반응성**이 가장 큰 특징입니다.
배우기 쉽고 직관적이면서도 강력해, 초보자부터 전문가까지 폭넓게 사용하는 인기 있는 기술입니다.
:::

### What is Vue?

- **Evan You**에 의해 발표 (2014)
  - 학부 - 스튜디오 아트, 미술사 / 석사 - Parsons Design & Technology(MFA)
  - Google Creative Lab 재직 중 AngularJS를 쓰며 "필요한 기능만 가볍게" 만든 것이 시작
  - 현재 버전: Vue 3 (2020.09 출시, 2022.02부터 기본 버전) / 수업 기준 3.5
- 공식 문서: <https://vuejs.org/>

::: warn
Vue 2는 2023.12.31 지원 종료 — Vue 2 문서(v2.vuejs.org)에 접속하지 않도록 주의
:::

### Vue를 학습하는 이유

1. **낮은 학습 곡선**
   - 간결하고 직관적인 문법을 가지고 있어 빠르게 익힐 수 있음
   - 잘 정리된 문서를 기반으로 어렵지 않게 학습 할 수 있음
2. **확장성과 생태계**
   - 다양한 플러그인과 라이브러리를 제공하는 높은 확장성
   - 전세계적으로 활성화된 커뮤니티를 기반으로 많은 개발자들이 새로운 기능을 개발하고 공유하고 있음
3. **유연성 및 성능**
   - 작은 규모의 프로젝트부터 대규모의 애플리케이션까지 다양한 프로젝트에 적합
4. **주목받는 Client-side framework**
   - GitHub Organizations Ranking 상위권 (<https://gitstar-ranking.com/>)

### SSAFY에서의 Vue

1. Vue는 React나 Angular 에 비해 문법이 간결하고 직관적이어서, 학습이 비교적 수월
   - 짧은 시간내에 효율적으로 결과물을 만들어 낼 수 있음
2. 거대하고 활발한 커뮤니티를 가지고 있어 풍부한 문서, 튜토리얼, 예제 및 다양한 리소스를 공유 받을 수 있음
   - 최신 업데이트 및 트렌드를 공유함으로써 지속적인 학습을 촉진

### Vue 체험하기

화면에 `Hello vue!`와 클릭할 때마다 숫자가 올라가는 `Count is: 2` 버튼이 표시됩니다.

::: code 02_first_vue.html

### Vue의 2가지 핵심 기능

1. **선언적 렌더링 (Declarative Rendering)**
   - 표준 HTML을 확장하는 Vue "템플릿 구문"을 사용하여 JavaScript 상태(데이터)를 기반으로 화면에 출력될 HTML을 선언적으로 작성
2. **반응성 (Reactivity)**
   - JavaScript 상태 변경을 추적하고, 변경사항이 발생하면 자동으로 DOM을 업데이트

### 선언적 렌더링 + 반응성 흐름

데이터만 바꾸면 화면 갱신은 Vue가 담당 ➔ DOM 직접 조작 코드 불필요

| 상태 (데이터) | → | 템플릿 (선언) | → | 화면 (DOM) |
|---|---|---|---|---|
| `const count = ref(0)`<br>버튼 클릭 → `count.value++` | ① 반응성: 값 변화 자동 감지<br>② 다시 그리기 요청 | `<p>{{ count }}</p>`<br>"화면엔 count를 보여 준다" 규칙만 적어 둠 | ③ 선언적 렌더링 | `0 ⇒ 1 ⇒ 2`<br>DOM 직접 조작 코드 없음 |

::: key
**Vanilla JS**: 값 변경 + `document.querySelector(...).textContent = ...` 직접 작성 &nbsp;|&nbsp; **Vue**: 값만 변경 ⇒ 화면은 Vue가 갱신
:::

## Component

### Component란?

- **"재사용 가능한 코드 블록"**
- UI를 독립적이고 재사용 가능한 일부분으로 분할하고 각 부분을 개별적으로 다룰 수 있음
- 자연스럽게 애플리케이션은 중첩된 Component의 트리 형태로 구성됨

```
<Root>
├── <Header>
├── <Main>
│   ├── <Article> × 2
│   └── ...
└── <Aside>
    └── <Item> × 3
```

### Component 예시

- 웹 서비스는 여러 개의 Component로 이루어져 있음
  - 예) 음악 스트리밍 서비스의 사이드 메뉴 / 앨범 카드 / 플레이어 바, SNS의 프로필 / 게시글 카드 / 친구 목록 등 — 화면의 각 영역이 하나의 컴포넌트

## Vue tutorial — Vue를 사용하는 2가지 방법

1. **'CDN' 방식**
2. **'NPM' 설치 방식**
   - ➤ CDN 방식 이후 진행 예정

| | CDN | NPM (Vite) |
|---|---|---|
| 준비 | `<script>` 한 줄 | Node 설치, 프로젝트 생성 |
| 파일 | `.html` 하나 | `.vue` 여러 개 |
| 언제 | 오늘 ~ Basic Syntax 02 | SFC부터 |

## Vue Application 생성

### Vue Application 생성하기 (1/6) — CDN 작성

vue 사용을 위한 CDN 작성

```html
<!-- vue_instance.html -->
<div id="app"></div>

<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

<script>
  const { createApp } = Vue

  const app = createApp({
    setup() {}
  })

  app.mount('#app')
</script>
```

### Vue Application 생성하기 (2/6) — Application instance

- CDN에서 Vue를 사용하는 경우 **전역 Vue 객체**를 불러오게 됨
- 구조분해할당 문법으로 Vue 객체의 `createApp` 함수를 할당

```js
const { createApp } = Vue
```

### Vue Application 생성하기 (3/6) — Application instance

- 모든 Vue 애플리케이션은 `createApp` 함수로 새 **Application instance**를 생성하는 것으로 시작함

```js
const app = createApp({
  setup() {}
})
```

### Vue Application 생성하기 (4/6) — Root Component

- `createApp` 함수에는 **객체(컴포넌트)** 가 전달됨
- 모든 App에는 다른 컴포넌트들을 하위 컴포넌트로 포함할 수 있는 **Root(최상위) 컴포넌트**가 필요 (현재는 단일 컴포넌트)

### Vue Application 생성하기 (5/6) — Mounting the App (앱 연결)

- HTML 요소에 Vue Application instance를 탑재(연결)
- 각 앱 인스턴스에 대해 `mount()`는 **한 번만** 호출할 수 있음

```js
app.mount('#app')   // <div id="app"></div> 에 연결
```

### Vue Application 생성하기 (6/6) — `setup()` 함수

- 컴포넌트가 동작하기 전에 미리 준비하는 "시작점", "초기 설정용 함수"
- 이 함수 안에서 데이터를 정의하거나, 화면에 표시할 값을 계산하거나, 각종 로직(함수)을 준비할 수 있음
- `setup`에서 준비한 값들은 이후 템플릿이나 컴포넌트의 다른 부분에서 바로 사용 가능

::: tip
- `setup`은 **주방**, 템플릿은 **홀(손님 테이블)**
- 주방에서 아무리 요리(변수·함수)를 많이 만들어도 **서빙대(return)에 올린 것만** 손님이 볼 수 있음
- ➤ return에 빠뜨린 변수를 템플릿에서 쓰면 화면에 아무것도 안 나오고, 콘솔에 경고가 뜸
:::

### setup과 template의 관계

setup에서 준비해 `return`한 것만 템플릿에서 사용 가능 — **setup = 주방, template = 홀**

| 🍳 `setup()` / `<script setup>` (주방) | → return (서빙) → | 🍽 template (홀) |
|---|---|---|
| 재료 준비: `const message = ref('Hello')`<br>조리법 준비: `const increment = function () { }`<br>손님(화면)에게 내보낼 것만 **return**<br>(`<script setup>`은 자동으로 내보냄) | | 손님에게 보이는 곳<br>`{{ message }}`, `@click="increment"`<br>주방에서 내보낸 것만 사용 가능 |

💡 return하지 않은 변수는 주방에만 있는 재료 ⇒ 템플릿에서 쓰면 표시되지 않음 (경고)

::: code 03_vue_instance.html

## 반응형 상태

**`ref()`** — 반응형 상태(데이터)를 선언하는 함수 (Declaring Reactive State)

::: key
일반 JavaScript 변수를 Vue가 변화를 감지할 수 있는 반응형 객체로 만들어줍니다.
컴포넌트 내에서 변하는 값(예: 숫자, 문자열, input 값 등)의 상태를 추적하고 관리하기 위해 사용됩니다.
:::

### ref 함수 (1/2)

- `.value` 속성이 있는 ref 객체로 **래핑(wrapping)** 하여 반환하는 함수
- ref로 선언된 변수의 값이 변경되면, 해당 값을 사용하는 템플릿에서 자동으로 업데이트
- 인자는 어떠한 타입도 가능

::: note 래핑(wrapping)
값을 객체 안에 한 번 감싸서 보관하는 것 (값은 `.value`에 들어 있음)
:::

```js
const { createApp, ref } = Vue

const app = createApp({
  setup() {
    const message = ref('Hello vue!')
    console.log(message)        // ref 객체
    console.log(message.value)  // Hello vue!
  }
})
```

### ref 함수 (2/2)

- 템플릿에서 ref를 사용하려면 setup에서 선언한 뒤 **return** 해야 함
- 편의상 템플릿에서 ref를 사용할 때는 `.value`를 작성할 필요 없음 (자동으로 **언래핑(unwrapped)** 됨)

```js
const app = createApp({
  setup() {
    const message = ref('Hello vue!')
    return {
      message
    }
  }
})
```

```html
<!-- vue_instance.html -->
<div id="app">
  <h1>{{ message }}</h1>
</div>
```

- 즉, **ref 함수는 반응형을 가지는 참조 변수를 만드는 것** ( ref === reactive reference )

## Vue 기본 구조

- `createApp()`에 전달되는 객체는 **Vue 컴포넌트**
- 컴포넌트의 상태는 `setup()` 함수 내에서 선언되어야 하며 **반드시 객체를 반환해야 함**

```js
const app = createApp({
  setup() {
    const message = ref('Hello vue!')
    return {
      message
    }
  }
})
```

### 템플릿 렌더링

- 반환된 객체의 속성은 템플릿에서 사용할 수 있음
- **Mustache syntax**(콧수염 구문, `{{ }}`)를 사용하여 메시지 값을 기반으로 **동적 텍스트**를 렌더링

::: note 동적 텍스트
데이터(변수) 값에 따라 내용이 실시간으로 바뀌는 텍스트
:::

```html
<div id="app">
  <h1>{{ message }}</h1>
</div>
```

- `{{ }}` 안에는 변수 이름뿐 아니라 **값이 되는 JavaScript 표현식 하나**를 쓸 수 있음

```html
<h1>{{ message.split('').reverse().join('') }}</h1>
```

### Event Listeners in Vue

※ 자세한 directive 학습은 다음 시간에 진행

- `'v-on'` directive를 사용하여 DOM 이벤트를 수신할 수 있음
- 함수 내에서 반응형 변수를 변경하여 구성 요소 상태를 업데이트

```html
<!-- event_listener.html -->
<div id="app">
  <button v-on:click="increment">버튼</button>
  <p>{{ number }}</p>
  <p>{{ number }}</p>
  <p>{{ number }}</p>
</div>
```

```js
const { createApp, ref } = Vue

const app = createApp({
  setup() {
    const number = ref(0)
    const increment = function () {
      // console.log(number) // ref 객체
      number.value++
    }
    return {
      number,
      increment
    }
  }
})
```

::: code 04_event_listener.html

### Vanilla JS 코드를 Vue로 다시 쓰면?

- `querySelector` 5번, `textContent` 대입 8번 ➔ **0번**
- 이름이 출력되는 곳이 10군데로 늘어나도 JS 코드는 그대로

```html
<!-- vanilla_to_vue.html -->
<div id="app">
  <label for="inputArea">Username: </label>
  <input type="text" id="inputArea" v-on:input="onInput">
  <hr>
  <h1>안녕 하세요 {{ username }}</h1>
  <div>{{ username }}님의 친구 목록</div>
  <div>{{ username }}님의 알림 목록</div>
  <div>{{ username }}님의 친구 요청 목록</div>
</div>
```

```js
const { createApp, ref } = Vue
const app = createApp({
  setup() {
    // 데이터는 한 곳에서만 관리
    const username = ref('Unknown User')
    const onInput = function (event) {
      username.value = event.target.value
    }
    return { username, onInput }
  }
})
app.mount('#app')
```

::: code 05_vanilla_to_vue.html

## 참고: ref 객체

### ref 객체가 필요한 이유 — `.value`의 정체

- 일반적인 변수가 아닌 객체 데이터 타입으로 사용하는 이유는?
  - Vue는 템플릿에서 ref를 사용하고 나중에 ref의 값을 변경하면 자동으로 변경 사항을 감지하고, 그에 따라 DOM을 업데이트 함 ("**의존성 추적 기반의 반응형 시스템**")
- Vue는 렌더링 중에 사용된 모든 ref를 추적하며, 이후 ref의 값이 변경되면 해당 ref를 사용하는 컴포넌트를 다시 렌더링
- 이를 위해서 참조 자료형의 객체 타입으로 구현한 것
  - JavaScript에서는 일반 변수의 접근 또는 변형을 감지할 방법이 없기 때문

::: tip 일반 변수는 메모지, ref는 택배 상자
- 메모지는 누가 읽고 고쳤는지 아무도 모름
- 택배 상자는 열 때(읽기)와 내용물을 바꿀 때(쓰기) 기록이 남음 ➔ Vue가 그 기록을 보고 화면을 다시 그림
- `.value`를 읽으면 Vue가 "누가 이 값을 쓰는지" 기억하고, `.value`를 바꾸면 기억해 둔 화면에 "다시 그려라"라고 알림
- ➤ 그래서 스크립트에서는 반드시 `.value`로 상자를 열어야 한다"가 규칙이 아니라 **이유**로 남습니다.
:::

### ref와 .value 정리

스크립트는 `.value`로 접근, 템플릿은 자동으로 꺼내 씀(`.value` 생략) — **ref = 택배 상자: 스크립트는 .value로 열고, 템플릿은 자동 개봉**

| 📦 `const message = ref('안녕')` | `<script setup>` 안 | `<template>` 안 |
|---|---|---|
| 상자(ref 객체) 안에 실제 값 '안녕'<br>상자가 열리고 닫히는 것을 Vue가 감시 ⇒ 반응성 | `message.value = '반가워요'`<br>직접 `.value`로 상자를 열어야 함<br>`message = '반가워요'` ⇒ 상자 자체를 바꾸는 것 (const라 에러) | `{{ message }}`<br>Vue가 자동으로 상자를 열어 줌 (`.value` 생략) |

### 반응형 변수 vs. 일반 변수

- ref는 값이 바뀌면 화면이 자동으로 업데이트 되지만, 일반 변수는 값이 바뀌어도 화면이 갱신되지 않음
  - `updateValues` 안에 `console.log(normalValue)`를 넣으면 1, 2, 3… 증가하는 것이 보임
  - 값은 바뀌고 있지만, 템플릿은 처음 받은 복사본(0)만 보고 있음
- ➤ 버튼을 누르면 `reactiveValue` 때문에 화면은 **실제로 다시 그려짐**. 그런데도 일반 변수가 0으로 남는 이유는, setup이 return할 때 `normalValue`의 **그 순간 값(0)을 복사해서** 넘겼기 때문

```js
const app = createApp({
  setup() {
    const reactiveValue = ref(0)
    let normalValue = 0
    const updateValues = function () {
      reactiveValue.value++
      normalValue++
    }
    return {
      reactiveValue,
      normalValue,
      updateValues
    }
  }
})
```

```html
<!-- ref_vs_variable.html -->
<div id="app">
  <p>반응형 변수: {{ reactiveValue }}</p>
  <p>일반 변수: {{ normalValue }}</p>
  <button v-on:click="updateValues">값 업데이트</button>
</div>
```

결과: `반응형 변수: 3` / `일반 변수: 0`

::: code 99_ref_vs_variable.html

## 참고: SEO

**SEO (Search Engine Optimization)**

- google, bing과 같은 **검색 엔진** 등에 내 서비스나 제품 등이 효율적으로 검색 엔진에 노출되도록 개선하는 과정을 일컫는 작업
- 정보의 대상은 주로 HTML에 작성된 내용
- 최근에는 SPA, 즉 CSR로 구성된 서비스의 비중이 증가
- SPA 서비스도 검색 대상으로 넓히기 위해 JS를 지원하는 방식으로 발전하는 중
  - Google 검색 로봇은 JS를 실행해 CSR 페이지도 읽지만, 실행을 뒤로 미뤄 반영이 늦을 수 있음
  - 카카오톡·슬랙 등 **링크 미리보기**는 대부분 JS를 실행하지 않음
  - ➔ CSR 페이지 링크를 공유하면 제목·이미지가 비어 보일 수 있음

::: note 용어
- **검색 엔진** : 웹 상에 존재하는 가능한 모든 정보들을 긁어 모으는 방식으로 동작
- **SPA** : 하나의 페이지 안에서, 내용만 바뀌가며 보여주는 웹 앱
- **CSR** : 서버는 뼈대만 주고, 브라우저가 직접 페이지를 그리는 방식
:::

## 참고: CSR과 SSR

- CSR과 SSR은 흑과 백이 아님
- 애플리케이션의 목적, 규모, 성능 및 SEO 요구 사항에 따라 달라질 수 있음
  - ➤ 내 서비스에 적합한 렌더링 방식을 적절하게 활용할 수 있어야 함
- SPA 서비스에서도 SSR을 지원하는 Framework가 발전하고 있음
  - Vue의 **Nuxt**
  - React의 **Next.js**

## 실습

| Vue tutorial | Vue template |
|---|---|
| 2794. Vue3 시작하기 | 2798. 템플릿 렌더링 연습 |
| 2795. Vue3 다양한 데이터 렌더링 | 2799. 템플릿 렌더링 연습 2 |
| 2796. Vue3 사용해 보기 | 3091. 선언적 렌더링 |

## 확인 문제

각 문제에 올바른 답안을 생각해봅시다.

1. 클라이언트 사이드 프레임워크가 아닌 것은?
   a) Vue  b) React  c) Angular  d) Django
2. SPA에 대한 설명으로 올바른 것은?
   a) 여러 HTML 파일로 구성된다. b) 페이지 이동 시 항상 새로고침이 발생한다. c) 단일 HTML 페이지 위에서 동적으로 동작한다. d) 서버에서 모든 페이지를 렌더링한다.
3. CSR 방식의 특징으로 올바른 것은?
   a) 서버가 완성된 HTML을 제공한다. b) 초기 로딩 속도가 매우 빠르다. c) 브라우저가 JavaScript로 페이지를 그린다. d) 검색 엔진 최적화(SEO)에 매우 유리하다.
4. Vue의 핵심 기능이 아닌 것은?
   a) 선언적 렌더링  b) 반응성  c) 반응형 상태 관리  d) 절차적 렌더링
5. UI를 독립적이고 재사용 가능한 단위로 분할하여 관리하는 것은?
   a) 컴포넌트 (Component)  b) 디렉티브 (Directive)  c) 인스턴스 (Instance)  d) 템플릿 (Template)
6. Vue 애플리케이션을 생성하는 함수는 무엇인가요?
   a) `mount()`  b) `setup()`  c) `createApp()`  d) `ref()`
7. Vue 인스턴스를 실제 DOM 요소에 연결하는 메서드는?
   a) `connect()`  b) `setup()`  c) `createApp()`  d) `mount()`
8. Vue에서 반응형 상태(데이터)를 선언하는 함수는?
   a) `useState()`  b) `ref()`  c) `data()`  d) `state()`
9. 스크립트에서 ref로 선언된 변수의 값에 접근하는 방법은?
   a) `message`  b) `message.value`  c) `message.text`  d) `message.data`
10. 템플릿에서 데이터를 동적으로 표시하는 구문은?
    a) `[[ message ]]`  b) `( message )`  c) `{{ message }}`  d) `< message >`
11. DOM 이벤트를 수신하기 위해 사용하는 디렉티브는?
    a) `v-bind`  b) `v-if`  c) `v-for`  d) `v-on`
12. CSR 방식의 단점이 아닌 것은?
    a) 느린 초기 로드 속도  b) SEO 문제 발생 가능성  c) 서버 부하 방지  d) JS 실행까지 페이지가 비어있음

<details><summary>정답 및 해설</summary>

**1.** d) Django **2.** c) 단일 HTML 페이지 위에서 동적으로 동작한다. **3.** c) 브라우저가 JavaScript로 페이지를 그린다. **4.** d) 절차적 렌더링 **5.** a) 컴포넌트 (Component) **6.** c) createApp() **7.** d) mount() **8.** b) ref() **9.** b) message.value **10.** c) {{ message }} **11.** d) v-on **12.** c) 서버 부하 방지

1. Django는 Python 기반의 서버 사이드 프레임워크이며, 나머지는 JS 기반의 클라이언트 사이드 프레임워크입니다.
2. SPA는 하나의 HTML 파일 위에서, JavaScript가 필요한 부분만 교체하며 페이지 이동 없이 동작합니다.
3. CSR은 브라우저가 최소한의 HTML과 JavaScript를 받아온 후, JS를 실행하여 동적으로 페이지를 완성하는 방식입니다.
4. Vue는 데이터(상태)를 기반으로 화면이 어떻게 보일지 선언적으로 작성하는 방식을 사용합니다.
5. 컴포넌트는 UI를 독립적인 조각으로 분할하여 개발의 재사용성과 관리 효율성을 높이는 핵심 개념입니다.
6. 모든 Vue 애플리케이션은 `createApp()` 함수로 새로운 애플리케이션 인스턴스를 생성하며 시작합니다.
7. `mount()` 메서드는 생성된 Vue 애플리케이션 인스턴스를 특정 DOM 요소에 탑재(연결)합니다.
8. `ref()` 함수는 인자로 받은 값을 변화가 감지되는 반응형 객체로 감싸서 반환하는 함수입니다.
9. 스크립트 코드 내에서는 `.value` 속성을 통해 ref 객체가 감싸고 있는 실제 값에 접근해야 합니다.
10. Vue는 콧수염 구문(Mustache syntax)인 `{{ }}`를 사용하여 데이터를 화면에 동적으로 렌더링합니다.
11. `v-on` 디렉티브는 클릭, 입력 등 DOM 이벤트를 수신하여 특정 JavaScript 코드를 실행할 때 사용합니다.
12. CSR은 필요한 데이터만 서버에 요청하므로, 페이지 전체를 매번 만드는 서버 렌더링 방식보다 서버 부하가 적습니다.

</details>

## 활동 정리

### 핵심 키워드

| 개념 | 설명 | 예시 |
|---|---|---|
| Vue | 사용자 인터페이스를 구축하는 JS 프레임워크 | `<div id="app">` |
| SPA | 단일 페이지에서 동작하는 웹 앱 | 페이지 이동 시 새로고침 없음 |
| CSR | 클라이언트에서 페이지를 렌더링 | 빈 HTML을 받고 JS로 화면 구성 |
| 선언적 렌더링 | JS 상태 기반으로 HTML을 선언 | `<h1>{{ message }}</h1>` |
| 반응성 | 데이터 변경 시 DOM 자동 업데이트 | `count.value++` |
| `ref()` | 반응형 상태(데이터)를 선언하는 함수 | `const count = ref(0)` |
| 컴포넌트 | 재사용 가능한 독립적인 UI 조각 | `<Header />`, `<Article />` |

### 오늘 공부한 내용 요약 및 정리

- **Client-side frameworks**
  - 복잡하고 동적인 웹 애플리케이션의 사용자 인터페이스(UI)를 효율적으로 만들기 위한 JavaScript 코드의 뼈대
  - 데이터가 변경되면 UI를 자동으로 업데이트하여 개발자가 DOM을 직접 조작하는 번거로움을 줄여줌
- **SPA (Single Page Application)**
  - 단일 HTML 페이지 위에서 동작하는 웹 애플리케이션
  - 최초 요청 시 필요한 모든 리소스를 받고, 이후에는 페이지 이동 없이 필요한 데이터만 비동기적으로 교체하여 화면을 갱신
- **CSR (Client-Side Rendering)**
  - SPA가 동작하는 렌더링 방식으로, 클라이언트(브라우저)에서 화면을 그리는 것을 의미
  - 서버는 거의 비어있는 HTML과 JavaScript 파일을 보내고, 브라우저가 JavaScript를 실행해 동적으로 페이지를 완성함
- **Vue**
  - 사용자 인터페이스(UI) 구축을 위한 JavaScript 프레임워크
  - 컴포넌트(Component)
    - UI를 독립적이고 재사용 가능한 조각으로 나누는 코드 블록
    - Vue 앱은 컴포넌트들의 트리 구조로 구성됨
  - 선언적 렌더링 (Declarative Rendering)
    - JavaScript의 데이터(상태)를 기반으로 화면에 출력될 HTML을 템플릿 문법을 통해 선언적으로 작성
    - 반응성 (Reactivity): JavaScript 데이터(상태)가 변경되면, Vue가 이를 감지하여 화면(DOM)을 자동으로 업데이트
- **Vue 기본 사용법**
  1. Vue Application 생성
     - `createApp()` 함수로 Vue 앱 인스턴스를 생성
     - `mount('#app')` 메서드를 사용해 생성된 앱을 특정 HTML 요소에 연결
  2. 반응형 상태 선언
     - `ref()` 함수를 사용하여 변화를 감지할 수 있는 반응형 변수를 선언
     - `ref()`로 만든 변수는 `.value` 속성을 가진 객체이며, JavaScript에서는 `myRef.value`로 접근해야 함
  3. 템플릿에 데이터 연결
     - 콧수염 구문(`{{ }}`)을 사용해 setup 함수에서 반환된 반응형 데이터를 HTML에 표시
     - 템플릿 안에서는 `.value` 없이 변수 이름만으로 값에 접근 가능
  4. 이벤트 처리
     - `v-on` 디렉티브 (예: `v-on:click`)를 사용해 버튼 클릭과 같은 DOM 이벤트를 감지하고, 지정된 함수를 실행

### 마무리

```html
<h1>{{ message }}</h1>
```

```js
const message = ref('기존 메시지')

// 버튼 클릭 시, 데이터만 변경
const updateMessage = function () {
  message.value = '새로운 메시지!'
}
```

- `querySelector`로 요소를 찾아 `textContent`를 직접 바꾸는 **명령형** 방식에서, 이제는 `ref()`로 선언한 message 데이터만 바꾸면 화면이 저절로 갱신되는 **선언형** 방식으로 전환되었습니다.
- 더 이상 DOM을 조작하지 않고 데이터만 관리하면 되는, 더 효율적인 개발 방식을 학습했습니다.
