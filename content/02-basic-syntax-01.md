## 학습 시작 & 학습 목표

> **HTML 속성 앞에 붙는 `v-` 라는 접두사는 무엇을 의미할까요?**

아래 퀴즈를 풀어봅시다. (이번 시간을 통해 Vue의 핵심 Directive를 학습하고, 위 퀴즈를 풀어봅시다.)

1. HTML 태그의 속성 값을 Vue의 데이터와 동적으로 연결 → `______`
2. 버튼 클릭과 같은 사용자의 이벤트를 감지하고 지정된 함수를 실행 → `______`
3. `<input>`과 같은 폼(Form) 요소의 값과 데이터를 실시간으로 동기화 → `______`

<details><summary>정답 보기</summary>

1. `v-bind` 2. `v-on` 3. `v-model`

</details>

### 학습 목표

- `v-` 접두사를 가진 디렉티브의 개념과 역할을 이해한다.
- `v-bind` 디렉티브를 사용해 HTML 속성을 동적으로 바인딩한다.
- 객체나 배열을 이용해 class와 style을 동적으로 바인딩한다.
- `v-on` 디렉티브로 DOM 이벤트를 수신하고 메서드를 실행한다.
- `.prevent`와 같은 이벤트 수식어로 이벤트 동작을 제어한다.
- `v-model` 디렉티브로 폼 요소에 양방향 바인딩을 한다.
- `v-model`이 `v-bind`와 `v-on`의 조합임을 이해한다.

### 목차

| Template Syntax | Dynamically data binding | Event Handling | Form Input Bindings | 참고 |
|---|---|---|---|---|
| Directive | v-bind<br>Attribute Bindings<br>Class and Style Bindings | v-on<br>Modifiers | v-bind with v-on<br>v-model<br>v-model 활용 | 접두어 $<br>IME<br>Ref Unwrap 주의사항 |

## Template Syntax

**Template Syntax** — Vue는 DOM을 컴포넌트 인스턴스의 데이터에 **선언적으로 바인딩**할 수 있는, HTML 기반 **템플릿 구문**을 사용

::: key
Vue를 사용하면 JavaScript 데이터와 HTML 화면을 아주 쉽고 직관적인 방법으로 연결할 수 있습니다.
**'선언적 바인딩'** 은 화면이 **어떤 모습이어야 하는지만** HTML에 적어 두는 방식입니다. 그 모습을 어떻게 바꿀지는 Vue가 알아서 처리합니다.
**템플릿 구문**은 HTML에 Vue만의 특별한 문법을 추가해서 사용하는 것을 의미합니다.
:::

### Template Syntax 종류

- Text Interpolation
- Raw HTML
- Attribute Bindings
- JavaScript Expressions

### 1. Text Interpolation

- **데이터 바인딩**의 가장 기본적인 형태
- 이중 중괄호 구문 (콧수염 구문)을 사용
- 콧수염 구문은 해당 컴포넌트 인스턴스의 `msg` 속성 값으로 대체
- `msg` 속성이 변경될 때마다 업데이트 됨

```html
<p>Message: {{ msg }}</p>
```

```js
const msg = ref('Hello')
```

::: note 데이터 바인딩
자바스크립트 데이터와 HTML 화면을 동기화하여 연결하는 것
:::

### 2. Raw HTML

- 콧수염 구문은 데이터를 일반 텍스트로 해석하기 때문에 실제 HTML을 출력하려면 `v-html`을 사용해야 함
- `v-html`은 받은 문자열을 HTML로 그대로 실행. 사용자가 입력한 내용에는 절대 사용하지 않음 (**XSS 공격 위험**)

```html
<div v-html="rawHtml"></div>
```

```js
const rawHtml = ref('<span style="color:red">This should be red.</span>')
```

결과: 빨간 글씨의 `This should be red.` — 개발자 도구에서 보면 `<div>` 안에 `<span style="color:red">`가 실제 요소로 들어가 있음

### 3. Attribute Bindings

※ 이어지는 챕터에서 학습 예정

- 콧수염 구문은 HTML 속성 내에서 사용할 수 없기 때문에 `v-bind`를 사용
- HTML의 `id` 속성 값을 vue의 `dynamicId` 속성과 동기화 되도록 함
- 바인딩 값이 `null`이나 `undefined`인 경우, 해당 속성은 렌더링 요소에서 제거됨

```html
<div v-bind:id="dynamicId"></div>
```

```js
const dynamicId = ref('my-id')
```

결과: `<div id="my-id"></div>`

### 4. JavaScript Expressions

- Vue는 모든 데이터 바인딩 내에서 JavaScript 표현식의 모든 기능을 지원
- Vue 템플릿에서 **JavaScript 표현식**을 사용할 수 있는 위치
  1. 콧수염 구문 내부
  2. 모든 디렉티브의 속성 값 (`"v-"`로 시작하는 특수 속성)

::: note JavaScript 표현식
하나의 값으로 평가(계산)될 수 있는 모든 코드 조각
:::

```html
{{ number + 1 }}

{{ ok ? 'YES' : 'NO' }}

{{ message.split('').reverse().join('') }}

<div v-bind:id="`list-${id}`"></div>
```

### Expressions 주의사항

- 각 바인딩에는 **하나의 단일 표현식만 포함**될 수 있음
  - 표현식은 값으로 평가할 수 있는 코드 조각 (`return` 뒤에 사용할 수 있는 코드여야 함)
- 작동하지 않는 경우

