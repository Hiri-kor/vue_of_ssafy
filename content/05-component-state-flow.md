## 학습 시작 & 학습 목표

> **"Todo List를 만든다고 상상해봅시다. 전체 목록은 부모가, 각 항목은 자식이 보여줍니다.
> 이 둘은 어떻게 협력할까요?"**

1. 부모는 자식에게 '오늘 할 일'의 내용이 무엇인지 `______` 로 알려줍니다.
2. 자식 내의 '삭제' 버튼이 눌리면, 그 사실을 부모에게 `______` 으로 알려주고, 실제 목록에서 해당 항목을 지우도록 요청해야 합니다.

- 이번 시간에는 이처럼 컴포넌트 협업의 기본기를 학습해 봅시다.

<details><summary>정답 보기</summary>

1. `props` 2. `emit`

</details>

### 학습 목표

- Props를 통해 부모에서 자식으로 데이터를 전달할 수 있다.
- 자식 컴포넌트에서 `defineProps`를 사용하여 props를 선언한다.
- `v-bind`를 사용해 부모의 동적 데이터를 props로 전달한다.
- 자식에서 부모로 이벤트를 보내기 위해 emit을 사용한다.
- `defineEmits`로 이벤트를 선언하고 emit 함수로 발신한다.
- 부모 컴포넌트에서 `v-on`을 사용해 자식 이벤트를 수신한다.
- emit 이벤트 발신 시 부모 컴포넌트로 데이터를 전달한다.

### 목차

| Passing Props | Component Events | 참고 |
|---|---|---|
| Props<br>Props 선언<br>Props 세부사항<br>Props 활용 | Emit<br>이벤트 발신 및 수신<br>emit 이벤트 선언<br>이벤트 전달<br>이벤트 세부사항<br>emit 이벤트 활용 | 정적 & 동적 props 주의사항<br>Props & Emit 객체 선언 문법<br>컴포넌트 v-model |

## Props

### 동일한 데이터, 하지만 다른 컴포넌트 (1/2)

- 동일한 사진 데이터가 한 화면에 다양한 위치에서 여러 번 출력되고 있음 (예: SNS의 프로필 사진이 상단바·게시글 작성란·댓글 등에 반복)
- 하지만 해당 페이지를 구성하는 컴포넌트가 여러 개라면 각 컴포넌트가 개별적으로 동일한 데이터를 관리해야 할까?
- 그렇다면 사진을 변경 해야 할 때 모든 컴포넌트에 대해 변경 요청을 해야 함
- ➤ **"공통된 부모 컴포넌트에서 관리하자"**

### 동일한 데이터, 하지만 다른 컴포넌트 (2/2)

- 부모는 자식에게 데이터를 전달 (**Pass Props**)
- 자식은 자신에게 일어난 일을 부모에게 알림 (Emit event)

```
        Parent
   Pass Props ↓   ↑ Emit Events
        Child
```

### Props

**Props** — 부모 컴포넌트로부터 자식 컴포넌트로 데이터를 전달하는데 사용되는 사용자 지정 특성

::: key
Props는 **부모** 컴포넌트가 **자식** 컴포넌트에게 데이터를 전달할 때 사용하는 특별한 속성입니다.
데이터는 부모에서 자식으로 한 방향으로만 흐르며, 자식 컴포넌트는 전달받은 props를 직접 수정해서는 안 됩니다. (읽기 전용)
이 방식을 통해 재사용 가능한 컴포넌트를 만들고, 부모가 어떤 데이터를 전달하느냐에 따라 자식의 내용과 모습을 다르게 설정할 수 있습니다.
:::

### Props 특징

- 부모의 데이터가 업데이트되면 자식에게 전달되지만, **그 반대는 불가능**
- 또한 부모 컴포넌트가 업데이트될 때마다 이를 사용하는 자식 컴포넌트의 모든 props가 최신 값으로 업데이트 됨
- ➤ 부모 컴포넌트에서만 변경하고 이를 내려 받는 자식 컴포넌트는 자연스럽게 갱신

::: warn
자식 컴포넌트 내부에서 props를 재할당하면 경고와 함께 무시됨 (읽기 전용)
:::

::: tip
- 자식이 부모 속성을 바꾸려면, props를 수정하지 말고 이후 배울 emit을 이용해서 부모에게 알려야 합니다.
- 객체/배열 props는 자식에서 내부 값을 바꾸면 부모의 원본도 바뀌니, 매우 주의해야 합니다.
:::

### One-Way Data Flow

- 모든 props는 자식 속성과 부모 속성 사이에 **하향식 단방향 바인딩**을 형성 (one-way-down binding)
- 단방향인 이유
  - 하위 컴포넌트가 실수로 상위 컴포넌트의 상태를 변경하여 앱에서의 데이터 흐름을 이해하기 어렵게 만드는 것을 방지하기 위함 (무한 루프, 디버깅 난이도 상승 등)
  - 데이터 흐름의 **"일관성"** 및 **"예측 가능성"** 을 높이는 것이 목표