```html
<!-- 표현식이 아닌 문(statement) -->
{{ const number = 1 }}

<!-- 제어문은 삼항 표현식을 사용해야 함 -->
{{ if (ok) { return message } }}
```

::: code 01_template_syntax.html

## Directive

**Directive** — `'v-'` 접두사가 있는 특수 속성

::: key
Directive는 'v-'접두사를 가진 특수 속성으로, DOM 요소에 특정 반응형 동작을 적용하는 명령어입니다.
`v-if`는 조건에 따라 렌더링하고, `v-for`는 배열을 반복 출력하는 등 다양한 반응형 동작을 연결합니다.
즉, JavaScript 로직을 HTML 템플릿 안에서 선언적으로 사용하여, 코드를 깔끔하고 직관적으로 유지하는 데 도움을 주는 Vue의 강력한 도구입니다.
:::

### Directive 특징

- Directive의 속성 값은 **단일 JavaScript 표현식**이어야 함 (`v-for`, `v-on`, `v-slot` 제외)
- 표현식 값(ex: `"seen"`)이 변경될 때 DOM에 반응적으로 업데이트를 적용
- `v-on`이 예외인 이유
  - `v-on`은 `count++; log()`처럼 문장(statement)도 쓸 수 있음
- 예시

```html
<p v-if="seen">Hi There</p>
```

::: tip
- 디렉티브 안에는 if 같은 문장을 쓸 수 없습니다. 하나의 값으로 귀결되는 표현식만 가능합니다.
- 문자열 리터럴을 값으로 주려면 `"'문자열'"`처럼, 따옴표로 한 번 더 감싸야 합니다.
:::

### Directive 전체 구문

- **Name(이름)**: Directive의 핵심 이름으로, 어떤 종류의 기능을 수행할지를 의미
- **Argument(전달 인자)**: Directive가 '무엇에 대해' 동작할지 알려주는 구체적인 대상
- **Modifiers(수식어)**: 점으로 표시되는 특별한 접미사로, Directive의 기본 동작을 수정할 수 있음
- **Value(값)**: Directive에 연결될 JavaScript 표현식

```
 v-on : submit . prevent = "onSubmit"
 ────   ──────   ───────    ──────────
 Name   Argument Modifiers  Value
```

| 부분 | 설명 |
|---|---|
| Name | `v-`로 시작. 약어(shorthand) 사용 시 생략 가능 |
| Argument | 콜론(`:`) 또는 약어 기호 뒤에 옴 |
| Modifiers | 앞에 점(`.`)으로 표시 |
| Value | JavaScript 표현식으로 해석됨 |

### Directive: "Arguments"

- 일부 directive는 directive 뒤에 콜론(`":"`)으로 표시되는 인자를 사용할 수 있음
- 아래 예시의 `href`는 HTML `<a>` 요소의 `href` 속성 값을 `myUrl` 값에 바인딩 하도록 하는 `v-bind`의 인자

```html
<a v-bind:href="myUrl">Link</a>
```

- 아래 예시의 `click`은 이벤트 수신할 이벤트 이름을 작성하는 `v-on`의 인자

```html
<button v-on:click="doSomething">Button</button>
```

### Directive: "Modifiers"

- `". (dot)"`로 표시되는 특수 접미사로, directive가 특별한 방식으로 바인딩되어야 함을 나타냄
- 예시의 `.prevent`는 발생한 이벤트에서 `event.preventDefault()`를 호출하도록 `v-on`에 지시하는 modifier

```html
<form v-on:submit.prevent="onSubmit">
  <input type="submit">
</form>
```

::: tip
디렉티브 하나에 여러 수식어를 이어서 붙일 수 있습니다. (예: `@click.stop.prevent`)
:::

### Built-in Directives

- `v-text`
- `v-show`
- `v-if`
- `v-for`
- …

공식 문서: <https://vuejs.org/api/built-in-directives.html>

## v-bind

**v-bind** — 하나 이상의 속성 또는 컴포넌트 데이터를 표현식에 동적으로 바인딩

::: key
v-bind는 HTML 태그의 속성을 Vue의 데이터와 실시간으로 연결해 동적으로 제어하는 directive입니다.
데이터 값에 따라 이미지, 스타일, 클래스 등을 자유롭게 변경할 수 있습니다.
:::

v-bind의 두 가지 사용처

1. Attribute Bindings
2. Class and Style Bindings

## Attribute Bindings

### Attribute Bindings (속성 바인딩)

- HTML의 속성 값을 Vue의 상태 속성 값과 동기화

```html
<!-- v_bind.html -->
<img v-bind:src="imageSrc">
<a v-bind:href="myUrl">Move to url</a>
```

- **v-bind shorthand (약어)** — `':'` (colon)

```html
<img :src="imageSrc">
<a :href="myUrl">Move to url</a>
```

::: tip
Vue 3.4+: 속성 이름과 변수 이름이 같으면 값 생략 가능 — `<img :src>` == `<img :src="src">`
:::

### Dynamic attribute name (동적 인자 이름)

- 대괄호(`[ ]`)로 감싸서 directive argument에 JavaScript 표현식을 사용할 수 있음
- 표현식에 따라 동적으로 평가된 값이 최종 argument 값으로 사용됨

```html
<button :[key]="myValue"></button>
```

::: warn
대괄호 안에 작성하는 이름은 반드시 **소문자**로 작성 (HTML 파일에 템플릿을 직접 작성할 때. `.vue` 파일에서는 제약 없음)
:::

::: tip
- 대괄호 안의 값이 `null`이면, 해당 속성이나 이벤트 리스너가 아예 제거되는 특징이 있습니다.
- 대괄호 안에는 띄어쓰기나 따옴표를 쓸 수 없습니다.
:::

### Attribute Bindings 예시

```html
<!-- v_bind.html -->
<img v-bind:src="imageSrc">
<a v-bind:href="myUrl">Move to url</a>
<img :src="imageSrc">
<a :href="myUrl">Move to url</a>
<p :[dynamicattr]="dynamicValue">...</p>
```

```js
const app = createApp({
  setup() {
    const imageSrc = ref('https://picsum.photos/200')
    const myUrl = ref('https://www.google.co.kr/')
    const dynamicattr = ref('title')
    const dynamicValue = ref('Hello Vue.js')
    return {
      imageSrc,
      myUrl,
      dynamicattr,
      dynamicValue
    }
  }
})

app.mount('#app')
```

::: code 02_v_bind.html

## Class and Style Bindings

### Class and Style Bindings (클래스와 스타일 바인딩)

- `class`와 `style`은 모두 HTML 속성이므로 다른 속성과 마찬가지로 `v-bind`를 사용하여 동적으로 문자열 값을 할당할 수 있음
- Vue는 `class` 및 `style` 속성 값을 `v-bind`로 사용할 때 **객체** 또는 **배열**을 활용하여 작성할 수 있도록 함
  - ➤ 단순히 문자열 연결을 사용하여 이러한 값을 생성하는 것은 번거롭고 오류가 발생하기 쉽기 때문

### Class and Style Bindings가 가능한 경우

- Binding HTML Classes
  - 1.1 Binding to Objects
  - 1.2 Binding to Arrays
- Binding Inline Styles
  - 2.1 Binding to Objects
  - 2.2 Binding to Arrays

### 1.1 Binding HTML Classes: Binding to Objects (1/3)

- 객체를 `:class`에 전달하여 클래스를 동적으로 전환할 수 있음
- 예시 1 — `isActive`의 Boolean 값에 의해 `active` 클래스의 존재가 결정됨

```html
<!-- binding_html_classes.html -->
<div :class="{ active: isActive }">Text</div>
```

```js
const isActive = ref(true)
```

변환 후 실제로 웹에서 출력되는 태그 모습: `<div class="active">Text</div>`

### 1.1 Binding HTML Classes: Binding to Objects (2/3)

- 객체에 더 많은 필드를 포함하여 여러 클래스를 전환할 수 있음
- 예시 2 — `:class` directive를 일반 클래스 속성과 함께 사용 가능

```js
const isActive = ref(false)
const hasInfo = ref(true)
```

```html
<div class="static" :class="{ active: isActive, 'text-primary': hasInfo }">Text</div>
```

변환 후: `<div class="static text-primary">Text</div>`

### 1.1 Binding HTML Classes: Binding to Objects (3/3)

- inline 방식이 아닌 반응형 변수를 활용해 객체를 한번에 작성하는 방법
- 예시 3

```js
const isActive = ref(false)
const hasInfo = ref(true)

// ref 안에 넣은 ref(isActive)는 꺼낼 때 .value 없이 자동으로 풀림
const classObj = ref({
  active: isActive,
  'text-primary': hasInfo
})
```

```html
<div class="static" :class="classObj">Text</div>
```

변환 후: `<div class="static text-primary">Text</div>`

### 1.2 Binding HTML Classes: Binding to Arrays (1/2)

- `:class`를 배열에 바인딩하여 클래스 목록을 적용할 수 있음
- 예시 1

```js
const activeClass = ref('active')
const infoClass = ref('text-primary')
```

```html
<div :class="[activeClass, infoClass]">Text</div>
```

변환 후: `<div class="active text-primary">Text</div>`

### 1.2 Binding HTML Classes: Binding to Arrays (2/2)

- 배열 구문 내에서 객체 구문을 사용하는 경우
- 예시 2

```js
const isActive = ref(false)
const infoClass = ref('text-primary')
```

```html
<div :class="[{ active: isActive }, infoClass]">Text</div>
```

변환 후: `<div class="text-primary">Text</div>`

::: code 03_binding_html_classes.html

### 2.1 Binding Inline Styles: Binding to Objects (1/3)

- `:style`은 HTML의 style 속성에 JavaScript 객체를 바인딩하는 것을 지원
- 예시 1

```js
// binding_inline_styles.html
const activeColor = ref('crimson')
const fontSize = ref(50)
```

```html
<div :style="{ color: activeColor, fontSize: fontSize + 'px' }">Text</div>
```

변환 후: `<div style="color: crimson; font-size: 50px;">Text</div>`

### 2.1 Binding Inline Styles: Binding to Objects (2/3)

- 실제 CSS에서 사용하는 것처럼 `:style`은 kebab-cased 키 문자열도 지원 (단, **camelCase 작성을 권장**)
- 예시 2

```html
<div :style="{ color: activeColor, 'font-size': fontSize + 'px' }">Text</div>
```

변환 후: `<div style="color: crimson; font-size: 50px;">Text</div>`

### 2.1 Binding Inline Styles: Binding to Objects (3/3)

- inline 방식이 아닌 반응형 변수를 활용해 객체를 한번에 작성하는 방법
- 예시 3

```js
const activeColor = ref('crimson')
const fontSize = ref(50)
const styleObj = ref({
  color: activeColor,
  fontSize: fontSize.value + 'px'
})
```

```html
<div :style="styleObj">Text</div>
```