## Props 선언

### 사전 준비 (1/4)

1. vue 프로젝트 생성 - 마지막 질문(Skip all example code ...?)에서 **Yes** 선택
2. 생성된 `main.js` 확인 (CSS import·예시 컴포넌트 없이 시작하므로 삭제 작업 불필요)

```js
// main.js
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```

※ Single File Components 교재 "프로젝트 생성 시 선택 가이드" 참고 (마지막 질문만 Yes)

3. `App.vue` 기존 내용을 지우고 App > Parent > ParentChild 컴포넌트 관계 작성

### 사전 준비 (2/4) — App 컴포넌트 작성

```vue
<!-- App.vue -->

<template>
  <div>
    <Parent />
  </div>
</template>

<script setup>
  import Parent from '@/components/Parent.vue'
</script>
```

### 사전 준비 (3/4) — Parent 컴포넌트 작성

```vue
<!-- Parent.vue -->

<template>
  <div>
    <h1>Parent</h1>
    <ParentChild />
  </div>
</template>

<script setup>
  import ParentChild from '@/components/ParentChild.vue'
</script>
```

### 사전 준비 (4/4) — ParentChild 컴포넌트 작성

```vue
<!-- ParentChild.vue -->

<template>
  <div>
    <h2>ParentChild</h2>
  </div>
</template>

<script setup>
</script>
```

### Props 작성

- 부모 컴포넌트 Parent에서 자식 컴포넌트 ParentChild에 보낼 props 작성

```
my-msg = "message"
───────   ─────────
props 이름  props 값
```

```vue
<!-- Parent.vue -->

<template>
  <div>
    <h1>Parent</h1>
    <ParentChild my-msg="message" />
  </div>
</template>
```

### Props 선언

- 부모 컴포넌트에서 내려 보낸 props를 사용하기 위해서는 자식 컴포넌트에서 명시적인 props 선언이 필요
- `defineProps()`를 사용하여 props를 선언

```vue
<script setup>
  defineProps()
</script>
```

::: note
`defineProps()`, `defineEmits()`는 import 없이 쓰는 **컴파일러 매크로** (Vue가 빌드할 때 알아서 처리 ➔ import 문 불필요)
:::

- `defineProps()`에 전달하는 인자의 형태에 따라 선언 방식이 나뉨
  1. "문자열 배열"을 사용한 선언
  2. "객체"를 사용한 선언

### 1. 문자열 배열을 사용한 선언

- 배열의 문자열 요소로 props 선언
- 문자열 요소의 이름은 전달된 props의 이름

```vue
<!-- ParentChild.vue -->

<script setup>
  defineProps(['myMsg'])
</script>
```

### 2. 객체를 사용한 선언

- 각 객체 속성의 키가 전달받은 props 이름이 됨
- 객체 속성의 값은 해당 데이터의 타입에 맞는 생성자 함수(String, Number 등)여야 함

```vue
<!-- ParentChild.vue -->

<script setup>
  defineProps({
    myMsg: String
  })
</script>
```

::: tip 가급적 "객체를 사용한 선언"을 사용하는 것을 권장합니다.
- 각 prop에 대해 상세한 규칙(유효성 검사)를 설정하여 컴포넌트의 안정성을 높여줍니다.
- 객체 구문은 그 자체로 컴포넌트의 설명서 역할을 하므로, 코드를 통해 명확하게 의사소통이 가능합니다.
:::

### props 데이터 사용

- props 선언 후 **템플릿**에서 변수처럼, JS에서는 props 객체 또는 구조분해로 접근 가능

```vue
<!-- ParentChild.vue -->
<template>
  <div>
    <h2>ParentChild</h2>
    <!-- 템플릿에서 활용해야하는 경우-->
    <p>{{ myMsg }}</p>
  </div>
</template>

<script setup>
  // JS에서 props 데이터를 활용해야하는 경우
  const props = defineProps({ myMsg: String })
  console.log(props.myMsg)

  // 또는 구조분해 할당으로 꺼내 쓰기 (반응형 유지)
  // const { myMsg } = defineProps({ myMsg: String })
  // console.log(myMsg)
</script>
```

```vue
<!-- Parent.vue -->
<template>
  <div>
    <ParentChild my-msg="message" />
  </div>
</template>
```

DevTools: `<ParentChild>`의 props → `myMsg: "message"`

### 한 단계 더 props 내려 보내기 (1/5)

- ParentChild 컴포넌트를 부모로 갖는 ParentGrandChild 컴포넌트 생성