변환 후: `<div style="color: crimson; font-size: 50px;">Text</div>`

::: tip
- `.value`로 꺼낸 값은 그 순간의 복사본입니다.
- 다른 값에 따라 계속 다시 계산되어야 하는 객체는 다음 시간에 배울 `computed`로 만듭니다.
:::

### 2.2 Binding Inline Styles: Binding to Arrays

- 여러 스타일 객체를 배열에 작성해서 `:style`을 바인딩할 수 있음
- 작성한 객체는 병합되어 동일한 요소에 적용 (같은 속성이 겹치면 **뒤에 오는 객체가 우선**)
- 예시

```js
const styleObj2 = ref({
  color: 'blue',
  border: '1px solid black'
})
```

```html
<div :style="[styleObj, styleObj2]">Text</div>
```

변환 후: `<div style="color: blue; font-size: 50px; border: 1px solid black;">Text</div>`

::: code 04_binding_inline_styles.html

### v-bind 종합

공식 문서: <https://vuejs.org/api/built-in-directives.html#v-bind>

## v-on (Event Handling)

**v-on** — DOM 요소에 이벤트 리스너를 연결 및 수신

::: key
버튼 클릭, 키보드 입력 등 사용자의 이벤트를 감지하고, 지정된 코드를 실행시키는 디렉티브입니다.
사용자와 웹 페이지가 서로 상호작용할 수 있도록 만드는 핵심적인 역할을 하며,
'버튼을 누르면 A를 실행하세요.'와 같은 로직을 구현합니다.
:::

### v-on 구성

- DOM 요소에 이벤트 리스너를 연결 및 수신

```html
v-on:event="handler"
```

- **v-on shorthand (약어)** — `'@'`

```html
@event="handler"
```

- **handler 종류**
  1. **Inline handlers** : 이벤트가 트리거 될 때 실행 될 JavaScript 코드
  2. **Method handlers** : 컴포넌트에 정의된 메서드 이름

### 1. Inline handlers

- Inline handlers는 주로 간단한 로직에 사용
- 복잡한 표현식이 들어가면 템플릿에서 코드를 이해하기 어려워 짐
- 재사용이 불가능해 유지보수가 어려움

```js
// event_handling.html
const count = ref(0)
```

```html
<button @click="count++">Add 1</button>
<p>Count: {{ count }}</p>
```

### 2. Method Handlers (1/2)

- 메서드 핸들러는 `setup`에 정의된 메서드를 호출하는 방식
- 로직이 복잡할 경우, Method를 분리하면 템플릿이 간결해지고 코드를 재사용하기 좋음
- Inline handlers로는 불가능한 대부분의 상황에서 사용

```js
const increase = function () {
  count.value += 1
}
```

```html
<button @click="increase">Hello</button>
```

### 2. Method Handlers (2/2)

- `@click="myFunc"`처럼 괄호 없이 메서드 이름만 연결하면, 핸들러의 첫 번째 인자로 DOM의 **event 객체**가 자동으로 전달 됨

::: note event 객체
이벤트 발생 시, 이벤트 상세 정보를 담아 전달되는 객체
:::

```js
const name = ref('Alice')
const myFunc = function (event) {
  console.log(event)
  console.log(event.currentTarget)
  console.log(`Hello ${name.value}!`)
}
```

```html
<button @click="myFunc">Hello</button>
```

콘솔 출력: `PointerEvent {isTrusted: true, ...}` / `<button>Hello</button>` / `Hello Alice!`

::: tip
- `currentTarget` ➔ 이벤트 리스너가 붙어 있는 요소
- `target` ➔ 실제로 클릭된 요소
:::

### 사용자 지정 인자 전달

- 기본 이벤트 대신 사용자 지정 인자를 전달할 수도 있음

```js
const greeting = function (message) {
  console.log(message)
}
```

```html
<button @click="greeting('hello')">Say hello</button>
<button @click="greeting('bye')">Say bye</button>
```

콘솔: `hello` / `bye`

- ➤ event 객체도 인자로 같이 받고 싶을 때는 어떻게 할까?

### Inline Handlers에서의 event 인자 접근 (1/2)

- Inline Handlers에서 원래 DOM 이벤트에 접근하기
- `$event` 변수를 사용하여 메서드에 전달

```js
const warning = function (message, event) {
  console.log(message)
  console.log(event)
}
```

```html
<button @click="warning('경고입니다', $event)">Warning</button>
```

콘솔: `경고입니다.` / `PointerEvent {isTrusted: true, ...}`

### Inline Handlers에서의 event 인자 접근 (2/2)

- `$event` 변수를 전달하는 **위치는 상관 없음**

```js
const danger = function (msg1, event, msg2) {
  console.log(msg1)
  console.log(event)
  console.log(msg2)
}
```

```html
<button @click="danger('위험', $event, '합니다')">Danger</button>
```

콘솔: `위험` / `PointerEvent {...}` / `합니다`

::: code 05_event_handling.html

## Modifiers

### Event Modifiers

- Vue는 Event Modifiers를 제공하여, `event.preventDefault()`와 같은 코드를 메서드 안에 직접 작성할 필요가 없도록 함
- 대신 `stop`, `prevent`, `self` 등 다양한 **modifiers**를 제공
- 이는 메서드 로직을 순수하게 데이터 관련 처리에만 집중시키기 위함

::: note Modifiers
디렉티브 뒤에 점(.)으로 붙여, 특별한 동작을 추가하는 기능
:::

```html
<form @submit.prevent="onSubmit">...</form>
<a @click.stop.prevent="onLink">...</a>
```

::: warn
Modifiers는 chained 되게끔 작성할 수 있으며, 이때는 **작성된 순서로 실행**되기 때문에 작성 순서에 유의
:::

| 코드 | 동작 |
|---|---|
| `@click.prevent.self` | 자기 자신과 **자식 요소** 클릭의 기본 동작까지 모두 막음 |
| `@click.self.prevent` | **자기 자신을 클릭했을 때만** 기본 동작을 막음 |

### Event Modifiers 예시1

- form 요소에서 submit 이벤트가 발생하면, submit 이벤트의 기본 동작을 취소하고 `onSubmit` 메서드를 호출

```html
<form @submit.prevent="onSubmit">
  <input type="submit">
</form>
```

```js
const onSubmit = function () {
  console.log('onSubmit')
}
```

결과: 페이지가 새로고침되지 않고 콘솔에 `onSubmit`만 출력

### Event Modifiers 예시2

```html
<div v-on:click="detectBubble">
  <a href="https://www.google.com/">onLink</a><br>
  <a @click.prevent="onLink" href="https://www.google.com/">onLink</a><br>
  <a @click.stop.prevent="onLink" href="https://www.google.com/">onLink</a>
</div>
```

```js
const detectBubble = function () {
  console.log('detectBubble')
}

const onLink = function () {
  console.log('onLink')
}
```

::: note 버블링
한 요소의 이벤트가 부모, 조상 요소로 퍼져나가는 현상
:::

**(1/3) 첫번째 a 태그 클릭 시**
- **버블링** 현상으로 인해 `detectBubble` 메서드가 호출되고 google 페이지로 이동

**(2/3) 두번째 a 태그 클릭 시** — 콘솔: `onLink` → `detectBubble`
- `click` 이벤트로 인해 `onLink` 메서드 호출
- 버블링 현상으로 인해 `detectBubble` 메서드가 호출
- `prevent` modifier로 인해 a 태그 이벤트의 기본 동작이 취소되어 페이지가 이동하지 않음

**(3/3) 세번째 a 태그 클릭 시** — 콘솔: `onLink`
- `click` 이벤트로 인해 `onLink` 메서드 호출
- `stop` modifier로 인해 버블링 현상이 중단되어 `detectBubble` 메서드가 호출되지 않음
- `prevent` modifier로 인해 a 태그 이벤트의 기본 동작이 취소되어 페이지가 이동하지 않음

### 버블링과 .stop / .prevent 정리

- `stop`은 이벤트 전파 차단, `prevent`는 브라우저 기본 동작 취소 ➔ **서로 다른 개념**

| 버블링 (기본 동작) | `@click.stop="inner"` | `@submit.prevent` |
|---|---|---|
| `div @click="outer"` 안의 `button @click="inner"` 클릭<br>① inner 실행 ⇒ ② 부모로 전파 ⇒ ③ outer 실행<br>콘솔: inner, outer | `event.stopPropagation()`<br>① inner 실행 ⇒ **부모 전파 차단**<br>콘솔: inner<br>"이 클릭은 여기서 끝" | `event.preventDefault()`<br>브라우저 **기본 동작** 취소<br>(form 제출 ⇒ 새로고침 X, a 태그 ⇒ 이동 X)<br>전파와 무관 - 둘은 다른 개념 |

### Key Modifiers

- 키보드 이벤트를 수신할 때 특정 키에 관한 별도 modifiers를 사용할 수 있음
- 예시1 — Enter 키가 입력 되었을 때만 `onSubmit` 이벤트를 호출하기

```html
<input @keyup.enter="onSubmit">
```

- 예시2 — Ctrl + Enter로 댓글 등록하기

```html
<textarea @keydown.ctrl.enter="submitComment"></textarea>
```

### v-on 종합

공식 문서: <https://vuejs.org/api/built-in-directives.html#v-on>

| Modifier | 동작 |
|---|---|
| `.stop` | `event.stopPropagation()` 호출 |
| `.prevent` | `event.preventDefault()` 호출 |
| `.capture` | 캡처 모드로 이벤트 리스너 추가 |
| `.self` | 이벤트가 이 요소 자신에서 발생했을 때만 핸들러 실행 |
| `.{keyAlias}` | 특정 키에서만 핸들러 실행 |
| `.once` | 핸들러를 최대 한 번만 실행 |
| `.left` / `.right` / `.middle` | 마우스 왼쪽/오른쪽/가운데 버튼 이벤트에서만 실행 |
| `.passive` | `{ passive: true }`로 DOM 이벤트 연결 |

## Form Input Bindings

### Form Input Bindings (폼 입력 바인딩)

- form을 처리할 때 사용자가 input에 입력하는 값을 실시간으로 JavaScript 상태에 동기화해야 하는 경우 (**양방향 바인딩**)
- 양방향 바인딩 방법 2가지
  1. `v-bind`와 `v-on`을 함께 사용
  2. `v-model` 사용

### 1. v-bind와 v-on을 함께 사용

1. `v-bind`로 input 요소의 `value` 속성을 반응형 변수에 연결
2. `v-on`으로 input 이벤트가 발생할 때마다, input의 현재 값을 반응형 변수에 저장

```js
// form_input_bindings.html
const inputText1 = ref('')
const onInput = function (event) {
  inputText1.value = event.currentTarget.value
}
```

```html
<p>{{ inputText1 }}</p>
<input :value="inputText1" @input="onInput">
```

### v-bind + v-on 양방향 흐름