```vue
<!-- ParentGrandChild.vue -->

<template>
  <div></div>
</template>

<script setup>
</script>
```

### 한 단계 더 props 내려 보내기 (2/5)

- ParentGrandChild 컴포넌트를 ParentChild 컴포넌트에 등록

```vue
<!-- ParentChild.vue -->

<template>
  <div>
    <h2>ParentChild</h2>
    <p>{{ myMsg }}</p>
    <ParentGrandChild />
  </div>
</template>

<script setup>
  import ParentGrandChild from '@/components/ParentGrandChild.vue'
  defineProps({
    myMsg: String,
  })
</script>
```

### 한 단계 더 props 내려 보내기 (3/5)

- ParentChild 컴포넌트에서 **Parent로 부터 받은 props인 myMsg**를 **ParentGrandChild에게 전달**

```vue
<!-- ParentChild.vue -->

<template>
  <div>
    <h2>ParentChild</h2>
    <p>{{ myMsg }}</p>
    <ParentGrandChild :my-msg="myMsg" />
  </div>
</template>
```

※ v-bind를 사용한 동적 props (이어지는 챕터에서 진행)

### 한 단계 더 props 내려 보내기 (4/5)

- ParentGrandChild 컴포넌트에서 ParentChild로 전달한 `my-msg`를 **props 선언 후 접근**

```vue
<!-- ParentGrandChild.vue -->

<template>
  <div>
    <p>{{ myMsg }}</p>
  </div>
</template>

<script setup>
  defineProps({
    myMsg: String,
  })
</script>
```

### 한 단계 더 props 내려 보내기 (5/5) — 출력 결과 확인

- ParentGrandChild가 받아서 출력하는 props은 Parent에 정의 되어있는 props이며, Parent가 props을 변경할 경우 이를 전달받고 있는 ParentChild, ParentGrandChild에서도 모두 업데이트 됨

화면: `message` / `message` — DevTools: `<App>` > `<Parent>` > `<ParentChild>` > `<ParentGrandChild>` (props: `myMsg: "message"`)

::: code ParentGrandChild

## Props 세부사항

1. Props Name Casing (Props 이름 컨벤션)
2. Static Props 와 Dynamic Props

### 1. Props Name Casing

- 부모 템플릿에서 전달 시 (HTML 속성) → **kebab-case** (`my-msg`)

```vue
<ParentChild my-msg="message" />
```

- 자식 스크립트에서 선언 시 (JavaScript) → **camelCase** (`myMsg`)

```vue
<template>
  <div>
    <p>{{ myMsg }}</p>
  </div>
</template>

<script setup>
  defineProps({
    myMsg: String,
  })
</script>
```

### 2. Static props & Dynamic props (1/3)

- 지금까지 작성한 것은 Static(정적) props
- **v-bind**를 사용하여 **동적으로 할당된 props**를 사용할 수 있음

::: note v-bind
하나 이상의 속성 또는 컴포넌트 데이터를 표현식에 동적 바인딩
:::

::: tip 동적 할당이 뭔가요?
- 고정된 값을 전달하는 것이 아닌, 바뀌는 데이터를 연결하는 것입니다.
- 이는 곧 부모의 데이터와 자식의 속성을 실시간으로 연결하는 것을 의미합니다.
:::

### 2. Static props & Dynamic props (2/3)

- **Parent** 컴포넌트에 Dynamic props 정의하고, **ParentChild** 컴포넌트에 선언 및 출력

```vue
<!-- Parent.vue -->

<template>
  <div>
    <ParentChild
      my-msg="message"
      :dynamic-props="name"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  const name = ref('Alice')
</script>
```

```vue
<!-- ParentChild.vue -->

<template>
  <div>
    <p>{{ myMsg }}</p>
    <p>{{ dynamicProps }}</p>
  </div>
</template>

<script setup>
  defineProps({
    myMsg: String,
    dynamicProps: String,
  })
</script>
```

흐름: ① Parent에서 `name` ref 정의 → ② `:dynamic-props="name"`으로 전달 → ③ ParentChild에서 선언 후 출력

### 2. Static props & Dynamic props (3/3) — Dynamic props 출력 확인

화면: `message` / `message` / `Alice` — DevTools: ParentChild props → `dynamicProps: "Alice"`, `myMsg: "message"`

## Props 활용

### v-for와 함께 사용하여 반복되는 요소를 props로 전달하기 (1/3)

- ParentItem 컴포넌트 생성 및 Parent의 하위 컴포넌트로 등록

```vue
<!-- ParentItem.vue -->

<template>
  <div>
  </div>
</template>

<script setup>
</script>
```

```vue
<!-- Parent.vue -->

<template>
  <div>
    <ParentItem />
  </div>
</template>

<script setup>
  import ParentItem from '@/components/ParentItem.vue'
</script>
```