- `:value`는 데이터 ➔ 화면, `@input`은 화면 ➔ 데이터 / 두 방향을 합친 축약형이 `v-model`

**양방향 바인딩: `v-model` = `:value` + `@input`**

| 데이터 | ⇄ | input 요소 |
|---|---|---|
| `const inputText = ref('')` | `:value="inputText"` : 데이터 ⇒ 화면<br>`@input` : 화면 ⇒ 데이터 | 사용자 입력: "안녕"<br>이벤트 객체의 `event.target.value` |

```html
<input :value="inputText" @input="onInput">  ≈  <input v-model="inputText">
```

※ 한글(IME)은 조합 중 input 값 반영 시점이 다를 수 있음 - v-model은 조합 완료 후 갱신

::: code 06_form_input_bindings.html

## v-model

**v-model** — form input 요소 또는 컴포넌트에서 양방향 바인딩을 만듦

::: key
v-model은 input과 같은 폼 요소의 값과 Vue의 데이터를 실시간으로 동기화 시키는 directive입니다.
사용자의 입력이 즉시 데이터에 반영되고, 데이터의 변경이 즉시 화면에 반영되는 양방향 연결을 만드는 핵심적인 역할을 합니다.
'이 input의 값은 항상 이 데이터와 같아야 한다'와 같은 동기화 규칙을 구현합니다.
:::

- 사용자 입력 데이터와 반응형 변수를 실시간 동기화

```js
const inputText2 = ref('')
```

```html
<p>{{ inputText2 }}</p>
<input v-model="inputText2">
```

::: tip
- 한글처럼 글자를 **조합하는 중에는** v-model이 업데이트되지 않습니다. (마지막 글자가 조합이 끝나야 반영됨)
- 검색창 자동완성처럼 **한 글자마다 반응해야 하는 기능**에서만 v-bind와 v-on 방법을 사용하면 됩니다.
:::

## v-model 활용

### v-model과 다양한 입력(input) 양식

- `v-model`은 단순 Text input 뿐만 아니라 다양한 타입의 사용자 입력 방식과 함께 사용 가능
  - **Checkbox**
  - **Select**
  - Radio
  - textarea
  - …

| 요소 | 연결하는 속성 | 감지하는 이벤트 |
|---|---|---|
| text input, textarea | `value` | `input` |
| checkbox, radio | `checked` | `change` |
| select | `value` | `change` |

### Checkbox 활용 (1/2)

1. 단일 체크박스와 boolean 값 활용

```js
// v_model.html
const checked = ref(false)
```

```html
<input type="checkbox" id="checkbox" v-model="checked">
<label for="checkbox">{{ checked }}</label>
```

결과: 체크하면 `☑ true`, 해제하면 `☐ false`

### Checkbox 활용 (2/2)

2. 여러 체크박스와 배열 활용
   - 초기 반응형 변수를 배열로 초기화
   - 해당 배열에는 현재 선택된 체크박스의 값이 포함됨

```js
const checkedNames = ref([])
```

```html
<div>Checked names: {{ checkedNames }}</div>
<input type="checkbox" id="alice" value="Alice" v-model="checkedNames">
<label for="alice">Alice</label>
<input type="checkbox" id="bella" value="Bella" v-model="checkedNames">
<label for="bella">Bella</label>
```

결과: `Checked names: []` → 둘 다 체크하면 `Checked names: [ "Alice", "Bella" ]`

### Select 활용

- select에서 v-model 표현식의 초기 값이 어떤 option과도 일치하지 않는 경우, select 요소는 **"선택되지 않은(unselected)"** 상태로 렌더링 됨

```js
const selected = ref('')
```

```html
<div>Selected: {{ selected }}</div>
<select v-model="selected">
  <option disabled value="">Please select one</option>
  <option>Alice</option>
  <option>Bella</option>
  <option>Cathy</option>
</select>
```

결과: `Selected:` (선택 전) → Cathy 선택 시 `Selected: Cathy`

### v-model 수식어

| 수식어 | 동작 | 이런 때 사용 |
|---|---|---|
| `.lazy` | input 대신 change 시점에 반영<br>(입력을 마치고 포커스를 옮길 때) | 입력 중간값이 필요 없을 때 |
| `.number` | 입력값을 숫자로 변환<br>(parseFloat 실패 시 문자열 그대로) | 나이, 수량 |
| `.trim` | 앞뒤 공백 제거 | 아이디, 제목 |

```html
<input v-model.lazy="msg">
<input v-model.number="age">
<input v-model.trim="title">
```

::: note
- `type="number"`인 input에는 `.number`가 자동 적용됨
- 수식어는 v-on처럼 이어 붙일 수 있음 (예: `v-model.trim.lazy`)
:::

::: code 07_v_model.html

### v-model 종합

공식 문서: <https://vuejs.org/api/built-in-directives.html#v-model>

- Limited to: `<input>`, `<select>`, `<textarea>`, components
- Modifiers: `.lazy` (change 이벤트 수신), `.number` (숫자로 변환), `.trim` (공백 제거)

## 참고: 접두어 $

### '$' 접두어가 붙은 변수

- Vue 인스턴스 내에서 사용할 수 있도록 Vue가 제공하는 공용 프로퍼티
- 사용자가 지정한 반응형 변수나 메서드와 구분하기 위함
- ➤ 주로 Vue 인스턴스 내부 상태를 다룰 때 사용

::: tip
- 내가 만드는 데이터와 메서드 이름에 `'$'`나 `'_'` 접두사를 사용하지 않는 것이 좋습니다.
- `'_'`로 시작하는 속성은 내부용이므로 직접 사용하면 안됩니다. 예고 없이 변경될 수 있습니다.
:::

## 참고: IME

### IME (Input Method Editor)

- 사용자가 입력 장치에서 기본적으로 사용할 수 없는 문자(비영어권 언어)를 입력할 수 있도록 하는 운영 체제 구성 프로그램
- 일반적으로 키보드 키보다 자모가 더 많은 언어에서 사용해야 함
- IME가 활성화된 상태(예: 한글 조합 중)에서 input 이벤트가 발생하는 방식과 v-model의 업데이트 방식이 충돌하여, 의도치 않은 동작이 발생할 수 있음

::: tip
- v-model에 `.lazy` 수식어를 붙이면 문제를 해결할 수 있지만 데이터가 실시간으로 반영되지 않고, 사용자가 입력을 마친 후 다른 곳을 클릭하는 등 포커스를 잃었을 때 한 번에 반영됩니다.
- 한글 입력 중 Enter로 무언가를 실행하면 **두 번 실행**되는 경우가 있습니다. 이때는 `event.isComposing`이 true인 이벤트를 무시합니다.
:::

## 참고: Ref Unwrap 주의사항

### 템플릿에서의 unwrap 시 주의사항 (1/2)

- 템플릿에서의 unwrap은 ref가 setup에서 반환된 객체의 **최상위 속성일 경우에만** 적용

```js
const object = { id: ref(0) }
```

```html
{{ object.id + 1 }}  <!-- [object Object]1 -->
```

- `[object Object]` 이 출력되는 이유
  - `object`는 최상위 속성이지만 `object.id`는 그렇지 않음
  - 표현식을 평가할 때 `object.id`가 unwrap 되지 않고 ref 객체로 남아 있기 때문
  - 해결 방법은?

### 템플릿에서의 unwrap 시 주의사항 (2/2)

- 이 문제를 해결하기 위해서는, id를 객체에서 분해하여 최상위 속성으로 만들어야 함

```js
const object = { id: ref(0) }
const { id } = object
```

```html
{{ id + 1 }}  <!-- 1 -->
```

- 단, ref가 `"{{ }}"`의 최종 평가 값인 경우는 unwrap 가능

```html
{{ object.id }} <!-- 0 -->   ===   {{ object.id.value }} <!-- 0 -->
```

::: code 99_ref_unwrap.html

## 실습

| Vue directive | Dynamically data binding |
|---|---|
| 2800. 다양한 directive 연습하기 - 1 | 2802. 전시 정보 페이지 만들기 - 기본 정보 입력 |
| 2801. 다양한 directive 연습하기 - 2 | 3094. 동적 데이터 바인딩과 이벤트 핸들링 |
| | 3095. 양방향 데이터 바인딩 |

## 확인 문제

각 문제에 올바른 답안을 생각해봅시다.

1. `v-` 접두사가 붙는 Vue의 특수 속성은?
   a) 함수  b) 컴포넌트  c) 디렉티브  d) 이벤트
2. HTML 속성을 데이터에 동적으로 연결하는 디렉티브는?
   a) `v-on`  b) `v-model`  c) `v-if`  d) `v-bind`
3. `v-bind` 디렉티브의 약어(shorthand)는?
   a) `@`  b) `#`  c) `$`  d) `:`
4. 클래스를 동적으로 적용하는 방법은?
   a) `class="{{ isActive ? 'active' : '' }}"`  b) `:class="{ active: isActive }"`  c) `v-bind:class="isActive"`  d) `class="=isActive"`
5. DOM 이벤트를 수신하는 디렉티브는?
   a) `v-on`  b) `v-bind`  c) `v-model`  d) `v-for`
6. `v-on` 디렉티브의 약어(shorthand)는?
   a) `:`  b) `@`  c) `&`  d) `!`
7. 이벤트의 기본 동작을 막는 수식어(modifier)는?
   a) `.stop`  b) `.capture`  c) `.prevent`  d) `.self`
8. 인라인 핸들러에서 event 객체에 접근하는 방법은?
   a) `event`  b) `this.event`  c) `$event`  d) `Event`
9. 폼 요소에 양방향 바인딩을 만드는 디렉티브는?
   a) `v-text`  b) `v-bind`  c) `v-on`  d) `v-model`
10. `v-model`은 내부적으로 어떤 디렉티브들의 조합인가요?
    a) `v-if`와 `v-else`  b) `v-for`와 `v-bind`  c) `v-bind`와 `v-on`  d) `v-show`와 `v-text`
11. 태그 내용(텍스트) 자리에 데이터를 표시하는 '구문(문법)'은?
    a) `v-show`  b) `{{ }}`  c) `v-html`  d) `v-bind`
12. 디렉티브의 인자를 동적으로 지정하는 방법은?
    a) `:[dynamicArg]="value"`  b) `v-bind.dynamicArg="value"`  c) `v-bind="dynamicArg: value"`  d) `v-bind[dynamicArg]="value"`

<details><summary>정답 및 해설</summary>

**1.** c) 디렉티브 **2.** d) v-bind **3.** d) `:` **4.** b) `:class="{ active: isActive }"` **5.** a) v-on **6.** b) `@` **7.** c) .prevent **8.** c) $event **9.** d) v-model **10.** c) v-bind와 v-on **11.** b) `{{ }}` **12.** a) `:[dynamicArg]="value"`