### v-for와 함께 사용하여 반복되는 요소를 props로 전달하기 (2/3)

- 데이터 정의 및 `v-for` 디렉티브의 반복 요소로 활용
- 각 반복 요소를 props로 내려 보내기

```vue
<!-- Parent.vue -->

<script setup>
  const items = ref([
    { id: 1, name: '사과' },
    { id: 2, name: '바나나' },
    { id: 3, name: '딸기' }
  ])
</script>

<template>
  <div>
    <ParentItem
      v-for="item in items"
      :key="item.id"
      :my-prop="item"
    />
  </div>
</template>
```

```vue
<!-- ParentItem.vue -->

<template>
  <div>
    <p>{{ myProp.id }}</p>
    <p>{{ myProp.name }}</p>
  </div>
</template>

<script setup>
  defineProps({
    myProp: Object
  })
</script>
```

### v-for와 함께 사용하여 반복되는 요소를 props로 전달하기 (3/3)

- props 선언 및 출력 결과 확인

화면: `message`, `Alice`, `message`, `1 사과`, `2 바나나`, `3 딸기` — DevTools: `<Parent>` 아래 `<ParentChild>`, `<ParentItem key=1>`, `<ParentItem key=2>`, `<ParentItem key=3>`

::: code ParentItem

## Emit

### 동일한 데이터, 하지만 다른 컴포넌트

- 부모는 자식에게 데이터를 전달 (Pass Props)
- 자식은 자신에게 일어난 일을 부모에게 알림 (**Emit event**)

### Emit

**`$emit()`** — 자식 컴포넌트가 이벤트를 발생시켜 부모 컴포넌트로 데이터를 전달하는 메서드

::: key
**emit**은 자식 컴포넌트가 부모 컴포넌트에게 특정 이벤트가 발생했음을 알리고 데이터를 전달하는 기능입니다.
'내려가는' 데이터 흐름인 Props와 반대로 '**올라가는**' 이벤트를 만들어, 컴포넌트 간의 완전한 상호작용을 가능하게 합니다.
:::

::: note
- **Props**는 부모가 보낸 **택배** : 열어서 쓸 수만 있고, 내용을 바꾸려면 보낸 사람(부모)에게 요청해야 함
- **Emit**은 자식이 부모에게 거는 **전화** : "이름 바꿔 주세요"라고 요청만 하고, 실제로 바꾸는 건 부모
:::

### emit 메서드

```js
$emit(event, ...args)
```

- 자식 컴포넌트가 이벤트를 발생시켜 부모 컴포넌트에게 신호를 보내고 데이터를 전달하는 기능
- `event` — 커스텀 이벤트 이름
- `args` — 추가 인자

::: tip '$' 표기
- Vue가 템플릿에 미리 넣어 둔 내장 속성·메서드를 가리킵니다.
- 예) Basic Syntax에서 쓴 `$event`, 오늘 배우는 `$emit`, 다음에 배울 `$route`
:::

## 이벤트 발신 및 수신

### 이벤트 발신 및 수신 (Emitting and Listening to Events)

1. `$emit`을 사용하여 템플릿 표현식에서 직접 사용자 정의 이벤트를 발신

```vue
<!-- 자식 컴포넌트 -->
<button @click="$emit('someEvent')">클릭</button>
```

2. 부모 컴포넌트에서는 `v-on` (또는 `@`)을 사용하여 이벤트를 수신할 수 있음

```vue
<!-- 부모 컴포넌트-->
<ParentComp @some-event="someCallback" />
```

### 이벤트 발신 및 수신하기 (1/2)

- ParentChild에서 `someEvent`라는 이름의 사용자 정의 이벤트를 발신

```vue
<!-- ParentChild.vue -->
<template>
  <div>
    <button @click="$emit('someEvent')">클릭</button>
  </div>
</template>
```

### 이벤트 발신 및 수신하기 (2/2)

- ParentChild의 부모 Parent는 v-on을 사용하여 발신된 **이벤트를 수신**
- 수신 후 처리할 **콜백함수** 호출

```vue
<!-- Parent.vue -->
<template>
  <div>
    <ParentChild
      @some-event="someCallback"
      my-msg="message"
      :dynamic-props="name" />
  </div>
</template>

<script setup>
  const someCallback = function () {
    console.log('ParentChild가 발신한 이벤트를 수신했어요.')
  }
</script>
```

콘솔: `ParentChild가 발신한 이벤트를 수신했어요.`

## emit 이벤트 선언

- `defineEmits()`를 사용하여 발신할 이벤트를 선언
- props와 마찬가지로 `defineEmits()`에 작성하는 인자의 데이터 타입에 따라 선언 방식이 나뉨
  1. 배열 (기본)
  2. 객체 (이벤트 인자를 검사하고 싶을 때 - 교재 67 페이지 참고)