1. 디렉티브는 `v-` 접두사를 가진 특수 속성으로, DOM에 특정 반응형 동작을 적용하는 명령어입니다.
2. `v-bind`는 HTML 태그의 속성 값을 Vue의 데이터와 동적으로 연결(바인딩)하는 역할을 합니다.
3. `v-bind`는 콜론(`:`) 기호를 사용하여 `:src="imageSrc"`와 같이 짧게 표현할 수 있습니다.
4. 객체 구문을 사용하면 데이터의 참/거짓 값에 따라 클래스를 동적으로 추가하거나 제거할 수 있습니다.
5. `v-on`은 클릭, 입력 등 DOM 이벤트가 발생했을 때 지정된 JavaScript 코드를 실행합니다.
6. `v-on`은 `@` 기호를 사용하여 `@click="myFunc"`와 같이 짧게 표현할 수 있습니다.
7. `.prevent` 수식어는 `event.preventDefault()`를 호출하여 form 제출 등의 기본 동작을 막습니다.
8. 인라인 핸들러에서 메서드에 인자를 전달할 때, 특별 변수인 `$event`를 사용해 DOM 이벤트를 전달할 수 있습니다.
9. `v-model`은 사용자의 입력과 Vue 데이터를 실시간으로 동기화하는 양방향 바인딩을 생성합니다.
10. `v-model`은 `:value`로 데이터를 연결하고 `@input`으로 데이터 변경을 감지하는 축약형입니다. (텍스트 입력 기준)
11. 콧수염 구문(`{{ }}`)은 데이터 바인딩의 가장 기본적인 형태로, 데이터를 일반 텍스트로 표시합니다.
12. 대괄호(`[]`)를 사용하여 JavaScript 표현식의 결과값을 디렉티브의 인자로 사용할 수 있습니다.

</details>

## 활동 정리

### 핵심 키워드

| 개념 | 설명 | 예시 |
|---|---|---|
| 템플릿 구문 | HTML 기반의 Vue 전용 구문 | `{{ msg }}`, `<div v-if>` |
| 디렉티브 (Directive) | `v-` 접두사가 있는 특수 속성 | `<p v-if="seen">` |
| v-bind | HTML 속성을 동적으로 바인딩 | `<img :src="imageSrc">` |
| v-on | DOM 이벤트 수신 및 핸들러 연결 | `<button @click="myFunc">` |
| 이벤트 수식어 | 이벤트 동작을 제어하는 특별 접미사 | `@submit.prevent="onSubmit"` |
| v-model | 폼 요소에 양방향 바인딩 설정 | `<input v-model="message">` |
| 데이터 바인딩 | JS 데이터와 HTML 화면을 동기화 | `{{ msg }}` |

### 오늘 공부한 내용 요약 및 정리

- **템플릿 구문 (Template Syntax)**
  - Vue가 HTML을 기반으로 사용하는 특별한 문법
  - 이를 통해 DOM과 Vue 인스턴스의 데이터를 선언적으로 연결(바인딩) 가능
- **디렉티브 (Directive)**
  - `v-` 접두사가 붙은 특수 속성으로, DOM에 특정 반응형 동작을 적용하는 명령어
  - 디렉티브의 값으로는 단일 JavaScript 표현식만 사용 가능
- **v-bind (데이터 바인딩)**
  - `v-bind`는 HTML 태그의 속성 값을 Vue의 데이터와 동적으로 연결하는 디렉티브
  - 약어(shorthand)는 콜론(`:`)을 사용
  - `v-bind`를 사용하면 데이터 값의 변경에 따라 `src`, `href` 같은 HTML 속성을 실시간으로 업데이트 가능
  - 클래스와 스타일 바인딩
    - class와 style 속성에 `v-bind`를 사용하면, 객체나 배열을 활용해 여러 클래스와 스타일을 조건부로 동적 적용할 수 있어 편리
- **v-on (이벤트 핸들링)**
  - `v-on`은 click, submit과 같은 DOM 이벤트가 발생했을 때 지정된 JavaScript 코드를 실행하는 디렉티브
  - 약어(shorthand)는 `@` 기호를 사용
  - 이벤트 수식어 (Modifiers)
    - `.prevent` (기본 동작 방지), `.stop` (이벤트 전파 중단)과 같이 디렉티브 뒤에 점(`.`)으로 붙여 이벤트의 동작을 제어하는 특별한 접미사
- **v-model (폼 입력 양방향 바인딩)**
  - `v-model`은 `<input>`, `<textarea>`, `<select>` 같은 폼 요소에서 사용하며, 사용자의 입력과 Vue 데이터를 실시간으로 동기화하는 양방향 바인딩을 생성
  - 사용자가 입력 필드에 값을 입력하면 연결된 데이터가 즉시 업데이트되고, 데이터 값이 변경되면 입력 필드의 값도 자동으로 변경
  - 사실 `v-model`은 `v-bind`로 값을 연결하고 `v-on`으로 입력 이벤트를 감지하여 값을 변경하는 두 동작을 합친 축약형

### 처음 질문으로 돌아가기

**HTML 속성 앞에 붙는 v- 라는 접두사는 무엇을 의미할까요?**

1. HTML 태그의 속성 값을 Vue의 데이터와 동적으로 연결 → **`v-bind`**
2. 버튼 클릭과 같은 사용자의 이벤트를 감지하고 지정된 함수를 실행 → **`v-on`**
3. `<input>`과 같은 폼(Form) 요소의 값과 데이터를 실시간으로 동기화 → **`v-model`**