- `defineEmits()`는 `<script setup>` 내에서 이벤트를 발신하기 위한 **emit 함수를 반환** (템플릿의 `$emit`과 달리 `<script setup>`에서는 직접 접근할 수 없기 때문)

### emit 이벤트 선언 활용

- 이벤트 선언 방식으로 추가 버튼 작성 및 결과 확인

```vue
<!-- ParentChild.vue -->

<template>
  <div>
    <button @click="buttonClick">클릭</button>
  </div>
</template>

<script setup>
  // emit 이벤트 선언 (배열방식)
  const emit = defineEmits(['someEvent'])

  const buttonClick = function () {
    emit('someEvent')
  }
</script>
```

```vue
<!-- Parent.vue -->

<template>
  <div>
    <ParentChild
      @some-event="someCallback"
      my-msg="message"
      :dynamic-props="name" />
  </div>
</template>

<script setup>
  const someCallback = function () {
    console.log('ParentChild가 발신한 이벤트를 수신했어요.')
  }
</script>
```

## 이벤트 전달

### 이벤트 인자 (Event Arguments)

1. ParentChild에서 이벤트를 발신하여 Parent로 추가 인자 전달하기

```js
// 자식 컴포넌트
const emit = defineEmits(['emitArgs'])

const emitArgs = function () {
  emit('emitArgs', 1, 2, 3)
}
```

2. ParentChild에서 발신한 이벤트를 Parent에서 수신

```js
// 부모 컴포넌트
const getNumbers = function (...args) {
  console.log(args)
  console.log(`ParentChild가 전달한 추가인자 ${args}를 수신했어요.`)
}
```

### 이벤트 인자 전달 활용 (1/3)

1. ParentChild에서 이벤트를 발신하여 Parent로 추가 인자 전달하기

```vue
<!-- ParentChild.vue -->

<template>
  <div>
    <button @click="emitArgs">추가 인자 전달</button>
  </div>
</template>

<script setup>
const emit = defineEmits(['emitArgs'])

const emitArgs = function () {
  emit('emitArgs', 1, 2, 3)
}
</script>
```

### 이벤트 인자 전달 활용 (2/3)

2. ParentChild에서 발신한 이벤트를 Parent에서 수신

```vue
<!-- Parent.vue -->

<template>
  <div>
    <ParentChild
      @emit-args="getNumbers"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ParentChild from '@/components/ParentChild.vue'

const getNumbers = function (...args) {
  console.log(args)
  console.log(`ParentChild가 전달한 추가인자 ${args}를 수신했어요.`)
}
</script>
```

### 이벤트 인자 전달 활용 (3/3) — 결과 확인

콘솔: `(3) [1, 2, 3]` / `ParentChild가 전달한 추가인자 1,2,3를 수신했어요.`

## 이벤트 세부사항

### Event Name Casing

- 선언 및 발신 시 (→ **camelCase**)

```vue
<button @click="$emit('someEvent')">클릭</button>

<script setup>
  const emit = defineEmits(['someEvent'])

  emit('someEvent')
</script>
```

- 부모 컴포넌트에서 수신 시 (→ **kebab-case**)

```vue
<ParentChild @some-event="..." />
```

## emit 이벤트 활용

### emit 이벤트 실습 (1/4)

- 목표: 최하단 컴포넌트 ParentGrandChild에서 Parent 컴포넌트의 name 변수 변경 요청하기

```
App
 └ Parent
    └ ParentChild      ▲ emit
       └ ParentGrandChild
```

1. ParentGrandChild에서 이름 변경을 요청하는 이벤트 발신

```vue
<!-- ParentGrandChild.vue -->

<template>
  <div>
    <button @click="updateName">이름 변경</button>
  </div>
</template>

<script setup>
  const emit = defineEmits(['updateName'])
  const updateName = function () {
    emit('updateName')
  }
</script>
```

### emit 이벤트 실습 (2/4)

2. 이벤트 수신 후 이름 변경을 요청하는 이벤트 발신 (ParentChild → Parent)

```vue
<!-- ParentChild.vue -->

<template>
  <div>
    <ParentGrandChild :my-msg="myMsg" @update-name="updateName" />
  </div>
</template>

<script setup>
  import ParentGrandChild from '@/components/ParentGrandChild.vue'

  const emit = defineEmits(['someEvent', 'emitArgs', 'updateName'])

  const updateName = function () {
    emit('updateName')
  }
</script>
```

::: note
ParentChild는 이벤트를 직접 쓰지 않고 위로 전달만 함 (릴레이)
➔ 단계가 깊어질수록 늘어나는 이 코드는 State Management(Pinia) 수업에서 해결
:::

### emit 이벤트 실습 (3/4)

3. 이벤트 수신 후 이름 변수 변경 메서드 호출 (해당 변수를 props으로 받는 모든 곳에서 자동 업데이트)

```vue
<!-- Parent.vue -->
<template>
  <div>
    <ParentChild @update-name="updateName" :dynamic-props="name" />
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import ParentChild from '@/components/ParentChild.vue'

  const name = ref('Alice')
  const updateName = function () {
    name.value = 'Bella'
  }
</script>
```

### emit 이벤트 실습 (4/4)

4. 버튼 클릭 후 결과 확인 — `이름 변경` 버튼 클릭 시 `Alice` → **`Bella`** 로 변경

::: code src/components/Parent.vue

## 참고: 정적 & 동적 props 주의사항

- 첫 번째는 정적 props로 문자열 `"1"`을 전달
- 두 번째는 동적 props로 숫자 `1`을 전달

```vue
<!-- 1 -->
<SomeComponent num-props="1" />

<!-- 2 -->
<SomeComponent :num-props="1" />

<!-- 3: 문자열 "false" (참으로 취급) -->
<SomeComponent is-done="false" />

<!-- 4: boolean false -->
<SomeComponent :is-done="false" />
```

::: warn
- boolean도 마찬가지 - 문자열 `"false"`는 비어 있지 않은 문자열이라 if문에서 참(true)
- 숫자·boolean·배열·객체를 넘길 때는 반드시 `:`(v-bind) 사용
- Boolean 타입으로 선언한 props는 `<SomeComponent is-done />`처럼 값 없이 쓰면 `true`
:::

## 참고: Props & Emit 객체 선언 문법

### Props 선언 시 "객체 선언 문법"을 권장하는 이유

- 컴포넌트의 의도를 명확히 하여 가독성을 높이고, 다른 개발자가 잘못된 타입의 데이터를 전달했을 때 콘솔에 경고를 출력하여 실수를 방지
- 추가로 props에 대한 유효성 검사로써 활용 가능

```js
defineProps({
  // 여러 타입 허용
  propB: [String, Number],
  // 문자열 필수
  propC: {
    type: String,
    required: true
  },
  // 기본 값을 가지는 숫자형
  propD: {
    type: Number,
    default: 10
  }, ...
})
```

공식 문서: <https://vuejs.org/guide/components/props.html#prop-validation>

### emit 이벤트도 "객체 선언 문법"으로 작성 가능

- emit 이벤트 또한 객체 구문으로 선언 된 경우 유효성을 검사할 수 있음

```js
const emit = defineEmits({
  // 유효성 검사 없음
  click: null,
  // submit 이벤트 유효성 검사
  submit: ({ email, password }) => {
    if (email && password) {
      return true
    } else {
      console.warn('submit 이벤트가 옳지 않음')
      return false
    }
  }
})

const submitForm = function (email, password) {
  emit('submit', { email, password })
}
```

공식 문서: <https://vuejs.org/guide/components/events.html#events-validation>

## 참고: 컴포넌트 v-model

### 컴포넌트 v-model (1/2)

- 컴포넌트에도 v-model 사용 가능 - 자식은 `defineModel()`로 부모의 값과 바로 연결

```vue
<!-- Parent.vue -->
<template>
  <div>
    <p>Parent : {{ searchText }}</p>
    <ParentInput v-model="searchText" />
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import ParentInput from '@/components/ParentInput.vue'

  const searchText = ref('')
</script>
```

```vue
<!-- ParentInput.vue -->

<template>
  <div>
    <p>ParentInput : {{ model }}</p>
    <input v-model="model">
  </div>
</template>

<script setup>
  // 부모의 v-model과 연결된 ref
  const model = defineModel()
</script>
```

::: note
- 자식에서 model 값이 바뀌면 부모 searchText도 변경 (양방향)
- `defineModel()`도 import 없이 쓰는 매크로
:::

### 컴포넌트 v-model (2/2)

- 컴포넌트 v-model은 오늘 배운 **props(아래로) + emit(위로)** 를 한 번에 연결하는 축약형

| 위치 | 작성하는 코드 | 실제로 하는 일 |
|---|---|---|
| 부모 | `v-model="searchText"` | `:model-value="searchText"` (props 내려 주기) + `@update:model-value="..."` (emit 받기) |
| 자식 | `const model = defineModel()` | modelValue props 선언 + update:modelValue emit 선언을 한 줄로 처리 |

::: note
Basic Syntax 01의 "`v-model` = `v-bind` + `v-on`"과 같은 원리 (컴포넌트에서는 props + emit)
:::

공식 문서: <https://vuejs.org/guide/components/v-model.html>

### 컴포넌트 v-model 데이터 흐름

- 부모 ➔ 자식은 props(`modelValue`), 자식 ➔ 부모는 emit(`update:modelValue`)

**컴포넌트 v-model = props(아래로) + emit(위로)**

| Parent.vue | ⇄ | ParentInput.vue |
|---|---|---|
| `const searchText = ref('')`<br>`<ParentInput v-model="searchText" />` | `:model-value="searchText"` (props) →<br>← `@update:model-value` (emit) | `const model = defineModel()`<br>`<input v-model="model">`<br>입력 ⇒ model 변경 ⇒ 부모로 emit |

Basic Syntax: `v-model` = `:value` + `@input` ⇒ 컴포넌트: `v-model` = `:model-value` + `@update:model-value`

::: code ParentInput

## 실습

| Props | Emit |
|---|---|
| 3103. 쇼핑 애플리케이션 만들기 - 상품 목록 출력 1 | 3105. 쇼핑 애플리케이션 만들기 - 장바구니 추가 및 삭제 |
| 3104. 쇼핑 애플리케이션 만들기 - 상품 목록 출력 2 | 2755. 컴포넌트간 데이터 전송하기 2 |
| 2754. 컴포넌트간 데이터 전송하기 1 | 2760. 명함 관리 서비스 만들기 - 명함 생성 컴포넌트 |
| 2758. 명함 관리 서비스 만들기 - 명함 삭제 기능 | |

## 확인 문제

각 문제에 올바른 답안을 생각해봅시다.

1. Props에 대한 설명으로 가장 올바른 것은?
   a) 자식에서 부모로 데이터를 전달하는 속성  b) 부모에서 자식으로 데이터를 전달하는 속성  c) 컴포넌트 간 양방향 데이터 전달 속성  d) 컴포넌트 내부에서만 사용하는 데이터
2. 자식 컴포넌트의 `<script setup>`에서 props를 선언하는 함수는?
   a) `defineProps()`  b) `getProps()`  c) `setProps()`  d) `defineEmits()`
3. 부모의 반응형 데이터를 자식에게 동적으로 전달하는 방법은?
   a) `static-prop="data"`  b) `v-on:prop="data"`  c) `v-bind:prop="data"`  d) `v-model:prop="data"`
4. Props 이름 컨벤션으로 올바른 것은?
   a) 전달(kebab-case), 선언(kebab-case)  b) 전달(camelCase), 선언(kebab-case)  c) 전달(PascalCase), 선언(camelCase)  d) 전달(kebab-case), 선언(camelCase)
5. 자식 컴포넌트가 전달받은 props를 직접 수정하면 안 되는 이유는?
   a) 성능이 저하되기 때문에  b) 단방향 데이터 흐름 원칙에 위배되기 때문에  c) 에러가 발생하지 않기 때문에  d) 부모 컴포넌트가 알 수 없기 때문에
6. 자식 컴포넌트가 부모에게 이벤트를 알리는 방법은?
   a) Props  b) Emit  c) Watch  d) Computed
7. `<script setup>`에서 발신할 이벤트를 선언하는 함수는?
   a) `defineProps()`  b) `createEmit()`  c) `defineEmits()`  d) `sendEvent()`
8. 부모 컴포넌트에서 자식의 이벤트를 수신하는 디렉티브는?
   a) `v-bind`  b) `v-on`  c) `v-if`  d) `v-model`
9. 자식이 부모에게 데이터를 함께 전달하는 방법으로 올바른 것은?
   a) `emit('myEvent', data)`  b) `emit('myEvent').data`  c) `props.myEvent = data`  d) `emit(data, 'myEvent')`
10. v-for를 사용하여 여러 자식 컴포넌트를 렌더링할 때, 각 항목의 데이터를 어떻게 전달해야 하나요?
    a) v-model을 사용한다.  b) 동적 props를 사용한다.  c) 정적 props를 사용한다.  d) emit을 사용한다.

<details><summary>정답 및 해설</summary>

**1.** b) 부모에서 자식으로 데이터를 전달하는 속성 **2.** a) defineProps() **3.** c) `v-bind:prop="data"` **4.** d) 전달(kebab-case), 선언(camelCase) **5.** b) 단방향 데이터 흐름 원칙에 위배되기 때문에 **6.** b) Emit **7.** c) defineEmits() **8.** b) v-on **9.** a) `emit('myEvent', data)` **10.** b) 동적 props를 사용한다.

1. Props는 부모 컴포넌트가 자식에게 데이터를 전달하는 단방향 데이터 흐름의 핵심입니다.
2. `defineProps()` 매크로를 사용하여 부모로부터 전달받을 props를 명시적으로 선언해야 합니다.
3. `v-bind` (또는 약어 `:`)를 사용하여 부모의 동적인 데이터를 props로 전달할 수 있습니다.
4. HTML 속성에서는 kebab-case(my-msg), JavaScript에서는 camelCase(myMsg)로 작성합니다.
5. 데이터 흐름을 예측하기 어렵게 만드는 것을 방지하기 위해 props는 읽기 전용으로 사용해야 합니다.
6. 자식은 emit을 통해 특정 이벤트가 발생했음을 부모에게 알리고 데이터를 전달할 수 있습니다.
7. `defineEmits()`는 컴포넌트가 발신할 이벤트를 명시적으로 선언하고, emit 함수를 반환합니다.
8. `v-on` (또는 약어 `@`) 디렉티브를 사용하여 자식 컴포넌트가 발신한 이벤트를 수신하고 처리합니다.
9. emit 함수의 첫 번째 인자는 이벤트 이름, 두 번째부터는 전달할 데이터를 순서대로 작성합니다.
10. v-for의 각 반복 아이템을 `:my-prop="item"`과 같이 동적 props로 전달해야 합니다.

</details>

## 활동 정리

### 핵심 키워드

| 개념 | 설명 | 예시 |
|---|---|---|
| props | 부모가 자식에게 데이터를 전달하는 속성 | `<ParentChild :my-msg="parentData">` |
| 단방향 데이터 흐름 | 데이터는 부모에서 자식으로만 흐름 | Props는 자식에게 읽기 전용으로 전달됨 |
| defineProps | 자식에서 전달받을 props를 선언 | `defineProps({ myMsg: String })` |
| 동적 props | v-bind로 반응형 데이터를 전달 | `<ParentItem :my-prop="item">` |
| $emit | 자식이 부모에게 이벤트를 발신 | `<button @click="$emit('event')">` |
| defineEmits | 발신할 이벤트를 script에서 선언 | `const emit = defineEmits(['myEvent'])` |
| 이벤트 전달 | emit으로 부모에게 데이터를 전달 | `emit('myEvent', data)` |

### 오늘 공부한 내용 요약 및 정리

- **Props (1/2)**
  - 부모 컴포넌트가 자식 컴포넌트에게 데이터를 전달할 때 사용하는 특별한 속성
  - 자식 컴포넌트는 전달받은 props를 직접 수정할 수 없으며, 읽기 전용으로 사용하는 것을 권장
  - 자식 컴포넌트
    - `defineProps()` 매크로를 사용해 전달받을 props를 선언
    - 문자열 배열 `['myMsg']` 또는 객체 `{ myMsg: String }` 형태로 선언
    - 유효성 검사를 위해 객체 형식이 권장
- **Props (2/2)**
  - 부모 컴포넌트 — 자식 컴포넌트 태그에 속성처럼 props를 전달
  - Props 이름 컨벤션 — HTML 템플릿에서는 kebab-case (my-msg)로, JavaScript 스크립트에서는 camelCase (myMsg)로 작성함
  - 정적 vs 동적 Props
    - 정적 Props: 고정된 문자열 값을 전달 (`my-msg="hello"`)
    - 동적 Props: v-bind (또는 약어 `:`)를 사용하여 부모의 반응형 데이터를 전달 (`:my-msg="parentData"`)
- **Emit**
  - 자식 컴포넌트가 부모 컴포넌트에게 특정 이벤트가 발생했음을 알리고 데이터를 함께 전달하는 기능
  - 자식 컴포넌트
    - `<script setup>` 안에서 `defineEmits()` 매크로를 사용해 발신할 이벤트를 선언
    - `defineEmits()`는 emit 함수를 반환하며, 이 함수를 호출해 이벤트를 발신(`emit('eventName', data)`)
  - 부모 컴포넌트
    - v-on (또는 약어 `@`) 디렉티브를 사용해 자식이 발신한 이벤트를 수신 (`@event-name="handlerMethod"`)
    - 자식이 emit으로 전달한 데이터는 부모의 핸들러 메서드에서 매개변수로 받을 수 있음

### 처음 질문으로 돌아가기

**"Todo List를 만든다고 상상해봅시다. 전체 목록은 부모가, 각 항목은 자식이 보여줍니다. 이 둘은 어떻게 협력할까요?"**

1. 부모는 자식에게 '오늘 할 일'의 내용이 무엇인지 **Props** 로 알려줍니다.
2. 자식 내의 '삭제' 버튼이 눌리면, 그 사실을 부모에게 **Emit** 으로 알려주고, 실제 목록에서 해당 항목을 지우도록 요청해야 합니다.

- 이처럼 Props는 위에서 아래로, Emit은 아래에서 위로 흐르는 **'단방향 데이터 흐름'** 은 Vue를 예측 가능하고 안정적으로 만드는 핵심 원칙입니다.
- 이제 우리는 이 원칙을 사용해 컴포넌트들을 체계적으로 조립할 수 있습니다.
