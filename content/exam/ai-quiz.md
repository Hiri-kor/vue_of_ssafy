<!--
AI 예상 문제 (사이트의 "AI 예상 문제" 탭에 표시되는 파일)
- 이 주석 아래에 다른 AI가 만든 결과를 그대로 붙여 넣기 → node scripts/build.mjs → 커밋 → push
- 생성 프롬프트와 형식 규칙: content/exam/ai-quiz-prompt.md
- "## 객관식", "## 단답형", "## 서술형" 제목이 오른쪽 목차에 표시됩니다.
- 객관식은 강의 노트의 확인 문제와 같은 형식(문항 + a) b) c) d) 보기 + <details><summary>정답 및 해설</summary>)이면
  클릭형 퀴즈로 바뀝니다. 문항 사이에 빈 줄이 있으면 퀴즈로 바뀌지 않으니 주의
- 단답형·서술형은 문항마다 <details><summary>정답</summary> / <summary>모범 답안</summary> 블록을 두면
  사이트에서 직접 답을 입력하고 채점하는 문항으로 바뀝니다 (단답형: `정답` 한 줄 + "해설: …",
  서술형: 모범 답안 + "핵심 키워드: a, b, c"). 형식이 맞지 않는 문항은 접이식 블록 그대로 표시됩니다.
- 이 주석만 있고 내용이 비어 있으면 사이트에 "준비 중"으로 표시됩니다.
-->


## 객관식 · 01 Introduction of Vue

1. [01] 다음 중 현대 웹이 '무언가를 읽는 곳'에서 '무언가를 하는 곳'으로 변화함에 따라 등장한 동적 대화형 웹사이트를 부르는 용어는?
   a) 정적 문서  b) 웹 애플리케이션  c) 서버 템플릿  d) 마크업 페이지
2. [01] Vanilla JS만으로 같은 데이터(`username`)를 여러 영역에 출력할 때 발생하는 가장 큰 문제는?
   a) HTML 파일 생성이 불가능하다  b) 브라우저가 JS를 실행하지 못한다  c) 요소 선택과 값 대입 코드가 반복된다  d) JSON 데이터를 파싱할 수 없다
3. [01] SPA와 CSR 조합에서 최초 페이지 로드 이후 사용자가 다른 화면으로 전환할 때 서버가 주로 응답하는 데이터 형식은?
   a) 완성된 HTML 문서  b) CSS 스타일시트  c) JSON 데이터  d) Python 스크립트
4. [01] 다음 중 기존 Django(MPA + SSR) 방식과 비교한 Vue(SPA + CSR) 방식의 강점으로 올바른 것은?
   a) 첫 화면 로딩 속도가 항상 빠르다  b) 새로고침 없이 빠른 화면 전환을 제공한다  c) 검색 엔진 최적화(SEO)에 유리하다  d) 서버가 모든 화면을 직접 그린다
5. [01] CSR 방식에서 초기 로딩 속도가 느려질 수 있는 직접적인 이유는?
   a) JS 다운로드와 구문 분석 및 실행이 끝나야 렌더링되기 때문이다  b) 서버가 매번 전체 HTML을 생성하기 때문이다  c) 브라우저가 CSS 파일을 캐시하지 않기 때문이다  d) 한 번에 여러 개의 HTML 파일을 받아오기 때문이다
6. [01] Vue가 제공하는 두 가지 핵심 기능인 '선언적 렌더링'과 '반응성'의 흐름으로 올바른 것은?
   a) DOM을 직접 수정하면 상태가 자동 변경된다  b) 상태가 변경되면 Vue가 감지해 DOM을 자동 갱신한다  c) 서버가 DOM을 계산해 브라우저에 전달한다  d) 개발자가 매번 `querySelector`로 화면을 다시 그린다
7. [01] 다음 중 Vue의 공식 지원 및 버전 정보로 올바른 것은?
   a) Vue 2는 2023년 12월 31일에 지원이 종료되었다  b) Vue는 Google이 2020년에 처음 발표했다  c) Vue 2는 현재도 공식 지원이 유지되고 있다  d) Vue 3는 CDN 방식만 지원한다
8. [01] 컴포넌트 기반 아키텍처에서 Vue 애플리케이션의 전체 컴포넌트가 자연스럽게 이루는 구조는?
   a) 중첩된 트리 구조  b) 선형 배열 구조  c) 단방향 큐 구조  d) 순환 그래프 구조
9. [01] CDN 방식으로 Vue를 사용할 때 `const { createApp } = Vue` 코드에서 사용하는 JavaScript 문법은?
   a) 전개 구문  b) 화살표 함수  c) 나머지 매개변수  d) 구조분해할당
10. [01] `createApp()` 함수에 인자로 전달되는 객체의 역할은?
    a) HTTP 요청 설정 객체  b) CSS 스타일 정의 객체  c) 최상위(Root) 컴포넌트  d) 브라우저 히스토리 객체
11. [01] 하나의 Vue 애플리케이션 인스턴스에 대해 `app.mount()` 메서드를 호출할 수 있는 횟수는?
    a) 호출하지 않아도 자동 연결된다  b) 필요한 만큼 여러 번 호출할 수 있다  c) 컴포넌트 개수만큼 호출해야 한다  d) 한 번만 호출할 수 있다
12. [01] `setup()` 함수 안에서 선언한 반응형 변수를 `return` 객체에 포함하지 않고 템플릿에서 사용하면 어떤 결과가 나타나는가?
    a) 자동으로 전역 변수로 등록되어 정상 출력된다  b) 변수 이름 문자열이 그대로 출력된다  c) 브라우저가 자동으로 페이지를 새로고침한다  d) 화면에 표시되지 않고 콘솔에 경고가 뜬다
13. [01] `const count = ref(0)`으로 선언한 반응형 변수를 `setup()` 내부에서 1 증가시키는 올바른 코드는?
    a) `count++`  b) `count.value++`  c) `count.data++`  d) `ref(count)++`
14. [01] `ref()` 함수의 인자로 전달할 수 있는 데이터 타입으로 올바른 것은?
    a) 숫자와 문자열만 가능하다  b) 객체와 배열만 가능하다  c) 불리언 값만 가능하다  d) 어떠한 타입도 가능하다
15. [01] 템플릿에서 `ref` 변수를 `{{ message }}`처럼 `.value` 없이 사용할 수 있는 이유는?
    a) 콧수염 구문이 객체의 모든 키를 출력하기 때문이다  b) `ref`가 문자열로 자동 변환되기 때문이다  c) `mount()`가 `.value` 속성을 삭제하기 때문이다  d) 템플릿에서 자동으로 언래핑되기 때문이다
16. [01] `const message = ref('abc')`일 때 템플릿의 `<h1>{{ message.split('').reverse().join('') }}</h1>`가 화면에 출력하는 결과는?
    a) `cba`  b) `abc`  c) `['c', 'b', 'a']`  d) 문법 오류 발생
17. [01] `<input type="text" v-on:input="onInput">`에서 사용자가 입력한 값을 `onInput(event)` 함수 내부에서 `username` ref에 반영하는 올바른 코드는?
    a) `username = event.target.value`  b) `username.text = event.value`  c) `username.value = event.target.value`  d) `username.value = event.textContent`
18. [01] 다음 중 CDN 방식과 NPM(Vite) 방식의 비교로 올바른 것은?
    a) CDN 방식은 Node 설치가 필수이다  b) CDN 방식은 `<script>` 한 줄로 준비할 수 있다  c) NPM 방식은 `.html` 파일 하나로만 구성된다  d) NPM 방식은 컴포넌트 기능을 사용할 수 없다
19. [01] 다음 중 SPA의 작동 원리에 해당하지 않는 것은?
    a) 메뉴를 클릭할 때마다 새 HTML 문서를 요청한다  b) 필요한 데이터만 비동기적으로 서버에서 받아온다  c) 화면의 필요한 부분만 동적으로 갱신한다  d) 최초 로드 시 주요 리소스를 다운로드한다
20. [01] Vue와 연동할 Django 백엔드가 HTML 대신 JSON 데이터만 응답하도록 변경할 때 사용하는 기술로 노트에 언급된 것은?
    a) Django Template  b) SQLite  c) DRF  d) Jinja2

<details><summary>정답 및 해설</summary>

**1.** b) 웹 애플리케이션 **2.** c) 요소 선택과 값 대입 코드가 반복된다 **3.** c) JSON 데이터 **4.** b) 새로고침 없이 빠른 화면 전환을 제공한다 **5.** a) JS 다운로드와 구문 분석 및 실행이 끝나야 렌더링되기 때문이다 **6.** b) 상태가 변경되면 Vue가 감지해 DOM을 자동 갱신한다 **7.** a) Vue 2는 2023년 12월 31일에 지원이 종료되었다 **8.** a) 중첩된 트리 구조 **9.** d) 구조분해할당 **10.** c) 최상위(Root) 컴포넌트 **11.** d) 한 번만 호출할 수 있다 **12.** d) 화면에 표시되지 않고 콘솔에 경고가 뜬다 **13.** b) `count.value++` **14.** d) 어떠한 타입도 가능하다 **15.** d) 템플릿에서 자동으로 언래핑되기 때문이다 **16.** a) `cba` **17.** c) `username.value = event.target.value` **18.** b) CDN 방식은 `<script>` 한 줄로 준비할 수 있다 **19.** a) 메뉴를 클릭할 때마다 새 HTML 문서를 요청한다 **20.** c) DRF

1. 현대의 복잡하고 동적인 대화형 웹사이트를 웹 애플리케이션(web applications)이라고 부릅니다.
2. Vanilla JS만 사용하면 출력 위치마다 `querySelector`로 요소를 찾고 `textContent`를 대입하는 코드가 반복됩니다.
3. CSR 방식에서는 최초 HTML/JS 로드 이후 서버가 HTML 대신 요청에 필요한 JSON 데이터만 응답합니다.
4. SPA + CSR 방식은 페이지 전체 새로고침 없이 필요한 부분만 교체해 빠르고 앱 같은 사용자 경험을 제공합니다.
5. CSR은 브라우저가 JavaScript를 다운로드하고 구문 분석·실행할 때까지 페이지가 완전히 렌더링되지 않아 초기 로드가 느립니다.
6. Vue는 반응성으로 상태 변화를 감지하고 선언적 렌더링 규칙에 따라 DOM을 자동으로 업데이트합니다.
7. Vue 2는 2023년 12월 31일에 공식 지원이 종료되어 Vue 3 공식 문서를 참고해야 합니다.
8. UI를 독립적인 컴포넌트로 분할하면 자연스럽게 중첩된 컴포넌트의 트리 형태로 구성됩니다.
9. `const { createApp } = Vue`는 전역 `Vue` 객체에서 `createApp` 함수를 꺼내는 구조분해할당 문법입니다.
10. `createApp` 함수에 전달되는 객체는 다른 하위 컴포넌트를 포함할 수 있는 최상위(Root) 컴포넌트입니다.
11. 각 앱 인스턴스에 대해 `mount()` 메서드는 한 번만 호출할 수 있습니다.
12. `setup()`에서 `return`에 빠뜨린 변수를 템플릿에서 사용하면 화면에 표시되지 않고 콘솔에 경고가 뜹니다.
13. 스크립트 내부에서는 `ref` 객체의 `.value` 속성을 통해 실제 값에 접근하고 수정해야 합니다.
14. `ref()` 함수의 인자로는 숫자, 문자열, 객체, 배열 등 어떠한 타입도 전달할 수 있습니다.
15. 템플릿에서는 편의상 `ref`가 자동으로 언래핑(unwrapped)되어 `.value`를 생략할 수 있습니다.
16. 콧수염 구문 내부에는 값이 되는 단일 JavaScript 표현식을 쓸 수 있으며 `'abc'`를 뒤집어 `cba`가 출력됩니다.
17. `ref` 변수 갱신은 `.value`에 대입해야 하며 입력 요소의 현재 값은 `event.target.value`로 읽습니다.
18. CDN 방식은 별도 Node 설치 없이 `<script>` 태그 한 줄로 `.html` 파일에서 바로 시작할 수 있습니다.
19. 메뉴 클릭마다 새 HTML 문서를 요청하는 것은 MPA + SSR 방식이며 SPA는 필요한 데이터만 비동기 요청합니다.
20. Vue와 연결할 Django는 HTML 대신 JSON만 응답하는 DRF(Django REST Framework)로 전환됩니다.

</details>

## 객관식 · 02 Basic Syntax 01

21. [02] `const rawHtml = ref('<span style="color:red">Red</span>')`를 실제 빨간색 `<span>` 요소로 렌더링하기 위해 사용하는 디렉티브는?
    a) `v-text`  b) `v-bind`  c) `v-html`  d) `v-model`
22. [02] 사용자 입력값에 `v-html` 디렉티브를 절대 사용하면 안 되는 이유로 가장 적절한 것은?
    a) CSS 스타일이 적용되지 않기 때문이다  b) 반응성이 동작하지 않기 때문이다  c) 문자열 길이가 제한되기 때문이다  d) XSS 공격 위험이 있기 때문이다
23. [02] `<div v-bind:id="dynamicId"></div>`에서 `dynamicId`의 값이 `null` 또는 `undefined`일 때 렌더링되는 결과는?
    a) `<div id="null"></div>`  b) `<div></div>`  c) `<div id=""></div>`  d) 에러가 발생해 렌더링이 중단된다
24. [02] 다음 중 Vue 템플릿의 콧수염 구문(`{{ }}`) 안에서 정상적으로 작동하는 코드는?
    a) `{{ const a = 1 }}`  b) `{{ if (ok) { return msg } }}`  c) `{{ let x = number + 1 }}`  d) `{{ ok ? 'YES' : 'NO' }}`
25. [02] 다음 중 속성 값에 단일 JavaScript 표현식뿐 아니라 문장(statement)도 작성할 수 있는 예외 디렉티브에 해당하는 것은?
    a) `v-on`  b) `v-if`  c) `v-bind`  d) `v-show`
26. [02] 디렉티브 전체 구문 `v-on:submit.prevent="onSubmit"`에서 `submit`에 해당하는 구성 요소는?
    a) Argument  b) Name  c) Modifiers  d) Value
27. [02] Vue 3.4 이상에서 `<img :src="src">`와 동일하게 동작하는 축약 표기는?
    a) `<img src:>`  b) `<img :src>`  c) `<img ::src>`  d) `<img :="src">`
28. [02] HTML 파일에 템플릿을 직접 작성할 때 동적 인자 `:[dynamicAttr]="value"`에서 주의해야 할 규칙은?
    a) 대괄호 안은 반드시 대문자로 작성한다  b) 대괄호 안에 띄어쓰기를 반드시 넣는다  c) 대괄호 안에 따옴표를 반드시 넣는다  d) 대괄호 안은 반드시 소문자로 작성한다
29. [02] 동적 인자 `:[key]="myValue"`에서 `key`의 값이 `null`로 평가될 때 발생하는 동작은?
    a) `null="myValue"` 속성이 추가된다  b) 해당 속성이나 이벤트 리스너가 제거된다  c) 컴파일 에러가 발생한다  d) 기본 속성 `id`로 대체된다
30. [02] `isActive`가 `false`, `hasInfo`가 `true`일 때 `<div class="static" :class="{ active: isActive, 'text-primary': hasInfo }">Text</div>`의 렌더링 결과는?
    a) `<div class="active text-primary">Text</div>`  b) `<div class="text-primary">Text</div>`  c) `<div class="static active">Text</div>`  d) `<div class="static text-primary">Text</div>`
31. [02] `activeClass = ref('active')`, `infoClass = ref('text-primary')`일 때 `<div :class="[activeClass, infoClass]">Text</div>`의 결과는?
    a) `<div class="activeClass infoClass">Text</div>`  b) `<div class="active,text-primary">Text</div>`  c) `<div class="active text-primary">Text</div>`  d) `<div class="[active, text-primary]">Text</div>`
32. [02] `:style` 객체 바인딩에서 CSS 속성 이름을 작성할 때 Vue에서 권장하는 표기법은?
    a) PascalCase  b) SNAKE_CASE  c) dot.case  d) camelCase
33. [02] `styleObj = ref({ color: 'crimson', fontSize: '50px' })`와 `styleObj2 = ref({ color: 'blue', border: '1px solid black' })`를 `<div :style="[styleObj, styleObj2]">`로 바인딩했을 때 최종 `color` 값은?
    a) `crimson`  b) 적용되지 않음  c) `crimson blue`  d) `blue`
34. [02] `<button @click="myFunc">Hello</button>`처럼 괄호 없이 메서드 핸들러를 연결했을 때 `myFunc`의 첫 번째 인자로 자동 전달되는 것은?
    a) DOM `event` 객체  b) 컴포넌트 인스턴스  c) 버튼의 텍스트 문자열  d) `undefined`
35. [02] `event` 객체에서 이벤트 리스너가 실제로 부착된 요소를 가리키는 속성은?
    a) `event.currentTarget`  b) `event.target`  c) `event.source`  d) `event.element`
36. [02] 인라인 핸들러에서 사용자 지정 인자와 DOM 이벤트 객체를 함께 전달할 때 `$event`의 위치 규칙으로 올바른 것은?
    a) 반드시 첫 번째 인자로만 전달해야 한다  b) 반드시 마지막 인자로만 전달해야 한다  c) 전달하는 위치는 상관없다  d) 두 개 이상의 사용자 인자와는 함께 쓸 수 없다
37. [02] `@click.prevent.self`와 `@click.self.prevent`의 동작 차이로 올바른 것은?
    a) `.prevent.self`는 자기 자신과 자식 요소 클릭의 기본 동작까지 막는다  b) 두 코드는 완전히 동일하게 동작한다  c) `.self.prevent`는 모든 자식 요소의 기본 동작을 막는다  d) 수식어는 체이닝할 수 없어 둘 다 오류가 난다
38. [02] `<div @click="outer"><a @click.prevent="onLink" href="https://google.com">Link</a></div>`에서 `<a>` 태그를 클릭했을 때 콘솔 출력과 페이지 이동 결과는?
    a) `onLink`만 출력되고 이동하지 않는다  b) `onLink`, `outer` 순서로 출력되고 이동하지 않는다  c) `outer`, `onLink` 순서로 출력되고 이동한다  d) 아무것도 출력되지 않고 이동하지 않는다
39. [02] `<textarea>`에서 `Ctrl + Enter`를 눌렀을 때만 `submitComment`를 실행하는 올바른 코드는?
    a) `@keydown.ctrl+enter="submitComment"`  b) `@keyup:ctrl.enter="submitComment"`  c) `@keydown.ctrl.enter="submitComment"`  d) `@keypress.ctrl-enter="submitComment"`
40. [02] 이벤트 핸들러를 최대 한 번만 실행되도록 제한하는 `v-on` 수식어는?
    a) `.once`  b) `.only`  c) `.self`  d) `.single`
41. [02] `<input type="checkbox">`와 `v-model`을 연결할 때 내부적으로 바인딩되는 속성과 감지하는 이벤트의 조합은?
    a) `checked`와 `change`  b) `value`와 `input`  c) `value`와 `change`  d) `selected`와 `input`
42. [02] 여러 개의 체크박스를 하나의 `v-model="checkedNames"`에 연결해 선택된 항목들을 모으려 할 때 `checkedNames`의 초기값으로 올바른 것은?
    a) `ref(false)`  b) `ref('')`  c) `ref([])`  d) `ref({})`
43. [02] `<select v-model="selected">`에서 `selected`의 초기값이 어떤 `<option>`의 값과도 일치하지 않을 때 렌더링 상태는?
    a) 첫 번째 `<option>`이 자동 선택된다  b) 선택되지 않은(unselected) 상태로 렌더링된다  c) 마지막 `<option>`이 자동 선택된다  d) 콘솔 에러가 발생한다
44. [02] 한글 입력 중 검색창 자동완성처럼 글자를 조합하는 도중에도 한 글자마다 즉시 반응해야 할 때 적합한 방식은?
    a) `v-model` 기본 사용  b) `v-bind`와 `v-on`을 함께 사용  c) `v-model.lazy` 사용  d) `v-html` 사용
45. [02] `v-model` 수식어 중 입력을 마치고 포커스를 옮기는 `change` 시점에 데이터를 반영하는 수식어는?
    a) `.trim`  b) `.number`  c) `.lazy`  d) `.defer`

<details><summary>정답 및 해설</summary>

**21.** c) `v-html` **22.** d) XSS 공격 위험이 있기 때문이다 **23.** b) `<div></div>` **24.** d) `{{ ok ? 'YES' : 'NO' }}` **25.** a) `v-on` **26.** a) Argument **27.** b) `<img :src>` **28.** d) 대괄호 안은 반드시 소문자로 작성한다 **29.** b) 해당 속성이나 이벤트 리스너가 제거된다 **30.** d) `<div class="static text-primary">Text</div>` **31.** c) `<div class="active text-primary">Text</div>` **32.** d) camelCase **33.** d) `blue` **34.** a) DOM `event` 객체 **35.** a) `event.currentTarget` **36.** c) 전달하는 위치는 상관없다 **37.** a) `.prevent.self`는 자기 자신과 자식 요소 클릭의 기본 동작까지 막는다 **38.** b) `onLink`, `outer` 순서로 출력되고 이동하지 않는다 **39.** c) `@keydown.ctrl.enter="submitComment"` **40.** a) `.once` **41.** a) `checked`와 `change` **42.** c) `ref([])` **43.** b) 선택되지 않은(unselected) 상태로 렌더링된다 **44.** b) `v-bind`와 `v-on`을 함께 사용 **45.** c) `.lazy`

21. 콧수염 구문은 일반 텍스트로 해석하므로 실제 HTML로 출력하려면 `v-html` 디렉티브를 사용해야 합니다.
22. `v-html`은 전달받은 문자열을 HTML로 그대로 실행하므로 사용자 입력에 쓰면 XSS 공격 위험이 있습니다.
23. `v-bind`의 바인딩 값이 `null`이나 `undefined`이면 해당 속성은 렌더링된 요소에서 제거됩니다.
24. 콧수염 구문에는 하나의 값으로 평가되는 표현식만 가능하며 `const`나 `if` 같은 문(statement)은 삼항 표현식으로 대체해야 합니다.
25. 디렉티브 값은 단일 표현식이 원칙이나 `v-for`, `v-on`, `v-slot`은 예외이며 `v-on`에는 문장도 작성할 수 있습니다.
26. `v-on:submit.prevent="onSubmit"`에서 `v-on`은 Name, `submit`은 Argument, `.prevent`는 Modifiers, `"onSubmit"`은 Value입니다.
27. Vue 3.4 이상에서는 속성 이름과 변수 이름이 같을 때 `<img :src>`처럼 값을 생략할 수 있습니다.
28. HTML 파일에 템플릿을 직접 작성할 때 동적 인자 대괄호 안의 이름은 반드시 소문자로 작성해야 합니다.
29. 동적 인자 대괄호 안의 표현식이 `null`로 평가되면 해당 속성이나 이벤트 리스너가 제거됩니다.
30. `:class`는 일반 `class="static"`과 함께 쓸 수 있으며 `hasInfo`만 `true`이므로 `static text-primary`가 됩니다.
31. `:class`에 배열을 바인딩하면 배열 안의 반응형 변수 값들이 공백으로 구분된 클래스 목록으로 적용됩니다.
32. `:style` 객체 바인딩은 kebab-case도 지원하지만 camelCase 작성을 권장합니다.
33. `:style` 배열 바인딩에서는 객체들이 병합되며 같은 속성이 겹칠 경우 뒤에 오는 객체(`styleObj2`)가 우선합니다.
34. 괄호 없이 메서드 이름만 연결하면 첫 번째 인자로 DOM의 `event` 객체가 자동 전달됩니다.
35. `event.currentTarget`은 이벤트 리스너가 붙어 있는 요소이고 `event.target`은 실제로 클릭된 요소입니다.
36. 인라인 핸들러에서 `$event` 변수를 전달하는 위치는 매개변수 순서만 맞추면 상관없습니다.
37. 수식어는 작성 순서대로 실행되므로 `@click.prevent.self`는 자신과 자식 클릭의 기본 동작까지 모두 막습니다.
38. `.prevent`는 기본 동작(페이지 이동)만 취소하고 버블링은 막지 않으므로 `onLink` 후 `outer`가 호출됩니다.
39. `Ctrl + Enter` 조합은 키 수식어를 점으로 이어 `@keydown.ctrl.enter`로 작성합니다.
40. `.once` 수식어는 이벤트 핸들러를 최대 한 번만 실행하도록 제한합니다.
41. checkbox와 radio는 `checked` 속성에 연결되고 `change` 이벤트를 감지합니다.
42. 여러 체크박스의 선택 값을 모으려면 초기 반응형 변수를 빈 배열 `ref([])`로 선언해야 합니다.
43. `<select>`의 `v-model` 초기값이 어떤 `<option>`과도 일치하지 않으면 선택되지 않은 상태로 렌더링됩니다.
44. `v-model`은 한글 조합 중에는 갱신되지 않으므로 한 글자마다 반응해야 할 때는 `v-bind`와 `v-on`을 함께 씁니다.
45. `.lazy` 수식어는 `input` 대신 `change` 이벤트 시점에 데이터를 동기화합니다.

</details>

## 객관식 · 03 Basic Syntax 02

46. [03] `computed()` 함수가 반환하는 값의 형태로 올바른 것은?
    a) 일반 원시 값  b) 콜백 함수  c) 계산된 ref(computed ref)  d) Promise 객체
47. [03] `todos`에 의존하는 `computed` 속성 `restOfTodos`와 동일 로직의 메서드 `getRestOfTodos()`가 함께 있을 때, `todos`와 무관한 `count`를 증가시켜 화면을 다시 그리면 어떤 일이 발생하는가?
    a) 둘 다 다시 실행된다  b) `computed`만 다시 실행된다  c) 둘 다 실행되지 않는다  d) `method`만 다시 실행되고 `computed`는 캐시된 값을 반환한다
48. [03] 다음 중 `computed` 대신 `method`를 사용해야 하는 상황으로 가장 적절한 것은?
    a) 동일한 의존성을 가진 계산 결과를 템플릿 여러 곳에서 재사용할 때  b) 계산 결과의 캐싱이 필요할 때  c) 계산 과정에서 외부 인자를 전달받아야 할 때  d) 템플릿의 복잡한 삼항 연산식을 줄이고 싶을 때
49. [03] 템플릿에서 `computed` 속성 `fullName`과 메서드 `getFullName`을 호출하는 올바른 표기는?
    a) `{{ fullName }}`, `{{ getFullName() }}`  b) `{{ fullName() }}`, `{{ getFullName }}`  c) `{{ fullName.value }}`, `{{ getFullName.value() }}`  d) `{{ fullName }}`, `{{ getFullName }}`
50. [03] `<template v-if="isOk"><div>A</div><div>B</div></template>`에서 `isOk`가 `true`일 때 실제 DOM에 렌더링되는 결과는?
    a) `<div>A</div><div>B</div>`  b) `<template><div>A</div><div>B</div></template>`  c) `<div v-if="true">A</div>`  d) 아무것도 렌더링되지 않는다
51. [03] `isShow`가 `false`일 때 `<div v-show="isShow">Hello</div>`가 실제 DOM에 렌더링되는 형태는?
    a) DOM에서 완전히 제거된다  b) `<div style="display: none;">Hello</div>`  c) `<div style="visibility: hidden;">Hello</div>`  d) `<div hidden>Hello</div>`
52. [03] 다음 중 `v-show`에 대한 설명으로 틀린 것은?
    a) 초기 조건과 관계없이 항상 DOM에 렌더링된다  b) 자주 토글되는 탭 메뉴나 드롭다운에 유리하다  c) `v-else`와 함께 사용할 수 있다  d) `<template>` 요소에 사용할 수 없다
53. [03] `v-if`와 `v-show`의 비용 특성을 올바르게 짝지은 것은?
    a) `v-if`: 초기 비용 높음, 토글 비용 낮음  b) `v-show`: 초기 비용 낮음, 토글 비용 높음  c) `v-if`: 초기 비용 낮음, 토글 비용 높음  d) 둘 다 초기 비용과 토글 비용이 같다
54. [03] `<div v-for="n in 4">{{ n }}</div>`의 화면 출력 결과는?
    a) `0 1 2 3`  b) `1 2 3 4`  c) `1 2 3 4 5`  d) `0 1 2 3 4`
55. [03] 객체 `myObj = ref({ name: 'Cathy', age: 30 })`를 `<div v-for="(a, b, c) in myObj">`로 순회할 때 `a`, `b`, `c`에 차례로 들어가는 값은?
    a) 값, 키, 인덱스  b) 키, 값, 인덱스  c) 인덱스, 키, 값  d) 인덱스, 값, 키
56. [03] 중첩된 `v-for`에서 하위 `v-for` 블록의 변수 접근 범위(scope)에 대한 설명으로 올바른 것은?
    a) 상위 `v-for`의 변수에 접근할 수 없다  b) `index`만 접근할 수 있다  c) 상위 `v-for`의 변수에 접근할 수 있다  d) `props`로 전달해야만 접근할 수 있다
57. [03] `v-for`의 `:key` 속성 값으로 사용해야 하는 데이터 타입은?
    a) 객체 또는 배열  b) 불리언 또는 함수  c) `null` 또는 `undefined`  d) 숫자(number) 또는 문자열(string)
58. [03] `v-for`에서 배열의 `index`를 `:key`로 사용했을 때 배열의 맨 앞 요소를 `shift()`로 삭제하면 발생할 수 있는 문제는?
    a) 배열이 삭제되지 않는다  b) 모든 요소가 DOM에서 사라진다  c) 남은 항목의 `<input>` 입력값이나 체크 상태가 엉뚱한 항목에 남을 수 있다  d) 무한 루프에 빠진다
59. [03] 다음 중 `v-for`의 `:key`로 권장되는 값과 피해야 할 값이 올바르게 짝지어진 것은?
    a) 권장: DB 고유 ID / 피해야 함: 배열 인덱스  b) 권장: 객체 자체 / 피해야 함: DB 고유 ID  c) 권장: 배열 인덱스 / 피해야 함: UUID  d) 권장: 난수 / 피해야 함: 문자열 ID
60. [03] Vue 3에서 `<li v-for="todo in todos" v-if="!todo.isCompleted" :key="todo.id">`를 실행할 때 오류가 발생하는 이유는?
    a) `v-for`가 `v-if`보다 우선순위가 높아 조건이 무시되기 때문이다  b) `:key`는 `v-if`와 함께 쓸 수 없기 때문이다  c) `v-if`가 `v-for`보다 우선순위가 높아 `todo` 변수에 접근할 수 없기 때문이다  d) `<li>` 태그에는 `v-if`를 쓸 수 없기 때문이다
61. [03] 동일 요소에 `v-for`와 `v-if`를 함께 써야 하는 상황을 해결하는 올바른 방법 2가지는?
    a) `computed`로 필터링 또는 `<template v-for>`로 감싸 `v-if` 위치 분리  b) `watch` 사용 또는 `v-show`로 교체  c) `method` 사용 또는 `v-else` 추가  d) `onMounted` 사용 또는 `:key` 제거
62. [03] Vue 2와 Vue 3에서 동일 요소의 `v-for`와 `v-if` 우선순위 차이로 올바른 것은?
    a) 둘 다 `v-if`가 높다  b) Vue 2는 `v-for`가 높고 Vue 3는 `v-if`가 높다  c) 둘 다 `v-for`가 높다  d) Vue 2는 `v-if`가 높고 Vue 3는 `v-for`가 높다
63. [03] `watch(count, (a, b) => { ... })`에서 콜백 함수의 매개변수 `a`와 `b`가 각각 의미하는 것은?
    a) `a`: 이전 값, `b`: 새 값  b) `a`: 인덱스, `b`: 값  c) `a`: 이벤트 객체, `b`: 새 값  d) `a`: 새 값, `b`: 이전 값
64. [03] `watch([foo, bar], ([newFoo, newBar], [prevFoo, prevBar]) => {})`처럼 여러 소스를 감시할 때 콜백 인자의 전달 형태는?
    a) 단일 문자열  b) 같은 순서의 배열  c) 키-값 객체  d) Set 객체
65. [03] `ref`로 선언한 배열이나 객체 내부의 변경(`push`, 속성 수정 등)까지 `watch`로 감시하기 위해 세 번째 인자로 넘기는 옵션은?
    a) `{ immediate: true }`  b) `{ watchAll: true }`  c) `{ flush: 'post' }`  d) `{ deep: true }`
66. [03] 다음 중 `computed`보다 `watch`를 사용하는 것이 더 적합한 작업은?
    a) 완료되지 않은 할 일 목록 필터링  b) 문자열 길이 계산 결과 표시  c) 장바구니 총액 계산  d) 데이터 변경 시 `localStorage` 저장 또는 API 요청
67. [03] Vue 컴포넌트의 초기 렌더링 및 DOM 요소 생성이 완료된 직후 실행되며, Cat API 호출 같은 초기 데이터 로딩에 주로 쓰는 훅은?
    a) `onBeforeMount`  b) `onUnmounted`  c) `onUpdated`  d) `onMounted`
68. [03] `onUpdated` 훅 내부에서 반응형 데이터를 직접 변경하면 안 되는 이유는?
    a) 변경과 업데이트가 무한 반복될 수 있기 때문이다  b) `onUpdated` 안에서는 `ref`가 읽기 전용이기 때문이다  c) `onUpdated`는 마운트 전에 실행되기 때문이다  d) `onUpdated`는 비동기 함수만 허용하기 때문이다
69. [03] Composition API의 Lifecycle Hooks를 `setup()` 단계에서 등록할 때 지켜야 하는 원칙은?
    a) 비동기적으로 호출해야 한다  b) 동기적으로 호출해야 한다  c) `onMounted` 안에서 다른 훅을 호출해야 한다  d) 템플릿 안에서 호출해야 한다
70. [03] Vue Style Guide의 4가지 규칙 범주 중 오류 방지를 위해 반드시 지켜야 하는 '우선순위 A'의 명칭은?
    a) 권장 (Recommended)  b) 필수 (Essential)  c) 적극 권장 (Strongly Recommended)  d) 주의 필요 (Use with Caution)
71. [03] 다음 중 Vue Style Guide에서 우선순위 A(필수)에 해당하는 규칙은?
    a) 컴포넌트 이름은 두 단어 이상으로 짓기  b) `v-for`에 `key` 작성하기  c) 스타일은 `camelCase`로 작성하기  d) `watch` 대신 `computed` 쓰기
72. [03] `watch(message, (newValue) => { messageLength.value = newValue.length })`에서 사용자가 `message`에 `'hello!'`를 입력하면 `messageLength.value`의 값은?
    a) `5`  b) `0`  c) `'hello!'`  d) `6`
73. [03] 다음 중 `computed`와 `watch`의 공통점으로 올바른 것은?
    a) 데이터의 변화를 감지하고 처리한다  b) 주로 사이드 이펙트를 수행한다  c) 계산된 값을 반환하고 캐싱한다  d) 템플릿에서 직접 변수처럼 출력한다

<details><summary>정답 및 해설</summary>

**46.** c) 계산된 ref(computed ref) **47.** d) `method`만 다시 실행되고 `computed`는 캐시된 값을 반환한다 **48.** c) 계산 과정에서 외부 인자를 전달받아야 할 때 **49.** a) `{{ fullName }}`, `{{ getFullName() }}` **50.** a) `<div>A</div><div>B</div>` **51.** b) `<div style="display: none;">Hello</div>` **52.** c) `v-else`와 함께 사용할 수 있다 **53.** c) `v-if`: 초기 비용 낮음, 토글 비용 높음 **54.** b) `1 2 3 4` **55.** a) 값, 키, 인덱스 **56.** c) 상위 `v-for`의 변수에 접근할 수 있다 **57.** d) 숫자(number) 또는 문자열(string) **58.** c) 남은 항목의 `<input>` 입력값이나 체크 상태가 엉뚱한 항목에 남을 수 있다 **59.** a) 권장: DB 고유 ID / 피해야 함: 배열 인덱스 **60.** c) `v-if`가 `v-for`보다 우선순위가 높아 `todo` 변수에 접근할 수 없기 때문이다 **61.** a) `computed`로 필터링 또는 `<template v-for>`로 감싸 `v-if` 위치 분리 **62.** b) Vue 2는 `v-for`가 높고 Vue 3는 `v-if`가 높다 **63.** d) `a`: 새 값, `b`: 이전 값 **64.** b) 같은 순서의 배열 **65.** d) `{ deep: true }` **66.** d) 데이터 변경 시 `localStorage` 저장 또는 API 요청 **67.** d) `onMounted` **68.** a) 변경과 업데이트가 무한 반복될 수 있기 때문이다 **69.** b) 동기적으로 호출해야 한다 **70.** b) 필수 (Essential) **71.** b) `v-for`에 `key` 작성하기 **72.** d) `6` **73.** a) 데이터의 변화를 감지하고 처리한다

46. `computed()`는 계산된 결과를 담는 computed ref 객체를 반환합니다.
47. `computed`는 의존하는 `todos`가 바뀌지 않았으므로 캐시된 값을 재사용하고 `method`는 재렌더링마다 실행됩니다.
48. `computed`는 인자를 받을 수 없으므로 외부 인자가 필요한 계산에는 `method`를 사용해야 합니다.
49. 템플릿에서 `computed`는 괄호 없이 변수처럼, `method`는 괄호를 붙여 함수처럼 호출합니다.
50. `<template>`은 보이지 않는 wrapper 역할을 하므로 태그 자체는 DOM에 렌더링되지 않고 내부 요소만 렌더링됩니다.
51. `v-show`는 요소를 DOM에 유지한 채 CSS `display: none`으로 가시성만 전환합니다.
52. `v-show`는 `<template>`에 쓸 수 없고 `v-else`와도 함께 사용할 수 없습니다.
53. `v-if`는 초기 조건이 `false`면 렌더링하지 않아 초기 비용이 낮지만, 전환 시 DOM을 생성·제거해 토글 비용이 높습니다.
54. `v-for`로 숫자를 반복할 때는 0이 아닌 1부터 시작하므로 `1 2 3 4`가 출력됩니다.
55. 객체를 `v-for`로 순회할 때 매개변수 순서는 `(value, key, index)`입니다.
56. 중첩된 `v-for`의 하위 영역(scope)은 상위 `v-for`의 변수에 접근할 수 있습니다.
57. `key`는 각 항목을 고유하게 식별하는 `number` 또는 `string` 값만 사용해야 합니다.
58. `index`는 자리 번호이므로 앞 항목 삭제 시 뒤 항목이 당겨지면서 기존 DOM 요소의 입력값이나 체크 상태가 엉뚱한 항목에 남습니다.
59. `key`에는 DB 고유 ID나 UUID가 권장되며 배열 인덱스나 객체 자체는 피해야 합니다.
60. Vue 3에서는 동일 요소에서 `v-if`가 `v-for`보다 우선순위가 높아 `v-for`의 `todo` 변수에 접근할 수 없습니다.
61. `computed`로 미리 필터링한 목록을 반복하거나 `<template v-for>`로 감싸 `v-if`를 안쪽 요소로 분리해 해결합니다.
62. Vue 2에서는 `v-for`가, Vue 3에서는 `v-if`가 더 높은 우선순위를 가집니다.
63. `watch` 콜백의 첫 번째 인자는 변화된 `newValue`, 두 번째 인자는 기존 값 `oldValue`입니다.
64. 여러 소스를 배열로 감시하면 콜백의 새 값과 이전 값도 같은 순서의 배열로 전달됩니다.
65. `ref` 배열·객체의 내부 변경까지 감시하려면 `watch` 옵션으로 `{ deep: true }`를 설정해야 합니다.
66. `localStorage` 저장이나 API 요청 같은 사이드 이펙트는 값을 계산하는 `computed`가 아니라 `watch`로 처리합니다.
67. `onMounted`는 컴포넌트 초기 렌더링과 DOM 요소 생성이 완료된 후 실행되어 초기 API 요청에 주로 쓰입니다.
68. `onUpdated` 안에서 반응형 데이터를 수정하면 데이터 변경과 DOM 업데이트가 무한 반복될 수 있습니다.
69. Composition API의 모든 Lifecycle Hooks는 `setup()` 단계에서 동기적으로 호출되어야 합니다.
70. Vue Style Guide의 우선순위 A는 오류 방지를 위해 반드시 준수해야 하는 필수(Essential) 규칙입니다.
71. `v-for`에 `key` 작성하기와 동일 요소에 `v-if`와 `v-for` 함께 쓰지 않기는 우선순위 A(필수) 규칙입니다.
72. `'hello!'`의 길이는 6이므로 `watch` 콜백이 실행되어 `messageLength.value`가 `6`으로 업데이트됩니다.
73. `computed`와 `watch`는 모두 반응형 데이터의 변화를 감지하고 처리한다는 공통점이 있습니다.

</details>

## 객관식 · 04 Single File Components

74. [04] 하나의 `*.vue` 파일에 포함될 수 있는 최상위 `<template>` 블록의 최대 개수는?
    a) 제한 없음  b) 2개  c) 1개  d) 3개
75. [04] 하나의 `*.vue` 파일에 포함될 수 있는 `<script setup>` 블록과 `<style>` 블록의 개수 규칙으로 올바른 것은?
    a) `<script setup>` 여러 개, `<style>` 1개만 가능  b) 둘 다 1개만 가능  c) 둘 다 여러 개 가능  d) `<script setup>` 1개, `<style>` 여러 개 가능
76. [04] CDN 방식의 `setup()`과 SFC의 `<script setup>`을 비교한 설명으로 틀린 것은?
    a) CDN 방식은 `const { ref } = Vue`를 사용한다  b) `<script setup>`에서도 템플릿에 쓸 변수는 반드시 `return`해야 한다  c) `<script setup>`은 `import { ref } from 'vue'`를 사용한다  d) `<script setup>`에서는 `main.js`가 앱 생성과 마운트를 담당한다
77. [04] `<style scoped>`를 사용하는 주된 목적은?
    a) CSS 파일 크기를 절반으로 줄이기 위해  b) 전역 스타일을 모든 컴포넌트에 강제 적용하기 위해  c) 스타일이 현재 컴포넌트에만 적용되도록 제한하기 위해  d) JavaScript에서 CSS 변수를 읽기 위해
78. [04] Vue SFC(`.vue`) 파일을 브라우저에서 바로 열었을 때 실행되지 않는 이유는?
    a) 파일 확장자가 길기 때문이다  b) CSS가 포함되어 있기 때문이다  c) HTML5 표준에서 `<script>` 태그를 금지하기 때문이다  d) 컴파일러를 통해 컴파일된 후 빌드되어야 하기 때문이다
79. [04] 프론트엔드 개발에서 '빌드(Build)'와 '번들링(Bundling)'에 대한 설명으로 올바른 것은?
    a) 번들링은 흩어진 여러 코드 파일을 하나로 묶어주는 작업이다  b) 빌드는 서버를 실행하는 명령어이다  c) Vite는 번들링을 전혀 수행하지 않는다  d) 번들링은 개발 중 HTTP 요청 횟수를 늘리기 위해 사용한다
80. [04] Node.js에 대한 설명으로 올바른 것은?
    a) 브라우저 내부에서만 실행되는 JavaScript 엔진이다  b) Vue 전용 데이터베이스 서버이다  c) Python 패키지를 관리하는 도구이다  d) Chrome V8 엔진 기반의 Server-Side JavaScript 실행 환경이다
81. [04] `npm create vue@latest`로 프로젝트를 생성할 때 `'latest'`가 의미하는 것은?
    a) 가장 최근에 출시된 베타 버전  b) 패키지의 가장 최신 안정화 버전  c) 이전에 설치했던 로컬 캐시 버전  d) Vue 2의 마지막 버전
82. [04] `npm install` 명령어를 실행해야 하는 올바른 위치와 조건은?
    a) `src/` 폴더 내부에서 오프라인 상태로 실행한다  b) `package.json`이 있는 프로젝트 루트 디렉터리에서 네트워크 연결 상태로 실행한다  c) `node_modules/` 폴더 내부에서 실행한다  d) `public/` 폴더 내부에서 실행한다
83. [04] `npm run dev` 실행 시 기본적으로 열리는 Vite 개발 서버의 로컬 주소는?
    a) `http://localhost:3000/`  b) `http://localhost:8000/`  c) `http://localhost:8080/`  d) `http://localhost:5173/`
84. [04] Vite가 내부적으로 사용하는 번들러로 노트에 명시된 이름은?
    a) Rolldown  b) Parcel  c) Webpack  d) Babel
85. [04] 번들링 과정에서 `import`하지 않은 사용하지 않는 코드를 최종 번들 파일에서 자동으로 제거하는 최적화 기법은?
    a) 코드 스플리팅  b) 레이지 로딩  c) 트리 쉐이킹  d) 핫 리로딩
86. [04] `npm run build`를 실행했을 때 최적화된 번들 결과물이 생성되는 기본 폴더 이름은?
    a) `dist/`  b) `src/`  c) `public/`  d) `node_modules/`
87. [04] `public/icon.png` 파일을 다른 소스 코드에서 참조할 때 사용하는 경로 표기는?
    a) `./public/icon.png`  b) `icon.png`  c) `@/icon.png`  d) `/icon.png`
88. [04] `public/` 폴더와 `src/assets/` 폴더의 빌드 시 차이점으로 올바른 것은?
    a) `public/`은 파일명에 해시가 붙고 `src/assets/`는 그대로 복사된다  b) `public/`은 그대로 복사되고 `src/assets/`는 최적화와 파일명 해시가 추가된다  c) 둘 다 빌드에 포함되지 않는다  d) 둘 다 `import` 문으로만 불러올 수 있다
89. [04] Vite 기반 Vue 프로젝트에서 `index.html` 파일이 위치한 경로는?
    a) 프로젝트 최상위 루트(`index.html`)  b) `src/index.html`  c) `public/index.html`  d) `src/assets/index.html`
90. [04] Vue 프로젝트에서 `index.html` → `main.js` → `App.vue`로 이어지는 앱 마운트 흐름의 비유로 올바른 것은?
    a) 빈 액자 - 액자에 거는 사람 - 그림  b) 그림 - 빈 액자 - 액자에 거는 사람  c) 액자에 거는 사람 - 그림 - 빈 액자  d) 자재 창고 - 설계도 - 내역서
91. [04] `vite.config.js`와 `jsconfig.json`의 역할 차이로 올바른 것은?
    a) `jsconfig.json`이 실제 빌드의 `@` 경로 치환을 수행한다  b) 둘 다 빌드 시 `dist/` 폴더에 그대로 복사된다  c) `vite.config.js`는 빌드/개발 서버 설정과 실제 `@` alias를 담당하고 `jsconfig.json`은 VS Code 편집기 인식용이다  d) `vite.config.js`는 패키지 버전 목록을 저장한다
92. [04] `package.json`에 `"vue": "^3.5.42"`로 명시되어 있을 때 허용되는 버전 범위는?
    a) `3.5.42` 정확히 하나만 허용  b) `3.5.42` 이상 `4.0.0` 미만  c) `3.5.42` 이상 `3.6.0` 미만  d) `4.0.0` 포함 모든 상위 버전
93. [04] 협업 시 프로젝트 폴더를 압축해 공유하거나 Git에 올릴 때 제외해야 하는 폴더와 그 이유는?
    a) `node_modules/` — 용량이 크고 `npm install`로 언제든 재생성 가능하기 때문이다  b) `src/` — 용량이 크기 때문이다  c) `public/` — 자동 생성되기 때문이다  d) `package-lock.json` — 충돌을 막기 위해 삭제해야 한다
94. [04] `<script setup>`에서 `import MyComponent from '@/components/MyComponent.vue'`의 `@` 기호가 가리키는 경로는?
    a) 프로젝트 루트(`/`)  b) `public/`  c) `src/`  d) `node_modules/`
95. [04] `npm run dev`로 실행 중인 화면에서 프로젝트 내장 Vue DevTools를 켜고 끄는 단축키는?
    a) `Ctrl + Shift + V`  b) `Alt + Shift + D`  c) `Ctrl + Alt + R`  d) `Shift + F12`

<details><summary>정답 및 해설</summary>

**74.** c) 1개 **75.** d) `<script setup>` 1개, `<style>` 여러 개 가능 **76.** b) `<script setup>`에서도 템플릿에 쓸 변수는 반드시 `return`해야 한다 **77.** c) 스타일이 현재 컴포넌트에만 적용되도록 제한하기 위해 **78.** d) 컴파일러를 통해 컴파일된 후 빌드되어야 하기 때문이다 **79.** a) 번들링은 흩어진 여러 코드 파일을 하나로 묶어주는 작업이다 **80.** d) Chrome V8 엔진 기반의 Server-Side JavaScript 실행 환경이다 **81.** b) 패키지의 가장 최신 안정화 버전 **82.** b) `package.json`이 있는 프로젝트 루트 디렉터리에서 네트워크 연결 상태로 실행한다 **83.** d) `http://localhost:5173/` **84.** a) Rolldown **85.** c) 트리 쉐이킹 **86.** a) `dist/` **87.** d) `/icon.png` **88.** b) `public/`은 그대로 복사되고 `src/assets/`는 최적화와 파일명 해시가 추가된다 **89.** a) 프로젝트 최상위 루트(`index.html`) **90.** a) 빈 액자 - 액자에 거는 사람 - 그림 **91.** c) `vite.config.js`는 빌드/개발 서버 설정과 실제 `@` alias를 담당하고 `jsconfig.json`은 VS Code 편집기 인식용이다 **92.** b) `3.5.42` 이상 `4.0.0` 미만 **93.** a) `node_modules/` — 용량이 크고 `npm install`로 언제든 재생성 가능하기 때문이다 **94.** c) `src/` **95.** b) `Alt + Shift + D`

74. 각 `*.vue` 파일은 최상위 `<template>` 블록을 하나만 포함할 수 있습니다.
75. `*.vue` 파일에는 `<script setup>`은 하나만, `<style>` 태그는 여러 개 포함할 수 있습니다.
76. `<script setup>`에서는 선언한 변수와 함수를 `return` 없이 템플릿에서 자동으로 사용할 수 있습니다.
77. `<style scoped>`는 해당 CSS가 현재 컴포넌트에만 적용되도록 범위를 제한합니다.
78. Vue SFC는 브라우저가 직접 해석할 수 없어 Vite 같은 빌드 도구를 통해 컴파일되고 빌드되어야 합니다.
79. 번들링은 여러 개로 흩어진 모듈 파일들을 하나 또는 여러 개의 번들로 묶어 최적화하는 작업입니다.
80. Node.js는 Chrome V8 JavaScript 엔진 기반의 Server-Side JavaScript 실행 환경입니다.
81. `npm create vue@latest`의 `latest`는 해당 패키지의 가장 최신 안정화 버전을 사용한다는 뜻입니다.
82. `npm install`은 `package.json`이 위치한 프로젝트 루트에서 네트워크가 연결된 상태로 실행해야 합니다.
83. Vite 개발 서버는 기본적으로 `http://localhost:5173/` 주소에서 실행됩니다.
84. 노트 기준으로 Vite는 `Rolldown`이라는 번들러를 사용합니다.
85. `import`하지 않은 코드를 최종 번들에서 자동 제거하는 최적화 기법을 트리 쉐이킹(Tree Shaking)이라고 합니다.
86. `npm run build`를 실행하면 배포용 번들 파일이 `dist/` 폴더에 생성됩니다.
87. `public/` 폴더의 정적 파일은 항상 루트 절대 경로(`/icon.png`)로 참조합니다.
88. 빌드 시 `public/`은 그대로 복사되고 `src/assets/`는 최적화되며 파일명에 해시가 추가됩니다.
89. Vite 프로젝트의 `index.html`은 `public/`이 아니라 프로젝트 최상위 루트에 위치합니다.
90. `index.html`은 빈 액자, `main.js`는 액자에 거는 사람, `App.vue`는 그림에 비유됩니다.
91. 실제 `@` → `src` 경로 치환과 빌드 설정은 `vite.config.js`가 담당하고 `jsconfig.json`은 VS Code 편집기 인식용입니다.
92. 캐럿(`^`) 표기 `"^3.5.42"`는 메이저 버전 3을 유지하면서 `3.5.42` 이상 `4.0.0` 미만의 버전을 허용합니다.
93. `node_modules/`는 용량이 매우 크고 `package.json`을 통해 `npm install`로 재생성할 수 있으므로 공유나 Git에서 제외합니다.
94. Vue 프로젝트에서 `@` 경로 별칭은 `src/` 디렉터리를 뜻합니다.
95. 개발 서버 화면에서 내장 Vue DevTools를 토글하는 단축키는 `Alt + Shift + D`입니다.

</details>

## 객관식 · 05 Component State Flow

96. [05] 여러 컴포넌트가 동일한 프로필 사진 데이터를 공유해야 할 때 가장 권장되는 상태 관리 위치는?
    a) 각 컴포넌트마다 개별적으로 관리한다  b) `index.html` 전역 변수로 관리한다  c) 공통된 부모 컴포넌트에서 관리하고 props로 내려보낸다  d) 가장 하위의 자식 컴포넌트에서 관리한다
97. [05] Vue 컴포넌트 간 통신 방향인 Props와 Emit의 흐름으로 올바른 것은?
    a) Props는 자식→부모, Emit은 부모→자식  b) Props는 부모→자식, Emit은 자식→부모  c) 둘 다 양방향 통신이다  d) 둘 다 부모→자식 단방향이다
98. [05] 자식 컴포넌트 내부에서 전달받은 `props`에 값을 직접 재할당하려고 하면 발생하는 결과는?
    a) 경고와 함께 무시된다  b) 부모 컴포넌트의 데이터도 함께 정상 수정된다  c) 자식 컴포넌트가 즉시 언마운트된다  d) 자동으로 `emit` 이벤트가 발신된다
99. [05] 객체나 배열 형태의 props를 전달받은 자식 컴포넌트에서 내부 속성을 직접 수정할 때 주의해야 하는 이유는?
    a) 문법 오류가 발생하기 때문이다  b) 부모의 원본 객체/배열도 함께 바뀌기 때문이다  c) 자식 화면에는 반영되지 않기 때문이다  d) 자동으로 깊은 복사가 일어나 성능이 저하되기 때문이다
100. [05] `defineProps()`와 `defineEmits()`를 `<script setup>`에서 별도의 `import` 문 없이 바로 사용할 수 있는 이유는?
     a) 브라우저 전역 `window` 객체의 메서드이기 때문이다  b) `main.js`에서 전역 등록했기 때문이다  c) Vue가 빌드할 때 자동으로 처리하는 컴파일러 매크로이기 때문이다  d) Node.js 내장 함수이기 때문이다
101. [05] `defineProps()`의 두 가지 선언 방식 중 문자열 배열 대신 객체 선언 방식을 권장하는 주된 이유는?
     a) 코드 길이가 더 짧기 때문이다  b) 각 prop의 타입 등 유효성 검사와 컴포넌트 설명서 역할을 제공하기 때문이다  c) 배열 방식은 Vue 3에서 동작하지 않기 때문이다  d) 객체 방식만 템플릿에서 사용할 수 있기 때문이다
102. [05] `<script setup>` 내부에서 선언한 props 값 `myMsg`를 JavaScript 코드에서 출력하는 올바른 방법은?
     a) `defineProps({ myMsg: String }); console.log(myMsg)`  b) `console.log($props.myMsg)`  c) `console.log(this.myMsg)`  d) `const props = defineProps({ myMsg: String }); console.log(props.myMsg)`
103. [05] `<script setup>`에서 `const { myMsg } = defineProps({ myMsg: String })`처럼 구조분해할당으로 꺼내 쓴 `myMsg`의 특징은?
     a) 컴파일 오류가 발생한다  b) 즉시 상수로 고정되어 부모 변경이 반영되지 않는다  c) 반응형이 유지된다  d) `.value`를 붙여야 접근할 수 있다
104. [05] `Parent` → `ParentChild` → `ParentGrandChild`로 props를 한 단계 더 내려보낼 때, `ParentChild`가 `Parent`로부터 받은 `myMsg`를 `ParentGrandChild`에 전달하는 올바른 코드는?
     a) `<ParentGrandChild :my-msg="myMsg" />`  b) `<ParentGrandChild my-msg="myMsg" />`  c) `<ParentGrandChild @my-msg="myMsg" />`  d) `<ParentGrandChild v-model="myMsg" />`
105. [05] `Parent`의 `name` ref가 변경될 때 이를 `ParentChild`를 거쳐 `ParentGrandChild`까지 동적 props로 내려보낸 경우의 결과는?
     a) `ParentChild`와 `ParentGrandChild` 모두 자동으로 업데이트된다  b) `ParentGrandChild`만 업데이트된다  c) `ParentChild`만 업데이트된다  d) 둘 다 수동으로 새로고침해야 업데이트된다
106. [05] 부모 템플릿에서 `<ParentChild user-name="Alice" />`로 전달한 prop을 자식 `<script setup>`에서 선언할 때 올바른 이름은?
     a) `userName`  b) `user-name`  c) `UserName`  d) `user_name`
107. [05] `<ParentChild my-msg="message" :dynamic-props="name" />`에서 `my-msg`와 `:dynamic-props`의 구분으로 올바른 것은?
     a) 둘 다 동적 props이다  b) 둘 다 정적 props이다  c) `my-msg`는 이벤트, `:dynamic-props`는 props이다  d) `my-msg`는 정적 props, `:dynamic-props`는 동적 props이다
108. [05] `Parent`가 `items` 배열의 각 객체 `{ id: 1, name: '사과' }`를 `<ParentItem v-for="item in items" :key="item.id" :my-prop="item" />`로 전달할 때 `ParentItem`의 props 선언으로 올바른 것은?
     a) `defineProps({ myProp: Array })`  b) `defineProps({ myProp: Object })`  c) `defineProps({ myProp: String })`  d) `defineProps({ item: Object })`
109. [05] 자식 컴포넌트 템플릿에서 `<button @click="$emit('someEvent')">클릭</button>`으로 발신한 이벤트를 부모 컴포넌트에서 수신하는 올바른 표기는?
     a) `<ParentChild :some-event="someCallback" />`  b) `<ParentChild @some-event="someCallback" />`  c) `<ParentChild v-model:some-event="someCallback" />`  d) `<ParentChild some-event="someCallback" />`
110. [05] `<script setup>` 내부에서 `$emit` 대신 `const emit = defineEmits(['someEvent'])`를 사용하는 이유는?
     a) `defineEmits`가 실행 속도가 10배 빠르기 때문이다  b) `$emit`은 인자를 전달할 수 없기 때문이다  c) `$emit`은 Vue 2 문법이기 때문이다  d) `$emit`은 템플릿에서만 접근할 수 있고 `<script setup>`에서는 직접 접근할 수 없기 때문이다
111. [05] 자식 컴포넌트에서 `emit('emitArgs', 1, 2, 3)`을 호출했을 때 부모 컴포넌트의 `const getNumbers = function (...args) { console.log(args) }`가 출력하는 결과는?
     a) `1`  b) `undefined`  c) `'1, 2, 3'`  d) `[1, 2, 3]`
112. [05] 커스텀 이벤트 이름 컨벤션으로 선언·발신 시와 부모 수신 시의 표기가 올바르게 짝지어진 것은?
     a) 선언·발신: kebab-case / 수신: camelCase  b) 선언·발신: camelCase / 수신: kebab-case  c) 선언·발신: PascalCase / 수신: camelCase  d) 선언·발신: kebab-case / 수신: kebab-case
113. [05] `ParentGrandChild`에서 발생한 `updateName` 이벤트를 `Parent`까지 전달할 때 중간 컴포넌트 `ParentChild`의 역할로 올바른 것은?
     a) `ParentGrandChild`의 이벤트를 수신한 뒤 다시 `emit('updateName')`으로 `Parent`에 올려보낸다  b) 아무 코드도 작성하지 않아도 자동으로 `Parent`까지 전달된다  c) `Parent`의 `name` props를 직접 수정한다  d) `router.push`로 데이터를 전달한다
114. [05] Props를 '택배'에, Emit을 '전화'에 비유했을 때 그 의미로 가장 적절한 것은?
     a) 택배(Props)는 열어서 자유롭게 고칠 수 있다  b) 전화(Emit)는 자식이 직접 부모의 데이터를 수정하는 행위이다  c) 부모가 자식에게 전화를 걸어 데이터를 받아온다  d) 자식은 Props를 읽기만 하고 변경이 필요하면 Emit으로 부모에게 요청해 부모가 바꾸도록 한다
115. [05] `$emit(event, ...args)` 구문에서 첫 번째 인자 `event`의 역할은?
     a) 발신할 커스텀 이벤트 이름  b) DOM 이벤트 객체  c) 부모 컴포넌트의 이름  d) 전달할 첫 번째 데이터 값
116. [05] 다음 중 템플릿에 Vue가 미리 넣어 둔 내장 속성·메서드를 가리키는 `$` 표기 예시가 아닌 것은?
     a) `$event`  b) `$emit`  c) `$ref`  d) `$route`
117. [05] `defineEmits()`에 전달할 수 있는 인자의 두 가지 형태는?
     a) 문자열과 숫자  b) 함수와 불리언  c) 배열과 객체  d) Set과 Map
118. [05] `Parent`에서 `const name = ref('Alice')`를 가지고 있고, `updateName` 함수에서 `name.value = 'Bella'`로 변경했을 때 화면의 변화는?
     a) `Parent`만 `'Bella'`로 바뀌고 자식은 `'Alice'`로 남는다  b) 페이지를 새로고침해야 바뀐다  c) 자식 컴포넌트에서 다시 `defineProps`를 호출해야 바뀐다  d) `name`을 동적 props로 받는 모든 하위 컴포넌트에서 자동으로 `'Bella'`로 업데이트된다
119. [05] 단방향 데이터 흐름(One-Way Data Flow)이 지향하는 핵심 목표로 노트에 명시된 두 가지는?
     a) 속도 향상과 용량 축소  b) 데이터 흐름의 일관성과 예측 가능성  c) 코드 암호화와 보안 강화  d) 서버 부하 감소와 SEO 개선
120. [05] `ParentChild`가 `ParentGrandChild`의 `@update-name="updateName"`을 받아 다시 부모로 올릴 때 `ParentChild`의 `<script setup>`에 반드시 포함되어야 하는 것은?
     a) `onUpdated` 훅 등록  b) `defineProps`에 `updateName: Function` 선언  c) `defineEmits` 배열에 `'updateName'` 선언  d) `ref('updateName')` 선언
121. [05] `emit('someEvent')`를 호출할 때 부모 컴포넌트에서 `@some-event="someCallback"`으로 연결되어 있다면 실행되는 것은?
     a) 자식의 `someEvent` 함수  b) 브라우저의 기본 클릭 동작  c) 부모의 `someCallback` 함수  d) 아무 함수도 실행되지 않는다
122. [05] `v-for`로 `<ParentItem>` 여러 개를 렌더링하면서 각 항목 데이터를 props로 전달할 때 필수적으로 함께 작성해야 하는 속성은?
     a) `:key`  b) `:id`  c) `v-if`  d) `v-model`

<details><summary>정답 및 해설</summary>

**96.** c) 공통된 부모 컴포넌트에서 관리하고 props로 내려보낸다 **97.** b) Props는 부모→자식, Emit은 자식→부모 **98.** a) 경고와 함께 무시된다 **99.** b) 부모의 원본 객체/배열도 함께 바뀌기 때문이다 **100.** c) Vue가 빌드할 때 자동으로 처리하는 컴파일러 매크로이기 때문이다 **101.** b) 각 prop의 타입 등 유효성 검사와 컴포넌트 설명서 역할을 제공하기 때문이다 **102.** d) `const props = defineProps({ myMsg: String }); console.log(props.myMsg)` **103.** c) 반응형이 유지된다 **104.** a) `<ParentGrandChild :my-msg="myMsg" />` **105.** a) `ParentChild`와 `ParentGrandChild` 모두 자동으로 업데이트된다 **106.** a) `userName` **107.** d) `my-msg`는 정적 props, `:dynamic-props`는 동적 props이다 **108.** b) `defineProps({ myProp: Object })` **109.** b) `<ParentChild @some-event="someCallback" />` **110.** d) `$emit`은 템플릿에서만 접근할 수 있고 `<script setup>`에서는 직접 접근할 수 없기 때문이다 **111.** d) `[1, 2, 3]` **112.** b) 선언·발신: camelCase / 수신: kebab-case **113.** a) `ParentGrandChild`의 이벤트를 수신한 뒤 다시 `emit('updateName')`으로 `Parent`에 올려보낸다 **114.** d) 자식은 Props를 읽기만 하고 변경이 필요하면 Emit으로 부모에게 요청해 부모가 바꾸도록 한다 **115.** a) 발신할 커스텀 이벤트 이름 **116.** c) `$ref` **117.** c) 배열과 객체 **118.** d) `name`을 동적 props로 받는 모든 하위 컴포넌트에서 자동으로 `'Bella'`로 업데이트된다 **119.** b) 데이터 흐름의 일관성과 예측 가능성 **120.** c) `defineEmits` 배열에 `'updateName'` 선언 **121.** c) 부모의 `someCallback` 함수 **122.** a) `:key`

96. 여러 컴포넌트가 공유하는 데이터는 공통 부모 컴포넌트에서 관리하고 props로 내려보내는 것이 원칙입니다.
97. 부모에서 자식으로 데이터를 내릴 때는 Props, 자식에서 부모로 이벤트를 올릴 때는 Emit을 사용합니다.
98. Props는 읽기 전용이므로 자식 컴포넌트에서 직접 재할당하면 경고와 함께 무시됩니다.
99. 객체나 배열 props의 내부 값을 자식에서 직접 변경하면 참조를 공유하는 부모의 원본 데이터도 함께 바뀝니다.
100. `defineProps()`와 `defineEmits()`는 Vue 빌드 시 자동 처리되는 컴파일러 매크로라 `import`가 필요 없습니다.
101. 객체 선언 문법은 타입 등 유효성 검사를 통해 안정성을 높이고 컴포넌트 설명서 역할을 합니다.
102. `<script setup>`의 JS 코드에서 props에 접근하려면 `defineProps()` 반환값을 변수(`props`)에 받아 `props.myMsg`로 접근합니다.
103. `const { myMsg } = defineProps(...)`처럼 구조분해할당으로 꺼내 써도 반응형이 유지됩니다.
104. 부모로부터 받은 `myMsg` 변수를 자식에 동적으로 전달하려면 `v-bind` 약어 `:`를 붙여 `:my-msg="myMsg"`로 작성합니다.
105. 부모의 반응형 데이터가 변경되면 이를 동적 props로 내려받는 모든 하위 컴포넌트가 자동으로 업데이트됩니다.
106. HTML 템플릿에서는 kebab-case(`user-name`)로 전달하고 JS 스크립트에서는 camelCase(`userName`)로 선언합니다.
107. `v-bind`(`:`) 없이 고정 문자열을 넘기는 `my-msg`는 정적 props이고, `:`로 변수를 연결한 `:dynamic-props`는 동적 props입니다.
108. 배열 `items`의 각 요소 `item`은 객체이므로 `ParentItem`에서는 `myProp: Object`로 선언합니다.
109. 자식이 발신한 커스텀 이벤트는 부모에서 `v-on`(`@`)과 kebab-case(`@some-event`)로 수신합니다.
110. `$emit`은 템플릿 내장 메서드라 `<script setup>`에서는 접근할 수 없으므로 `defineEmits()`가 반환하는 `emit` 함수를 씁니다.
111. `emit('emitArgs', 1, 2, 3)`의 추가 인자들이 부모의 나머지 매개변수 `...args`에 배열 `[1, 2, 3]`으로 모입니다.
112. 커스텀 이벤트는 선언과 발신 시 camelCase로 작성하고 부모 템플릿에서 수신할 때는 kebab-case로 작성합니다.
113. 손자 컴포넌트의 이벤트는 중간 컴포넌트가 수신한 뒤 다시 `emit`으로 부모에게 릴레이 전달해야 합니다.
114. Props는 읽기 전용으로 전달받는 택배, Emit은 부모에게 변경을 요청하는 전화에 비유됩니다.
115. `$emit(event, ...args)`의 첫 번째 인자 `event`는 발신할 커스텀 이벤트의 이름입니다.
116. 노트에서 소개된 템플릿 내장 `$` 표기는 `$event`, `$emit`, `$route`이며 `$ref`는 해당하지 않습니다.
117. `defineEmits()`는 배열 방식(기본)과 객체 방식(유효성 검사 시) 두 가지로 선언할 수 있습니다.
118. 부모의 반응형 `name`이 `'Bella'`로 바뀌면 이를 동적 props로 전달받는 모든 하위 컴포넌트가 자동 갱신됩니다.
119. 단방향 데이터 흐름은 하위 컴포넌트의 실수로 인한 상태 변형을 막아 일관성과 예측 가능성을 높입니다.
120. `ParentChild`가 `emit('updateName')`을 호출하려면 `defineEmits`에 `'updateName'`을 선언해야 합니다.
121. 자식이 `someEvent`를 발신하면 부모의 `@some-event`에 연결된 콜백 함수 `someCallback`이 실행됩니다.
122. `v-for`로 자식 컴포넌트를 반복 렌더링할 때는 각 항목을 식별하기 위해 `:key`를 반드시 함께 작성합니다.

</details>

## 객관식 · 06 Vue Router

123. [06] SPA에서 라우팅(Routing)이 없을 때 발생하는 문제로 옳지 않은 것은?
     a) URL이 1개라 새로고침 시 처음 페이지로 되돌아간다  b) 링크를 공유할 때 첫 페이지만 공유할 수 있다  c) 브라우저의 뒤로 가기 기능을 사용할 수 없다  d) `ref()`의 반응성이 동작하지 않는다
124. [06] SSR 라우팅과 CSR 라우팅의 차이점으로 올바른 것은?
     a) SSR은 브라우저가, CSR은 서버가 라우팅을 수행한다  b) CSR은 매 이동마다 서버에서 HTML을 받아온다  c) SSR은 링크 클릭 시 새 HTML로 전체 페이지를 다시 로드하지만 CSR은 전체 페이지를 다시 로드하지 않는다  d) SSR은 URL이 바뀌지 않는다
125. [06] `npm create vue@latest`로 Router가 포함된 프로젝트를 생성할 때 `Select features` 단계에서 Router를 선택하는 키 입력은?
     a) 바로 `Enter` 키  b) `Space` 키로 체크 후 `Enter` 키  c) `Tab` 키  d) `Esc` 키
126. [06] Vue Router를 추가한 프로젝트에서 `main.js`에 추가되어 앱에 라우터 플러그인을 등록하는 코드는?
     a) `app.mount(router)`  b) `createApp(App, router)`  c) `app.router(router)`  d) `app.use(router)`
127. [06] `<RouterLink>` 컴포넌트가 실제 HTML DOM에 렌더링하는 태그는?
     a) `<button>`  b) `<nav>`  c) `<a>`  d) `<link>`
128. [06] `src/views/` 폴더와 `src/components/` 폴더의 관계에 대한 설명으로 올바른 것은?
     a) `views/` 안의 파일은 `<script setup>`을 쓸 수 없다  b) `components/` 안의 파일은 라우터에 등록할 수 없다  c) 기능적으로 다른 것은 없으며 단순 분류의 의미로 구성된다  d) `views/` 안의 컴포넌트는 `props`를 받을 수 없다
129. [06] `createWebHistory()`를 사용해 `#` 없는 깔끔한 URL을 구성했을 때, 실제 배포 서버에서 `/about` 경로로 새로고침 시 404 에러를 방지하기 위해 필요한 조치는?
     a) 모든 링크를 `<a>` 태그로 변경한다  b) `RouterView`를 제거한다  c) `main.js`에서 `app.mount()`를 두 번 호출한다  d) 서버에서 모든 경로를 `index.html`로 보내는 설정이 필요하다
130. [06] `<RouterLink>`가 현재 주소와 정확히 일치할 때 자동으로 부여하는 CSS 클래스 이름은?
     a) `router-active`  b) `router-link-active`  c) `active-route`  d) `router-link-exact-active`
131. [06] `<RouterLink>`에서 `to="/about"` 대신 `:to="{ name: 'about' }"`(Named Routes)을 사용하는 가장 큰 장점은?
     a) URL 경로가 변경되어도 링크 코드를 일일이 찾아 수정하지 않아도 된다  b) `v-bind`를 쓰지 않아도 된다  c) 페이지 로딩 속도가 2배 빨라진다  d) `router/index.js`에 `path`를 쓰지 않아도 된다
132. [06] `router/index.js`에 `{ path: '/user/:id', name: 'user', component: UserView }`가 정의되어 있을 때, `userId`를 전달하는 올바른 `<RouterLink>` 코드는?
     a) `<RouterLink :to="{ name: 'user', params: { id: userId } }">`  b) `<RouterLink :to="{ name: 'user', params: { userId: userId } }">`  c) `<RouterLink to="{ name: 'user', id: userId }">`  d) `<RouterLink :to="{ path: 'user', params: { id: userId } }">`
133. [06] URL이 `/user/1`일 때 `UserView.vue` 템플릿의 `<h2>{{ $route.params }}</h2>`가 출력하는 결과는?
     a) `1`  b) `{ "id": "1" }`  c) `/user/1`  d) `'user'`
134. [06] 중첩 라우트(Nested Routes) 설정에서 자식 라우트의 `path`를 작성할 때 주의해야 할 점은?
     a) `/` 없이 작성해야 부모 경로 뒤에 자동으로 연결된다  b) 반드시 `/`로 시작해야 한다  c) 부모의 전체 경로를 중복해서 적어야 한다  d) 항상 `:`로 시작해야 한다
135. [06] 중첩된 Named Routes에서 상위 경로 대신 하위 경로(빈 경로 `path: ''` 포함)에 `name`을 지정하는 이유는?
     a) 상위 경로에는 `name` 속성이 문법 오류이기 때문이다  b) 자식 컴포넌트가 부모의 `:id`를 받지 못하기 때문이다  c) 상위 경로에 이름을 두면 그 이름으로 이동할 때 빈 경로(`''`) 자식이 렌더링되지 않기 때문이다  d) `RouterLink`가 동작하지 않기 때문이다
136. [06] `UserView`(`/user/1`) 내부에서 `<RouterLink :to="{ name: 'userPosts' }">Posts</RouterLink>`처럼 `params`를 생략했을 때 이동하는 경로는?
     a) `/user/undefined/posts`  b) `/user/1/posts`  c) `/posts`  d) 오류로 이동하지 않음
137. [06] `<RouterLink :to="{ name: 'home' }" replace>`와 동일하게 동작하는 프로그래밍적 이동 코드는?
     a) `router.push({ name: 'home' })`  b) `router.replace({ name: 'home' })`  c) `route.replace({ name: 'home' })`  d) `router.go({ name: 'home' })`
138. [06] 브라우저 히스토리가 `/` → `/user/1`인 상태에서 `router.replace({ name: 'home' })`으로 `/home`에 이동한 뒤 브라우저의 '뒤로 가기'를 누르면 이동하는 페이지는?
     a) `/`  b) `/user/1`  c) `/home`  d) 이동하지 않음
139. [06] 다음 중 `router.replace()`를 활용하기에 가장 적합한 상황은?
     a) 게시글 목록에서 상세 페이지로 이동할 때  b) 메뉴 바에서 Home과 About을 오갈 때  c) 로그인 성공 후 이동하거나 결제 완료 페이지로 이동할 때  d) 프로필 탭과 게시글 탭을 전환할 때
140. [06] `useRoute()`로 얻은 `route` 객체에 대한 설명으로 틀린 것은?
     a) 읽기 전용이다  b) `route.push()` 메서드로 다른 페이지로 이동할 수 있다  c) 반응형이므로 URL이 변경되면 자동으로 갱신된다  d) 현재 URL, `params`, `query`, `name` 등의 정보를 담고 있다
141. [06] `useRoute()` 함수를 컴포넌트 내에서 호출해야 하는 올바른 위치는?
     a) `onMounted` 콜백 내부  b) `setup` 함수 또는 `<script setup>` 최상단  c) 버튼 클릭 이벤트 핸들러 내부  d) `index.html` 스크립트 태그 내부
142. [06] `router.beforeEach((to, from) => { ... })`에서 콜백 함수가 `false`를 반환할 때의 동작은?
     a) `to` 경로로 정상 이동한다  b) 애플리케이션이 종료된다  c) 홈(`/`)으로 강제 리다이렉트한다  d) 현재 내비게이션을 취소하고 URL을 `from` 경로로 재설정한다
143. [06] 전역 가드 `beforeEach`에서 미인증 사용자를 `login` 페이지로 리다이렉트할 때 `if (!isAuthenticated && to.name !== 'login')`처럼 `to.name !== 'login'` 조건이 반드시 필요한 이유는?
     a) 조건이 없으면 `login`으로 이동할 때도 다시 막혀 무한 반복이 발생하기 때문이다  b) `login` 페이지에는 `to` 객체가 없기 때문이다  c) 인증된 사용자도 `login`으로 보내기 위해서이다  d) `beforeEach`는 `return` 문을 한 번만 허용하기 때문이다
144. [06] 다음 전역 가드 중 내비게이션이 확정된 직후 호출되어 이동을 취소하거나 변경할 수 없으며, 로깅이나 `document.title` 변경 같은 후처리에 적합한 것은?
     a) `beforeEach`  b) `beforeResolve`  c) `afterEach`  d) `beforeEnter`
145. [06] 특정 라우트 설정 객체에 작성하는 `beforeEnter` 가드가 실행되지 않는 경우는?
     a) Home에서 User 페이지로 처음 진입할 때  b) About에서 Login 페이지로 진입할 때  c) 다른 URL에서 해당 라우트를 탐색해 올 때  d) `/user/1`에서 `/user/2`처럼 같은 라우트의 매개변수나 쿼리만 변경될 때
146. [06] 사용자가 작성 중인 페이지를 떠나려 할 때 `window.confirm`으로 확인창을 띄워 이탈을 막기 위해 사용하는 컴포넌트 가드는?
     a) `onBeforeRouteLeave`  b) `onBeforeRouteUpdate`  c) `beforeEnter`  d) `afterEach`
147. [06] `UserView`에서 `const userId = ref(route.params.id)`로 작성했을 때 `/user/1`에서 `/user/100`으로 이동해도 화면의 `userId`가 `1`로 유지되는 이유는?
     a) 같은 라우트 내 이동 시 컴포넌트가 재사용되어 `setup`이 다시 실행되지 않기 때문이다  b) `route` 객체가 반응형이 아니기 때문이다  c) `ref()`는 숫자를 저장할 수 없기 때문이다  d) `router.push()`가 URL을 바꾸지 않기 때문이다
148. [06] `/user/1`에서 `/user/100`으로 이동할 때 컴포넌트가 재사용되어도 화면의 유저 ID가 자동으로 `100`으로 갱신되게 하는 방법이 아닌 것은?
     a) `onBeforeRouteUpdate`에서 `userId.value = to.params.id`로 갱신  b) 템플릿에서 `{{ route.params.id }}` 직접 사용  c) `const userId = computed(() => route.params.id)` 사용  d) `const userId = ref(route.params.id)`만 단독 사용
149. [06] `/user/1`에서 `/login`으로 이동할 때 Navigation Guard가 실행되는 올바른 순서는?
     a) `beforeEach` → `onBeforeRouteLeave` → `beforeEnter` → `beforeResolve` → `afterEach`  b) `beforeEnter` → `beforeEach` → `onBeforeRouteLeave` → `afterEach` → `beforeResolve`  c) `onBeforeRouteLeave` → `beforeEach` → `beforeEnter` → `beforeResolve` → `afterEach`  d) `onBeforeRouteLeave` → `beforeEnter` → `beforeEach` → `afterEach` → `beforeResolve`
150. [06] 전역 가드 `beforeResolve()`가 호출되는 시점으로 올바른 것은?
     a) 모든 가드보다 가장 먼저 호출된다  b) `beforeEach`와 모든 컴포넌트 단위 가드가 실행된 후 내비게이션이 확정되기 직전에 호출된다  c) 화면 DOM 갱신이 완료된 직후에 호출된다  d) 컴포넌트를 떠나기 직전에만 호출된다

<details><summary>정답 및 해설</summary>

**123.** d) `ref()`의 반응성이 동작하지 않는다 **124.** c) SSR은 링크 클릭 시 새 HTML로 전체 페이지를 다시 로드하지만 CSR은 전체 페이지를 다시 로드하지 않는다 **125.** b) `Space` 키로 체크 후 `Enter` 키 **126.** d) `app.use(router)` **127.** c) `<a>` **128.** c) 기능적으로 다른 것은 없으며 단순 분류의 의미로 구성된다 **129.** d) 서버에서 모든 경로를 `index.html`로 보내는 설정이 필요하다 **130.** d) `router-link-exact-active` **131.** a) URL 경로가 변경되어도 링크 코드를 일일이 찾아 수정하지 않아도 된다 **132.** a) `<RouterLink :to="{ name: 'user', params: { id: userId } }">` **133.** b) `{ "id": "1" }` **134.** a) `/` 없이 작성해야 부모 경로 뒤에 자동으로 연결된다 **135.** c) 상위 경로에 이름을 두면 그 이름으로 이동할 때 빈 경로(`''`) 자식이 렌더링되지 않기 때문이다 **136.** b) `/user/1/posts` **137.** b) `router.replace({ name: 'home' })` **138.** a) `/` **139.** c) 로그인 성공 후 이동하거나 결제 완료 페이지로 이동할 때 **140.** b) `route.push()` 메서드로 다른 페이지로 이동할 수 있다 **141.** b) `setup` 함수 또는 `<script setup>` 최상단 **142.** d) 현재 내비게이션을 취소하고 URL을 `from` 경로로 재설정한다 **143.** a) 조건이 없으면 `login`으로 이동할 때도 다시 막혀 무한 반복이 발생하기 때문이다 **144.** c) `afterEach` **145.** d) `/user/1`에서 `/user/2`처럼 같은 라우트의 매개변수나 쿼리만 변경될 때 **146.** a) `onBeforeRouteLeave` **147.** a) 같은 라우트 내 이동 시 컴포넌트가 재사용되어 `setup`이 다시 실행되지 않기 때문이다 **148.** d) `const userId = ref(route.params.id)`만 단독 사용 **149.** c) `onBeforeRouteLeave` → `beforeEach` → `beforeEnter` → `beforeResolve` → `afterEach` **150.** b) `beforeEach`와 모든 컴포넌트 단위 가드가 실행된 후 내비게이션이 확정되기 직전에 호출된다

123. `ref()`의 반응성은 Vue 코어 기능이므로 SPA 라우팅 유무와 무관하게 동작합니다.
124. SSR은 서버가 매 요청마다 새 HTML을 내려 전체 리로드하지만, CSR은 브라우저 JS가 필요한 부분만 갱신합니다.
125. `Select features` 목록에서는 화살표로 이동 후 `Space` 키로 체크해야 해당 기능이 포함됩니다.
126. `main.js`에서는 `app.use(router)`로 생성한 라우터 인스턴스를 Vue 앱에 등록합니다.
127. `<RouterLink>`는 실제 DOM에 HTML의 `<a>` 태그로 렌더링됩니다.
128. `views/`는 `RouterView`에 렌더링할 페이지 컴포넌트를 분류해 두는 폴더로 `components/`와 기능 차이는 없습니다.
129. `createWebHistory` 사용 시 배포 서버에서 하위 경로 새로고침 404를 막으려면 모든 경로를 `index.html`로 보내야 합니다.
130. `router-link-exact-active`는 현재 주소와 정확히 일치할 때, `router-link-active`는 현재 경로를 포함할 때 부여됩니다.
131. Named Routes는 경로 이름을 참조하므로 URL `path`가 변경되어도 `RouterLink` 코드를 일일이 수정할 필요가 없습니다.
132. `path: '/user/:id'`의 매개변수 이름 `id`와 `params` 객체의 키 이름 `id`가 정확히 일치해야 합니다.
133. `$route.params`는 동적 매개변수 전체를 담은 객체이므로 `{ "id": "1" }`이 출력됩니다.
134. 중첩 라우트의 자식 `path`는 `/` 없이 작성해야 부모 경로 뒤에 자동으로 이어집니다.
135. 상위 경로에 `name`을 두면 해당 이름으로 이동할 때 빈 경로(`''`) 자식이 렌더링되지 않으므로 하위 경로에 이름을 둡니다.
136. 중첩 라우트 이동 시 `params`를 생략하면 현재 route의 `params`(`:id`)를 그대로 유지해 `/user/1/posts`로 이동합니다.
137. `<RouterLink :to="..." replace>`의 프로그래밍적 표현은 `router.replace(...)`입니다.
138. `replace`는 현재 히스토리 `/user/1`을 `/home`으로 교체하므로 뒤로 가기 시 그 이전인 `/`로 이동합니다.
139. `router.replace()`는 로그인 성공 후나 결제 완료 페이지처럼 뒤로 가기로 돌아오면 안 되는 경우에 적합합니다.
140. `route` 객체는 현재 경로 정보를 읽는 읽기 전용 객체이며 페이지 이동은 `router` 객체의 메서드로 수행합니다.
141. `useRoute()`는 컴포넌트의 `setup` 함수나 `<script setup>` 최상단에서만 호출해야 합니다.
142. 가드에서 `false`를 반환하면 현재 내비게이션이 취소되고 URL이 `from` 경로로 되돌아갑니다.
143. `to.name !== 'login'` 조건이 없으면 로그인 페이지로 가는 이동까지 다시 막혀 무한 리다이렉트가 발생합니다.
144. `afterEach`는 이동 확정 직후 호출되어 취소가 불가능하며 로깅이나 `document.title` 변경 같은 후처리에 씁니다.
145. `beforeEnter`는 다른 URL에서 탐색해 올 때만 실행되며 같은 라우트의 params나 query 변경 시에는 실행되지 않습니다.
146. 현재 페이지를 떠나기 직전에 확인창을 띄워 이탈을 막는 컴포넌트 가드는 `onBeforeRouteLeave`입니다.
147. 같은 라우트 내에서 params만 바뀌면 컴포넌트가 재사용되어 `setup`이 재실행되지 않으므로 복사된 `ref` 값이 갱신되지 않습니다.
148. `const userId = ref(route.params.id)`만 쓰면 초기값만 복사되어 URL이 바뀌어도 값이 갱신되지 않습니다.
149. 가드 실행 순서는 `onBeforeRouteLeave` → `beforeEach` → `beforeEnter` → `beforeResolve` → `afterEach`입니다.
150. `beforeResolve`는 `beforeEach`와 모든 컴포넌트 단위 가드가 실행된 후 내비게이션 확정 직전에 호출됩니다.

</details>

## 단답형 · 01 Introduction of Vue

1. [01] 단일 HTML 페이지 위에서 JavaScript가 필요한 부분만 동적으로 교체하며 동작하는 웹 애플리케이션 방식을 뜻하는 영어 약어(대문자 3글자)를 쓰시오.

<details><summary>정답</summary>

`SPA`

해설: Single Page Application의 약어로, 단일 페이지에서 새로고침 없이 동작하는 웹 애플리케이션입니다.

</details>

2. [01] 브라우저(클라이언트)가 최소한의 HTML과 JS를 받아 동적으로 콘텐츠를 렌더링하는 방식을 뜻하는 영어 약어(대문자 3글자)를 쓰시오.

<details><summary>정답</summary>

`CSR`

해설: Client Side Rendering의 약어로, 클라이언트 측에서 JavaScript로 DOM을 업데이트하여 화면을 그립니다.

</details>

3. [01] Vue 애플리케이션 인스턴스를 생성하기 위해 호출하는 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`createApp`

해설: 모든 Vue 애플리케이션은 `createApp` 함수로 새 Application instance를 생성하는 것으로 시작합니다.

</details>

4. [01] 생성된 Vue 애플리케이션 인스턴스를 특정 HTML 요소에 연결(탑재)할 때 호출하는 메서드 이름을 쓰시오. (메서드 이름만)

<details><summary>정답</summary>

`mount`

해설: `app.mount('#app')`처럼 `mount` 메서드를 인스턴스당 한 번 호출해 DOM 요소에 연결합니다.

</details>

5. [01] CDN 방식에서 컴포넌트가 동작하기 전에 데이터와 함수를 준비하고 템플릿에 사용할 객체를 반환하는 초기 설정용 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`setup`

해설: `setup` 함수에서 반응형 상태와 메서드를 준비하고 객체로 반환해야 템플릿에서 사용할 수 있습니다.

</details>

6. [01] 일반 값을 반응형 객체로 감싸 반응형 상태를 선언하는 Vue 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`ref`

해설: `ref` 함수는 전달된 값을 `.value` 속성이 있는 반응형 ref 객체로 래핑하여 반환합니다.

</details>

7. [01] JavaScript 코드 내부에서 `ref` 객체가 감싸고 있는 실제 값에 접근할 때 붙이는 속성 이름을 점(`.`)을 포함해 쓰시오.

<details><summary>정답</summary>

`.value`

해설: 스크립트에서는 `.value` 속성으로 ref 객체의 실제 값에 접근하고 수정합니다.

</details>

8. [01] 템플릿에서 동적 텍스트를 렌더링할 때 사용하는 콧수염 구문(Mustache syntax)의 기호를 쓰시오. (공백 없이 기호만)

<details><summary>정답</summary>

`{{}}`

해설: 이중 중괄호(`{{ }}`)는 데이터 바인딩의 가장 기본적인 형태인 텍스트 보간에 사용됩니다.

</details>

9. [01] Vue에서 DOM 이벤트를 수신하기 위해 사용하는 디렉티브의 전체 이름을 쓰시오.

<details><summary>정답</summary>

`v-on`

해설: `v-on` 디렉티브는 `v-on:click`처럼 DOM 이벤트를 수신해 핸들러를 실행할 때 사용합니다.

</details>

10. [01] Vue를 처음 발표(2014년)한 창시자의 영문 이름을 쓰시오.

<details><summary>정답</summary>

`Evan You`

해설: Vue는 Evan You에 의해 2014년 발표된 JavaScript 프론트엔드 프레임워크입니다.

</details>

11. [01] 자바스크립트가 HTML을 조작할 수 있도록 만든 객체 모델을 뜻하는 영어 약어(대문자 3글자)를 쓰시오.

<details><summary>정답</summary>

`DOM`

해설: DOM(Document Object Model)은 JavaScript가 HTML 문서를 조작할 수 있도록 만든 객체 모델입니다.

</details>

12. [01] Vue의 2가지 핵심 기능 중 JavaScript 상태 변경을 추적해 자동으로 DOM을 업데이트하는 기능을 한글 3글자로 쓰시오.

<details><summary>정답</summary>

`반응성`

해설: Vue의 두 핵심 기능은 선언적 렌더링(Declarative Rendering)과 반응성(Reactivity)입니다.

</details>

13. [01] Vue의 2가지 핵심 기능 중 표준 HTML을 확장한 템플릿 구문으로 화면에 출력될 HTML을 선언하는 기능을 띄어쓰기 포함 한글로 쓰시오.

<details><summary>정답</summary>

`선언적 렌더링`

해설: 선언적 렌더링은 JavaScript 상태를 기반으로 화면에 출력될 HTML을 선언적으로 작성하는 기능입니다.

</details>

14. [01] UI를 독립적이고 재사용 가능한 일부분으로 분할한 코드 블록을 부르는 영문 용어를 첫 글자 대문자로 쓰시오.

<details><summary>정답</summary>

`Component`

해설: 컴포넌트(Component)는 재사용 가능한 독립적인 UI 코드 블록이며 앱은 컴포넌트 트리로 구성됩니다.

</details>

15. [01] CDN 방식에서 `const { createApp, ref } = Vue`처럼 Vue의 함수를 꺼내올 때 참조하는 전역 객체 이름을 쓰시오.

<details><summary>정답</summary>

`Vue`

해설: CDN으로 Vue를 불러오면 전역 `Vue` 객체가 제공되어 구조분해할당으로 함수를 가져올 수 있습니다.

</details>

16. [01] `<input type="text" v-on:input="onInput">`에서 `onInput(event)` 함수가 사용자가 입력한 문자열을 읽을 때 사용하는 `event` 객체의 전체 속성 경로를 쓰시오.

<details><summary>정답</summary>

`event.target.value`

해설: 입력 이벤트 발생 시 `event.target.value`를 통해 input 요소에 입력된 현재 값을 가져옵니다.

</details>

17. [01] Vue와 연결할 Django가 HTML 대신 JSON 데이터만 응답하도록 구성할 때 사용하는 프레임워크의 영어 약어(대문자 3글자)를 쓰시오.

<details><summary>정답</summary>

`DRF`

해설: SPA + CSR 구조에서 서버는 HTML 대신 JSON 데이터만 응답하므로 Django는 DRF로 전환됩니다.

</details>

18. [01] CSR 방식의 단점 중 검색 엔진이 초기 빈 HTML을 분석할 때 콘텐츠가 아직 없어 발생하는 최적화 문제를 뜻하는 영어 약어(대문자 3글자)를 쓰시오.

<details><summary>정답</summary>

`SEO`

해설: CSR은 브라우저가 JS를 실행해 나중에 화면을 그리므로 SEO(검색 엔진 최적화)에 불리할 수 있습니다.

</details>

19. [01] `<div id="app"></div>`에 Vue 앱 인스턴스 `app`을 연결하기 위해 `mount()` 메서드에 전달하는 선택자 문자열을 따옴표 없이 쓰시오.

<details><summary>정답</summary>

`#app`

해설: `app.mount('#app')`과 같이 CSS ID 선택자 `#app`을 전달해 해당 요소에 앱을 마운트합니다.

</details>

20. [01] 템플릿에서 `ref` 변수를 `.value` 없이 바로 사용할 수 있도록 Vue가 내부적으로 값을 자동으로 꺼내주는 동작을 영어로 쓰시오. (소문자)

<details><summary>정답</summary>

`unwrapped`

해설: 템플릿에서는 ref 객체가 자동으로 언래핑(unwrapped)되므로 `.value`를 작성할 필요가 없습니다.

</details>

## 단답형 · 02 Basic Syntax 01

21. [02] Vue에서 모든 디렉티브 이름 앞에 공통으로 붙는 접두사를 하이픈 포함 2글자로 쓰시오.

<details><summary>정답</summary>

`v-`

해설: Directive는 `'v-'` 접두사가 붙은 특수 속성으로 DOM 요소에 반응형 동작을 적용합니다.

</details>

22. [02] 문자열을 일반 텍스트가 아니라 실제 HTML 요소로 출력하기 위해 사용하는 디렉티브 이름을 쓰시오.

<details><summary>정답</summary>

`v-html`

해설: `v-html`은 받은 문자열을 HTML로 렌더링하지만 XSS 공격 위험이 있어 사용자 입력에는 쓰지 않습니다.

</details>

23. [02] HTML 태그의 속성 값을 Vue의 반응형 데이터와 동적으로 연결하는 디렉티브의 전체 이름을 쓰시오.

<details><summary>정답</summary>

`v-bind`

해설: `v-bind`는 하나 이상의 HTML 속성이나 컴포넌트 데이터를 표현식에 동적으로 바인딩합니다.

</details>

24. [02] `v-bind` 디렉티브의 약어(shorthand)를 기호 하나로 쓰시오.

<details><summary>정답</summary>

`:`

해설: `v-bind:src`는 콜론(`:`)을 사용해 `:src`로 축약할 수 있습니다.

</details>

25. [02] `v-on` 디렉티브의 약어(shorthand)를 기호 하나로 쓰시오.

<details><summary>정답</summary>

`@`

해설: `v-on:click`은 `@` 기호를 사용해 `@click`으로 축약할 수 있습니다.

</details>

26. [02] `v-bind`와 `v-on`을 결합한 축약형으로, 폼 입력 요소에 양방향 바인딩을 만드는 디렉티브 이름을 쓰시오.

<details><summary>정답</summary>

`v-model`

해설: `v-model`은 폼 요소의 값과 Vue 데이터를 실시간으로 동기화하는 양방향 바인딩 디렉티브입니다.

</details>

27. [02] 디렉티브 뒤에 붙어 기본 동작을 수정하는 수식어(Modifiers)를 표시할 때 앞에 붙이는 기호 하나를 쓰시오.

<details><summary>정답</summary>

`.`

해설: Modifiers는 `.prevent`, `.stop`처럼 점(`.`)으로 표시되는 특수 접미사입니다.

</details>

28. [02] 디렉티브의 전달 인자(Argument)를 동적 JavaScript 표현식으로 지정할 때 인자 이름을 감싸는 괄호 기호 쌍을 공백 없이 쓰시오.

<details><summary>정답</summary>

`[]`

해설: `:[key]="myValue"`처럼 대괄호(`[]`)로 감싸 동적 인자 이름을 사용할 수 있습니다.

</details>

29. [02] 인라인 이벤트 핸들러에서 사용자 지정 인자와 함께 원래 DOM 이벤트 객체를 메서드에 전달할 때 사용하는 특별 변수 이름을 쓰시오.

<details><summary>정답</summary>

`$event`

해설: `@click="warning('경고', $event)"`처럼 `$event` 변수를 사용해 DOM 이벤트 객체에 접근합니다.

</details>

30. [02] `event.preventDefault()`를 호출해 폼 제출 새로고침이나 링크 이동 같은 브라우저 기본 동작을 취소하는 이벤트 수식어를 점(`.`)을 포함해 쓰시오.

<details><summary>정답</summary>

`.prevent`

해설: `.prevent` 수식어는 발생한 이벤트의 `event.preventDefault()`를 자동으로 호출합니다.

</details>

31. [02] `event.stopPropagation()`을 호출해 이벤트가 부모·조상 요소로 전파되는 버블링을 중단하는 이벤트 수식어를 점(`.`)을 포함해 쓰시오.

<details><summary>정답</summary>

`.stop`

해설: `.stop` 수식어는 이벤트 버블링(상위 전파)을 차단합니다.

</details>

32. [02] 이벤트가 자식 요소가 아닌 해당 요소 자신에서 직접 발생했을 때만 핸들러를 실행하는 이벤트 수식어를 점(`.`)을 포함해 쓰시오.

<details><summary>정답</summary>

`.self`

해설: `.self` 수식어는 `event.target`이 해당 요소 자신일 때만 핸들러를 실행합니다.

</details>

33. [02] 이벤트 핸들러를 최대 한 번만 실행하도록 제한하는 이벤트 수식어를 점(`.`)을 포함해 쓰시오.

<details><summary>정답</summary>

`.once`

해설: `.once` 수식어를 붙이면 이벤트 핸들러가 최초 한 번만 실행됩니다.

</details>

34. [02] 키보드 입력에서 Enter 키를 눌렀다 뗄 때만 `onSubmit`을 실행하도록 `@keyup` 뒤에 붙이는 키 수식어를 점(`.`)을 포함해 쓰시오.

<details><summary>정답</summary>

`.enter`

해설: `@keyup.enter="onSubmit"`처럼 키 별칭 수식어 `.enter`를 사용합니다.

</details>

35. [02] `v-model`에서 `input` 이벤트 대신 `change` 이벤트 시점에 데이터를 반영하도록 하는 수식어를 점(`.`)을 포함해 쓰시오.

<details><summary>정답</summary>

`.lazy`

해설: `.lazy` 수식어는 입력을 마치고 포커스를 옮기는 `change` 시점에 값을 동기화합니다.

</details>

36. [02] `v-model`에서 사용자 입력값을 자동으로 숫자로 변환하도록 하는 수식어를 점(`.`)을 포함해 쓰시오.

<details><summary>정답</summary>

`.number`

해설: `.number` 수식어는 입력값을 숫자로 변환하며 `parseFloat` 실패 시 문자열 그대로 유지합니다.

</details>

37. [02] `v-model`에서 사용자 입력값의 앞뒤 공백을 자동으로 제거하는 수식어를 점(`.`)을 포함해 쓰시오.

<details><summary>정답</summary>

`.trim`

해설: `.trim` 수식어는 아이디나 제목 입력 시 앞뒤 불필요한 공백을 자동으로 제거합니다.

</details>

38. [02] `v-on` 핸들러로 전달된 `event` 객체에서 실제로 클릭된 요소를 가리키는 속성 이름을 쓰시오. (속성명만)

<details><summary>정답</summary>

`target`

해설: `event.target`은 실제 클릭된 요소이며, `event.currentTarget`은 리스너가 붙은 요소입니다.

</details>

39. [02] `v-on` 핸들러로 전달된 `event` 객체에서 이벤트 리스너가 부착되어 있는 요소를 가리키는 속성 이름을 쓰시오. (속성명만)

<details><summary>정답</summary>

`currentTarget`

해설: `event.currentTarget`은 이벤트 리스너가 등록된 요소 자체를 가리킵니다.

</details>

40. [02] `v-html`을 사용자 입력에 적용했을 때 발생할 수 있는 보안 취약점의 영어 약어(대문자 3글자)를 쓰시오.

<details><summary>정답</summary>

`XSS`

해설: `v-html`은 HTML을 그대로 실행하므로 악성 스크립트가 삽입되는 XSS 공격 위험이 있습니다.

</details>

41. [02] `<input type="text">`에 `v-model`을 사용할 때 내부적으로 `v-bind`로 연결하는 HTML 속성 이름을 쓰시오.

<details><summary>정답</summary>

`value`

해설: 텍스트 input과 textarea에서 `v-model`은 `value` 속성과 `input` 이벤트를 연결합니다.

</details>

42. [02] `<input type="checkbox">`에 `v-model`을 사용할 때 내부적으로 연결하는 HTML 속성 이름을 쓰시오.

<details><summary>정답</summary>

`checked`

해설: checkbox와 radio에서 `v-model`은 `checked` 속성과 `change` 이벤트를 연결합니다.

</details>

43. [02] `<select>` 요소에 `v-model`을 사용할 때 내부적으로 감지하는 DOM 이벤트 이름을 쓰시오.

<details><summary>정답</summary>

`change`

해설: select 요소는 `value` 속성에 바인딩되고 `change` 이벤트를 감지합니다.

</details>

44. [02] 이벤트가 한 요소에서 발생해 부모 및 조상 요소로 퍼져나가는 현상을 한글 3글자로 쓰시오.

<details><summary>정답</summary>

`버블링`

해설: 버블링은 하위 요소에서 발생한 이벤트가 상위 요소로 전파되는 현상이며 `.stop`으로 차단합니다.

</details>

45. [02] `:style` 객체 바인딩에서 권장되는 JavaScript 스타일 속성 표기법의 영문 명칭을 쓰시오.

<details><summary>정답</summary>

`camelCase`

해설: `:style` 객체는 kebab-case도 지원하지만 `fontSize` 같은 camelCase 작성을 권장합니다.

</details>

## 단답형 · 03 Basic Syntax 02

46. [03] 의존하는 반응형 데이터를 기반으로 계산 결과를 캐싱하는 "계산된 속성"을 정의하는 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`computed`

해설: `computed()`는 의존 데이터가 바뀔 때만 재계산하고 결과를 캐싱하는 computed ref를 반환합니다.

</details>

47. [03] 표현식의 true/false에 따라 요소를 DOM에서 생성하거나 완전히 제거하는 조건부 렌더링 디렉티브 이름을 쓰시오.

<details><summary>정답</summary>

`v-if`

해설: `v-if`는 조건이 거짓일 때 해당 요소를 DOM에서 완전히 제거합니다.

</details>

48. [03] `v-if` 블록 바로 뒤에 이어서 거짓일 때 렌더링할 대체 블록을 지정하는 디렉티브 이름을 쓰시오.

<details><summary>정답</summary>

`v-else`

해설: `v-else`는 앞선 `v-if` 또는 `v-else-if` 조건이 거짓일 때 렌더링되는 블록을 정의합니다.

</details>

49. [03] `v-if`와 `v-else` 사이에서 추가 조건을 분기할 때 사용하는 디렉티브 이름을 쓰시오.

<details><summary>정답</summary>

`v-else-if`

해설: `v-else-if`는 여러 조건을 순차적으로 검사해 해당하는 블록을 렌더링할 때 사용합니다.

</details>

50. [03] 요소는 DOM에 유지한 채 CSS `display` 속성만 전환해 가시성을 제어하는 디렉티브 이름을 쓰시오.

<details><summary>정답</summary>

`v-show`

해설: `v-show`는 조건이 거짓일 때 `display: none`을 적용해 요소를 숨깁니다.

</details>

51. [03] `v-show`의 조건이 `false`일 때 요소의 인라인 스타일에 적용되는 CSS 속성명과 값의 조합을 `속성: 값` 형태로 쓰시오.

<details><summary>정답</summary>

`display: none`

해설: `v-show="false"`인 요소는 DOM에 남아 있으며 `style="display: none;"`이 적용됩니다.

</details>

52. [03] 여러 요소를 하나의 `v-if`나 `v-for` 블록으로 묶으면서 자신은 실제 DOM에 렌더링되지 않는 보이지 않는 wrapper HTML 태그 이름을 꺾쇠 없이 쓰시오.

<details><summary>정답</summary>

`template`

해설: `<template>` 태그는 여러 요소를 묶는 wrapper 역할을 하며 실제 DOM에는 렌더링되지 않습니다.

</details>

53. [03] 배열이나 객체 같은 소스 데이터를 기반으로 요소를 반복 렌더링하는 디렉티브 이름을 쓰시오.

<details><summary>정답</summary>

`v-for`

해설: `v-for`는 `alias in expression` 구문으로 목록을 반복 렌더링합니다.

</details>

54. [03] `v-for`로 렌더링되는 각 항목을 고유하게 식별해 효율적인 업데이트를 돕기 위해 반드시 함께 작성해야 하는 내장 특수 속성 이름을 쓰시오. (속성명만)

<details><summary>정답</summary>

`key`

해설: `key`는 각 노드를 고유하게 식별하는 숫자나 문자열로 `v-for`와 반드시 함께 사용해야 합니다.

</details>

55. [03] `v-for`의 권장 `key` 값 예시로 언급된, 중복되지 않는 아주 긴 고유 식별 번호의 영어 약어(대문자 4글자)를 쓰시오.

<details><summary>정답</summary>

`UUID`

해설: `key`에는 데이터베이스 고유 ID나 UUID 같은 항목 고유 식별자를 사용하는 것이 권장됩니다.

</details>

56. [03] 하나 이상의 반응형 데이터를 감시하다가 값이 변경될 때 콜백 함수를 실행하는 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`watch`

해설: `watch()`는 반응형 데이터의 변화를 감지해 사이드 이펙트를 수행하는 콜백을 호출합니다.

</details>

57. [03] `ref`로 만든 배열이나 객체의 내부 변경(`push`, 속성 변경 등)까지 `watch`로 감시할 때 설정하는 옵션 속성 이름을 쓰시오. (속성명만)

<details><summary>정답</summary>

`deep`

해설: `watch`의 옵션 객체에 `{ deep: true }`를 지정하면 객체나 배열 내부의 깊은 변경까지 감시합니다.

</details>

58. [03] 컴포넌트의 초기 렌더링 및 DOM 요소 생성이 완료된 직후 실행되는 라이프사이클 훅 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`onMounted`

해설: `onMounted`는 컴포넌트가 DOM에 마운트된 직후 실행되며 초기 API 데이터 요청 등에 주로 쓰입니다.

</details>

59. [03] 반응형 데이터 변경으로 DOM 갱신이 끝난 직후 실행되는 라이프사이클 훅 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`onUpdated`

해설: `onUpdated`는 DOM 업데이트 직후 실행되므로 내부에서 반응형 데이터를 다시 수정하지 않도록 주의해야 합니다.

</details>

60. [03] 컴포넌트가 소멸(제거)된 후 실행되는 주요 라이프사이클 훅 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`onUnmounted`

해설: 노트에서 가장 일반적으로 사용되는 주요 훅으로 `onMounted`, `onUpdated`, `onUnmounted`가 소개됩니다.

</details>

61. [03] `<div v-for="n in 3">{{ n }}</div>`이 화면에 출력하는 첫 번째 숫자를 쓰시오.

<details><summary>정답</summary>

`1`

해설: `v-for`로 숫자를 반복할 때는 0이 아니라 1부터 시작합니다.

</details>

62. [03] 객체를 `v-for="(a, b, c) in myObj"`로 순회할 때 두 번째 변수 `b`에 할당되는 항목을 영문 소문자로 쓰시오.

<details><summary>정답</summary>

`key`

해설: 객체 순회 순서는 `(value, key, index)`이므로 두 번째 변수는 객체의 `key`입니다.

</details>

63. [03] Vue 3에서 동일 요소에 `v-if`와 `v-for`를 함께 작성했을 때 더 높은 우선순위를 가지는 디렉티브 이름을 쓰시오.

<details><summary>정답</summary>

`v-if`

해설: Vue 3에서는 `v-if`의 우선순위가 `v-for`보다 높아 `v-for`의 지역 변수에 접근할 수 없습니다.

</details>

64. [03] 데이터나 계산 결과를 임시 저장해 두었다가 재사용하는 저장 공간 또는 기술을 한글 2글자로 쓰시오.

<details><summary>정답</summary>

`캐시`

해설: 캐시(Cache)는 결과를 임시 저장해 불필요한 반복 연산을 줄여주는 기술입니다.

</details>

65. [03] `watch(source, (newValue, oldValue) => {})`에서 변화 전 기존 값을 받는 두 번째 매개변수 이름을 쓰시오.

<details><summary>정답</summary>

`oldValue`

해설: `watch` 콜백의 첫 번째 인자는 `newValue`, 두 번째 선택적 인자는 `oldValue`입니다.

</details>

66. [03] Vue Style Guide에서 오류 방지를 위해 반드시 준수해야 하는 최상위 규칙 범주의 알파벳 대문자 한 글자를 쓰시오.

<details><summary>정답</summary>

`A`

해설: 우선순위 A(Essential/필수)는 오류 방지를 위해 반드시 지켜야 하는 규칙 범주입니다.

</details>

67. [03] Vue Style Guide에서 가독성과 개발자 경험을 향상시키며 정당한 사유 없이는 지켜야 하는 '적극 권장' 범주의 알파벳 대문자 한 글자를 쓰시오.

<details><summary>정답</summary>

`B`

해설: 우선순위 B는 Strongly Recommended(적극 권장) 범주입니다.

</details>

68. [03] Vue Style Guide에서 잠재적 위험 특성을 고려해야 하는 '주의 필요' 범주의 알파벳 대문자 한 글자를 쓰시오.

<details><summary>정답</summary>

`D`

해설: 우선순위 D는 Use with Caution(주의 필요) 범주입니다.

</details>

69. [03] `computed`와 달리 `watch`가 데이터 변화에 반응하여 수행하는 API 요청, `localStorage` 저장 같은 특정 행동을 뜻하는 영문 용어를 쓰시오.

<details><summary>정답</summary>

`side-effects`

해설: `computed`는 계산된 값을 반환하고, `watch`는 데이터 변화에 따라 side-effects(부수 효과)를 수행합니다.

</details>

70. [03] `v-for`의 `key`로 배열의 `index`를 사용할 때, 노트의 비유에서 `index`를 무엇에 비유했는지 한글(띄어쓰기 포함)로 쓰시오.

<details><summary>정답</summary>

`좌석 번호`

해설: `index`는 앉은 사람이 바뀌면 달라지는 좌석 번호이고, `id`는 변하지 않는 학번(또는 주민등록번호)에 비유됩니다.

</details>

71. [03] `watch(source, callback)`에서 첫 번째 인자인 감시 대상을 영문 소문자 한 단어로 무엇이라 부르는지 쓰시오.

<details><summary>정답</summary>

`source`

해설: `watch`의 첫 번째 인자는 감시 대상인 `source`, 두 번째 인자는 변경 시 실행되는 콜백 함수입니다.

</details>

72. [03] Vue 2에서 동일 요소에 `v-for`와 `v-if`를 함께 작성했을 때 더 높은 우선순위를 가졌던 디렉티브 이름을 쓰시오.

<details><summary>정답</summary>

`v-for`

해설: Vue 2에서는 `v-for`가 우선순위가 높았으나 Vue 3에서는 `v-if`가 더 높습니다.

</details>

73. [03] `computed()`가 반환하는 반응형 객체의 영문 명칭을 띄어쓰기 포함 소문자로 쓰시오.

<details><summary>정답</summary>

`computed ref`

해설: `computed()`는 원본 데이터가 바뀔 때만 자동으로 재계산되는 `computed ref`를 반환합니다.

</details>

## 단답형 · 04 Single File Components

74. [04] 컴포넌트의 템플릿, 로직, 스타일을 하나의 `.vue` 파일로 묶어낸 형식을 뜻하는 영어 약어(대문자 3글자)를 쓰시오.

<details><summary>정답</summary>

`SFC`

해설: Single-File Components(SFC)는 HTML, JS, CSS를 하나의 `*.vue` 파일로 관리하는 형식입니다.

</details>

75. [04] SFC에서 컴포넌트의 스타일이 현재 컴포넌트 내부에만 적용되도록 `<style>` 태그에 추가하는 속성 이름을 쓰시오.

<details><summary>정답</summary>

`scoped`

해설: `<style scoped>`를 지정하면 CSS가 현재 컴포넌트에만 적용되도록 범위가 제한됩니다.

</details>

76. [04] SFC에서 컴포넌트의 `setup()` 함수 역할을 하며 선언한 변수·함수를 `return` 없이 템플릿에서 바로 쓸 수 있게 해주는 블록 태그의 여는 부분을 그대로 쓰시오.

<details><summary>정답</summary>

`<script setup>`

해설: `<script setup>` 블록은 `*.vue` 파일당 하나만 작성 가능하며 내부 선언을 템플릿에 자동 노출합니다.

</details>

77. [04] Vue 프론트엔드 개발을 위해 빠른 개발 서버와 빌드 기능을 제공하는 공식 빌드 도구의 이름을 첫 글자 대문자로 쓰시오.

<details><summary>정답</summary>

`Vite`

해설: Vite는 빠른 개발 서버와 최적화된 번들링 빌드를 제공하는 프론트엔드 빌드 도구입니다.

</details>

78. [04] Node.js의 기본 패키지 관리자를 뜻하는 영어 약어(대문자 3글자)를 쓰시오.

<details><summary>정답</summary>

`NPM`

해설: NPM(Node Package Manager)은 JavaScript 패키지를 설치하고 관리하는 도구입니다.

</details>

79. [04] Vite 기반의 최신 Vue 프로젝트를 생성하기 위해 터미널에 입력하는 명령어 전체를 쓰시오.

<details><summary>정답</summary>

`npm create vue@latest`

해설: `npm create vue@latest` 명령어로 Vue 프로젝트의 초기 구조를 생성합니다.

</details>

80. [04] `package.json`에 명시된 프로젝트 의존성 패키지를 모두 설치하기 위해 터미널에 입력하는 명령어 전체를 쓰시오.

<details><summary>정답</summary>

`npm install`

해설: 프로젝트 루트 디렉터리에서 `npm install`을 실행하면 필요한 패키지가 `node_modules`에 설치됩니다.

</details>

81. [04] 생성된 Vue 프로젝트의 Vite 개발 서버를 실행하기 위해 터미널에 입력하는 명령어 전체를 쓰시오.

<details><summary>정답</summary>

`npm run dev`

해설: `npm run dev`는 `vite` 개발 서버를 실행해 `http://localhost:5173/`에서 앱을 확인할 수 있게 합니다.

</details>

82. [04] Vue 프로젝트를 배포용으로 최적화해 번들링하기 위해 터미널에 입력하는 명령어 전체를 쓰시오.

<details><summary>정답</summary>

`npm run build`

해설: `npm run build`를 실행하면 최적화된 번들 파일이 `dist/` 폴더에 생성됩니다.

</details>

83. [04] Vite가 내부적으로 사용하는 번들러 이름을 첫 글자 대문자로 쓰시오.

<details><summary>정답</summary>

`Rolldown`

해설: 노트 기준으로 Vite는 `Rolldown` 번들러를 사용해 의존성 관리와 최적화를 수행합니다.

</details>

84. [04] 프로젝트의 기본 정보, 스크립트, 필요한 패키지 의존성 목록과 허용 버전 범위를 기록하는 파일 이름을 확장자 포함해 쓰시오.

<details><summary>정답</summary>

`package.json`

해설: `package.json`은 프로젝트의 메타데이터와 의존성 설계도를 정의하는 파일입니다.

</details>

85. [04] `package.json`을 바탕으로 실제로 설치된 패키지들의 정확한 버전을 고정해 기록하는 파일 이름을 확장자 포함해 쓰시오.

<details><summary>정답</summary>

`package-lock.json`

해설: `package-lock.json`은 다른 환경에서도 동일한 패키지 버전이 설치되도록 보장합니다.

</details>

86. [04] `npm install`을 통해 실제로 내려받은 모든 패키지 파일이 저장되는 디렉터리 이름을 쓰시오.

<details><summary>정답</summary>

`node_modules`

해설: `node_modules`는 실제 설치된 패키지가 저장되는 폴더로 용량이 커서 `.gitignore`에 포함됩니다.

</details>

87. [04] Vue 프로젝트에서 모든 하위 컴포넌트를 포함하는 최상위 Root 컴포넌트 파일 이름을 확장자 포함해 쓰시오.

<details><summary>정답</summary>

`App.vue`

해설: `src/App.vue`는 Vue 앱의 최상위 루트 컴포넌트입니다.

</details>

88. [04] Vue 앱 인스턴스를 생성하고 `App.vue`를 `#app`에 마운트하는 프로젝트 시작점 파일 이름을 확장자 포함해 쓰시오.

<details><summary>정답</summary>

`main.js`

해설: `src/main.js`는 `createApp(App).mount('#app')`을 실행하는 진입점 파일입니다.

</details>

89. [04] Vue 프로젝트에서 `src/` 디렉터리를 가리키는 경로 별칭(alias) 기호 하나를 쓰시오.

<details><summary>정답</summary>

`@`

해설: `@`는 `vite.config.js`에 설정된 `src/` 경로의 별칭입니다.

</details>

90. [04] Vite 프로젝트의 플러그인, 빌드 옵션, 개발 서버 설정 및 `@` 경로 별칭을 정의하는 설정 파일 이름을 확장자 포함해 쓰시오.

<details><summary>정답</summary>

`vite.config.js`

해설: `vite.config.js`는 Vite 빌드 도구와 개발 서버, 경로 별칭 등을 설정하는 파일입니다.

</details>

91. [04] 빌드에는 영향을 주지 않지만 VS Code 편집기가 `@/` 경로 별칭을 이해하도록 돕는 설정 파일 이름을 확장자 포함해 쓰시오.

<details><summary>정답</summary>

`jsconfig.json`

해설: `jsconfig.json`은 VS Code가 `@/` 경로 별칭을 인식하게 돕는 편집기 설정 파일입니다.

</details>

92. [04] 소스 코드에서 `import`하지 않고 항상 같은 이름의 루트 절대 경로(`/favicon.ico` 등)로 참조하는 정적 파일을 두는 디렉터리 이름을 쓰시오.

<details><summary>정답</summary>

`public`

해설: `public` 디렉터리의 파일은 빌드 시 그대로 복사되며 루트 절대 경로로 참조합니다.

</details>

93. [04] 컴포넌트에서 `import`해 사용하며 빌드 시 Vite가 최적화하고 파일명에 해시를 추가하는 정적 자원 디렉터리 경로를 `src/`를 포함해 쓰시오.

<details><summary>정답</summary>

`src/assets`

해설: `src/assets`는 이미지나 CSS 등 컴포넌트에서 import해 사용하는 정적 자원을 보관합니다.

</details>

94. [04] 여러 개의 독립적인 JavaScript 모듈 파일들을 하나 또는 여러 개의 파일로 묶어 최적화하는 도구를 영문(첫 글자 대문자)으로 쓰시오.

<details><summary>정답</summary>

`Bundler`

해설: Bundler는 모듈 간 의존성을 분석해 브라우저에 최적화된 번들로 묶어주는 도구입니다.

</details>

95. [04] `index.html`에서 `src/main.js`를 ES 모듈 방식으로 불러오기 위해 `<script>` 태그에 지정하는 `type` 속성 값을 쓰시오.

<details><summary>정답</summary>

`module`

해설: Vite의 `index.html`은 `<script type="module" src="/src/main.js"></script>`로 앱을 시작합니다.

</details>

## 단답형 · 05 Component State Flow

96. [05] 부모 컴포넌트가 자식 컴포넌트에게 데이터를 전달할 때 사용하는 사용자 지정 특성을 영문 소문자로 쓰시오.

<details><summary>정답</summary>

`props`

해설: `props`는 부모에서 자식으로 데이터를 전달하는 단방향 사용자 지정 속성입니다.

</details>

97. [05] 자식 컴포넌트의 `<script setup>`에서 부모로부터 전달받을 props를 명시적으로 선언할 때 사용하는 컴파일러 매크로 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`defineProps`

해설: `defineProps`는 import 없이 사용하는 컴파일러 매크로로 전달받을 props를 선언합니다.

</details>

98. [05] 자식 컴포넌트가 이벤트를 발생시켜 부모 컴포넌트에게 신호와 데이터를 전달하는 템플릿 내장 메서드 이름을 `$` 포함해 쓰시오. (괄호 제외)

<details><summary>정답</summary>

`$emit`

해설: `$emit(event, ...args)`는 템플릿에서 직접 사용자 정의 이벤트를 발신할 때 사용합니다.

</details>

99. [05] `<script setup>` 내부에서 발신할 커스텀 이벤트를 선언하고 `emit` 함수를 반환받는 컴파일러 매크로 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`defineEmits`

해설: `defineEmits`는 발신할 이벤트를 선언하고 `<script setup>`에서 호출할 `emit` 함수를 반환합니다.

</details>

100. [05] 부모 컴포넌트 템플릿에서 `props` 이름을 작성할 때 사용하는 이름 표기법의 영문 명칭을 쓰시오.

<details><summary>정답</summary>

`kebab-case`

해설: HTML 템플릿에서 props를 전달할 때는 `my-msg`처럼 kebab-case를 사용합니다.

</details>

101. [05] 자식 컴포넌트 `<script setup>`에서 `props` 이름을 선언할 때 사용하는 이름 표기법의 영문 명칭을 쓰시오.

<details><summary>정답</summary>

`camelCase`

해설: JavaScript 스크립트에서 props를 선언할 때는 `myMsg`처럼 camelCase를 사용합니다.

</details>

102. [05] 자식 컴포넌트에서 커스텀 이벤트를 선언하고 발신할 때 사용하는 이름 표기법의 영문 명칭을 쓰시오.

<details><summary>정답</summary>

`camelCase`

해설: 커스텀 이벤트는 선언과 발신 시 `someEvent`처럼 camelCase로 작성합니다.

</details>

103. [05] 부모 컴포넌트 템플릿에서 자식이 발신한 커스텀 이벤트를 수신할 때 사용하는 이름 표기법의 영문 명칭을 쓰시오.

<details><summary>정답</summary>

`kebab-case`

해설: 부모 컴포넌트 템플릿에서 이벤트를 수신할 때는 `@some-event`처럼 kebab-case로 작성합니다.

</details>

104. [05] 부모의 반응형 변수 `name`을 자식 컴포넌트 `ParentChild`의 `dynamicProps`로 동적 전달할 때 부모 템플릿에 작성하는 속성명 부분을 `:` 포함해 쓰시오.

<details><summary>정답</summary>

`:dynamic-props`

해설: 동적 props는 `v-bind` 약어 `:`와 kebab-case를 조합해 `:dynamic-props="name"`으로 전달합니다.

</details>

105. [05] 모든 props가 부모 속성에서 자식 속성으로만 흐르는 하향식 단방향 바인딩 원칙을 영문 3단어로 쓰시오. (각 단어 첫 글자 대문자)

<details><summary>정답</summary>

`One-Way Data Flow`

해설: One-Way Data Flow는 데이터 흐름의 일관성과 예측 가능성을 높이기 위한 단방향 원칙입니다.

</details>

106. [05] `Parent`가 `<ParentItem v-for="item in items" :key="item.id" :my-prop="item" />`으로 객체를 전달할 때 `ParentItem`의 `defineProps({ myProp: ___ })` 빈칸에 들어갈 생성자 함수 이름을 쓰시오.

<details><summary>정답</summary>

`Object`

해설: 전달되는 각 `item`이 객체이므로 타입 생성자 함수 `Object`로 선언합니다.

</details>

107. [05] `defineProps({ myMsg: ___ })`에서 문자열 타입을 지정하기 위해 빈칸에 작성하는 생성자 함수 이름을 쓰시오.

<details><summary>정답</summary>

`String`

해설: 객체 방식 props 선언에서는 값으로 `String`, `Number`, `Object` 등 생성자 함수를 지정합니다.

</details>

108. [05] `defineProps()`와 `defineEmits()`처럼 별도의 `import` 문 없이 Vue가 빌드 시 자동으로 처리하는 특수 함수를 부르는 한글 명칭(띄어쓰기 포함)을 쓰시오.

<details><summary>정답</summary>

`컴파일러 매크로`

해설: `defineProps`와 `defineEmits`는 Vue 빌드 과정에서 자동 처리되는 컴파일러 매크로입니다.

</details>

109. [05] 자식 컴포넌트가 `emit('emitArgs', 1, 2, 3)`으로 여러 인자를 보낼 때, 부모의 핸들러 함수 `function (___)`에서 모든 인자를 하나의 배열 `args`로 받기 위해 빈칸에 쓰는 표기를 쓰시오.

<details><summary>정답</summary>

`...args`

해설: 나머지 매개변수 `...args`를 사용하면 전달된 여러 추가 인자를 배열로 한 번에 받을 수 있습니다.

</details>

110. [05] 부모 컴포넌트에서 자식이 발신한 커스텀 이벤트를 수신할 때 사용하는 디렉티브의 전체 이름을 쓰시오.

<details><summary>정답</summary>

`v-on`

해설: 부모 컴포넌트에서는 `v-on` 또는 약어 `@`를 사용해 자식의 커스텀 이벤트를 수신합니다.

</details>

111. [05] `<ParentChild my-msg="message" />`처럼 `v-bind` 없이 고정된 문자열을 전달하는 props를 영어로 무엇이라 하는지 쓰시오. (2단어, 첫 글자 대문자)

<details><summary>정답</summary>

`Static Props`

해설: 고정 값을 전달하는 것은 Static Props, `v-bind`로 반응형 데이터를 연결하는 것은 Dynamic Props입니다.

</details>

112. [05] `<ParentChild :dynamic-props="name" />`처럼 `v-bind`를 사용해 반응형 데이터를 전달하는 props를 영어로 무엇이라 하는지 쓰시오. (2단어, 첫 글자 대문자)

<details><summary>정답</summary>

`Dynamic Props`

해설: Dynamic Props는 `v-bind`를 통해 부모의 변하는 데이터를 자식 속성과 실시간으로 연결합니다.

</details>

113. [05] `<script setup>`에서 `const props = defineProps({ myMsg: String })`으로 선언했을 때 JavaScript 코드에서 `myMsg` 값을 읽는 전체 표현식을 쓰시오.

<details><summary>정답</summary>

`props.myMsg`

해설: `defineProps()`가 반환한 `props` 객체의 속성으로 `props.myMsg`처럼 접근합니다.

</details>

114. [05] 자식 컴포넌트에서 전달받은 props를 직접 수정하면 안 되는 성질을 뜻하는 한글 4글자(띄어쓰기 포함) 용어를 쓰시오.

<details><summary>정답</summary>

`읽기 전용`

해설: props는 자식에게 읽기 전용으로 전달되므로 직접 재할당하면 경고와 함께 무시됩니다.

</details>

115. [05] `ParentChild`가 `Parent`로부터 받은 `myMsg`를 `ParentGrandChild`에 전달할 때 `<ParentGrandChild ___="myMsg" />`의 빈칸에 들어갈 표기를 쓰시오.

<details><summary>정답</summary>

`:my-msg`

해설: 변수 `myMsg`의 값을 동적으로 전달해야 하므로 `:`와 kebab-case를 사용해 `:my-msg`로 씁니다.

</details>

116. [05] 자식이 부모에게 `someEvent`를 템플릿에서 직접 발신하는 버튼 코드 `<button @click="___">클릭</button>`의 빈칸에 들어갈 코드를 작은따옴표로 쓰시오.

<details><summary>정답</summary>

`$emit('someEvent')`

해설: 템플릿 표현식에서는 `$emit('someEvent')`로 직접 사용자 정의 이벤트를 발신할 수 있습니다.

</details>

117. [05] 부모 컴포넌트에서 자식이 발신한 `emitArgs` 이벤트를 `getNumbers` 함수로 수신할 때 작성하는 이벤트 리스너 속성 전체를 `@` 약어로 쓰시오.

<details><summary>정답</summary>

`@emit-args="getNumbers"`

해설: camelCase로 발신된 `emitArgs`는 부모 템플릿에서 kebab-case인 `@emit-args`로 수신합니다.

</details>

118. [05] `ParentGrandChild` → `ParentChild` → `Parent`처럼 깊은 계층의 이벤트 릴레이 문제를 해결하기 위해 이후 수업에서 배우는 상태 관리 라이브러리 이름을 쓰시오.

<details><summary>정답</summary>

`Pinia`

해설: 계층이 깊어질수록 늘어나는 props/emit 릴레이 코드는 State Management(Pinia) 수업에서 해결합니다.

</details>

119. [05] 문자열 배열 방식으로 `myMsg` prop을 선언하는 `defineProps` 호출 코드 전체를 작은따옴표로 쓰시오.

<details><summary>정답</summary>

`defineProps(['myMsg'])`

해설: 문자열 배열 방식은 `defineProps(['myMsg'])`처럼 camelCase 문자열 요소로 props를 선언합니다.

</details>

120. [05] 배열 방식으로 `updateName` 이벤트를 선언하고 `emit` 상수에 할당하는 코드 전체를 작은따옴표로 쓰시오.

<details><summary>정답</summary>

`const emit = defineEmits(['updateName'])`

해설: `defineEmits`가 반환하는 함수를 `const emit`에 받아 `<script setup>` 내에서 이벤트를 발신합니다.

</details>

121. [05] 부모에서 자식으로 데이터를 전달하는 행위를 나타내는 2단어 영문 표현을 쓰시오. (각 단어 첫 글자 대문자)

<details><summary>정답</summary>

`Pass Props`

해설: 부모는 자식에게 데이터를 전달(Pass Props)하고 자식은 부모에게 이벤트를 알립니다(Emit Events).

</details>

122. [05] 자식에서 부모로 이벤트를 알리는 행위를 나타내는 2단어 영문 표현을 쓰시오. (각 단어 첫 글자 대문자)

<details><summary>정답</summary>

`Emit Events`

해설: 컴포넌트 간 협력은 하향식 `Pass Props`와 상향식 `Emit Events`로 이루어집니다.

</details>

## 단답형 · 06 Vue Router

123. [06] Vue Router에서 페이지를 새로고침하지 않고 URL을 변경하는 링크를 만드는 컴포넌트 이름을 쓰시오. (꺾쇠 제외)

<details><summary>정답</summary>

`RouterLink`

해설: `<RouterLink>`는 페이지를 다시 로드하지 않고 URL을 변경하며 HTML의 `<a>` 태그로 렌더링됩니다.

</details>

124. [06] Vue Router에서 현재 URL 경로와 일치하는 컴포넌트가 렌더링되는 자리 표시자 컴포넌트 이름을 쓰시오. (꺾쇠 제외)

<details><summary>정답</summary>

`RouterView`

해설: `<RouterView>`는 현재 활성화된 라우트에 해당하는 컴포넌트를 화면에 표시합니다.

</details>

125. [06] Vue Router 프로젝트에서 라우팅 정보와 경로별 컴포넌트 매핑 설정이 작성되는 파일의 `src/` 이하 경로를 쓰시오.

<details><summary>정답</summary>

`router/index.js`

해설: `src/router/index.js`에 주소 목록과 각 주소에 연결할 컴포넌트를 작성합니다.

</details>

126. [06] `RouterView` 위치에 렌더링할 페이지 단위 컴포넌트를 일반 컴포넌트와 분류해 저장하는 디렉터리 이름을 쓰시오.

<details><summary>정답</summary>

`views`

해설: `src/views` 폴더에 페이지 컴포넌트를 두고 이름 끝을 `View`로 짓는 것을 권장합니다.

</details>

127. [06] `router/index.js`에서 새 라우터 인스턴스를 생성할 때 호출하는 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`createRouter`

해설: `createRouter({ history, routes })` 함수로 라우터 인스턴스를 생성합니다.

</details>

128. [06] `#` 없는 깔끔한 URL을 사용하기 위해 HTML5 History API 기반 히스토리를 생성하는 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`createWebHistory`

해설: `createWebHistory(import.meta.env.BASE_URL)`는 `#` 없이 일반 URL 경로를 사용하게 합니다.

</details>

129. [06] `<RouterLink>`가 현재 경로와 정확히 일치할 때 자동으로 부여하는 CSS 클래스 이름을 쓰시오.

<details><summary>정답</summary>

`router-link-exact-active`

해설: `router-link-exact-active`는 현재 주소와 정확히 일치할 때, `router-link-active`는 포함될 때 부여됩니다.

</details>

130. [06] `<RouterLink>`가 현재 경로를 포함할 때 자동으로 부여하는 CSS 클래스 이름을 쓰시오.

<details><summary>정답</summary>

`router-link-active`

해설: `router-link-active`는 현재 URL이 링크의 경로를 포함할 때 자동으로 붙는 활성 클래스입니다.

</details>

131. [06] 동적 경로 매칭(Dynamic Route Matching)에서 URL 경로의 일부를 매개변수로 지정할 때 변수명 앞에 붙이는 기호 하나를 쓰시오.

<details><summary>정답</summary>

`:`

해설: `path: '/user/:id'`처럼 콜론(`:`)을 붙여 동적 매개변수를 선언합니다.

</details>

132. [06] `<RouterLink :to="{ name: 'user', ___: { id: userId } }">`에서 동적 경로 매개변수를 전달하기 위해 빈칸에 쓰는 속성 이름을 쓰시오.

<details><summary>정답</summary>

`params`

해설: 동적 경로의 매개변수는 `to` 객체의 `params` 속성에 객체 형태로 전달합니다.

</details>

133. [06] 템플릿에서 현재 활성화된 라우트의 매개변수 `id` 값을 직접 참조할 때 사용하는 표현식을 쓰시오. (콧수염 구문 제외)

<details><summary>정답</summary>

`$route.params.id`

해설: 템플릿에서는 내장 `$route` 객체를 통해 `$route.params.id`로 매개변수에 접근할 수 있습니다.

</details>

134. [06] `<script setup>`에서 현재 활성화된 경로 정보(route 객체)를 얻기 위해 `vue-router`에서 가져와 호출하는 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`useRoute`

해설: `useRoute()`는 `params`, `query`, `name` 등 현재 경로의 읽기 전용 반응형 정보를 담은 route 객체를 반환합니다.

</details>

135. [06] `<script setup>`에서 페이지 이동 등 라우팅 제어를 담당하는 router 인스턴스를 얻기 위해 호출하는 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`useRouter`

해설: `useRouter()`는 `push`, `replace` 등 내비게이션 메서드를 제공하는 router 인스턴스를 반환합니다.

</details>

136. [06] 중첩 라우트(Nested Routes)를 정의하기 위해 부모 라우트 설정 객체 안에 배열 형태로 작성하는 옵션 속성 이름을 쓰시오.

<details><summary>정답</summary>

`children`

해설: `children` 배열 안에 자식 라우트 객체들을 정의해 중첩된 라우팅을 구성합니다.

</details>

137. [06] 프로그래밍 방식으로 다른 URL로 이동하면서 history stack에 새 항목을 추가해 뒤로 가기가 가능하게 하는 `router` 메서드 이름을 쓰시오. (메서드 이름만)

<details><summary>정답</summary>

`push`

해설: `router.push()`는 history stack에 새 기록을 쌓으며 이동하므로 뒤로 가기로 이전 페이지에 돌아갈 수 있습니다.

</details>

138. [06] 프로그래밍 방식으로 현재 위치를 교체해 이동 전 URL로 뒤로 가기가 불가능하게 하는 `router` 메서드 이름을 쓰시오. (메서드 이름만)

<details><summary>정답</summary>

`replace`

해설: `router.replace()`는 history stack에 새 항목을 쌓지 않고 현재 항목을 교체합니다.

</details>

139. [06] 애플리케이션 전역에서 다른 URL로 이동하기 직전에 실행되는 전역 가드 메서드 이름을 쓰시오. (메서드 이름만)

<details><summary>정답</summary>

`beforeEach`

해설: `router.beforeEach((to, from) => {})`는 모든 라우트 전환 직전에 실행되는 전역 가드입니다.

</details>

140. [06] `beforeEach`와 모든 컴포넌트 가드가 실행된 후 내비게이션이 확정되기 직전에 호출되는 전역 가드 메서드 이름을 쓰시오. (메서드 이름만)

<details><summary>정답</summary>

`beforeResolve`

해설: `beforeResolve`는 모든 가드가 통과된 뒤 내비게이션 확정 직전에 호출되는 전역 가드입니다.

</details>

141. [06] 내비게이션이 확정된 직후 호출되어 이동을 취소할 수 없고 로깅 같은 후처리에 사용하는 전역 가드 메서드 이름을 쓰시오. (메서드 이름만)

<details><summary>정답</summary>

`afterEach`

해설: `afterEach`는 이동 확정 직후 실행되며 내비게이션을 중단하거나 변경할 수 없습니다.

</details>

142. [06] `router/index.js`의 특정 라우트 객체에 직접 정의해 해당 라우트에 진입할 때만 실행되는 라우터 가드(Per-route Guard) 속성 이름을 쓰시오.

<details><summary>정답</summary>

`beforeEnter`

해설: `beforeEnter`는 다른 URL에서 해당 특정 라우트로 진입할 때만 실행됩니다.

</details>

143. [06] 현재 라우트에서 다른 라우트로 떠나기 직전에 실행되는 컴포넌트 가드 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`onBeforeRouteLeave`

해설: `onBeforeRouteLeave`는 사용자가 현재 페이지를 떠나는 동작을 제어할 때 사용합니다.

</details>

144. [06] 이미 렌더링된 컴포넌트가 같은 라우트 내에서 업데이트(`/user/1` → `/user/100`)되기 전에 실행되는 컴포넌트 가드 함수 이름을 쓰시오. (함수 이름만)

<details><summary>정답</summary>

`onBeforeRouteUpdate`

해설: `onBeforeRouteUpdate`는 재사용되는 컴포넌트에서 라우트 매개변수 등이 변경될 때 실행됩니다.

</details>

145. [06] 내비게이션 가드 콜백 함수의 두 매개변수 중 '이동할 URL 정보'가 담긴 첫 번째 매개변수 이름을 쓰시오.

<details><summary>정답</summary>

`to`

해설: 가드 콜백 `(to, from)`에서 `to`는 이동할 대상 Route 객체, `from`은 현재 Route 객체입니다.

</details>

146. [06] 내비게이션 가드 콜백 함수의 두 매개변수 중 '현재 URL 정보'가 담긴 두 번째 매개변수 이름을 쓰시오.

<details><summary>정답</summary>

`from`

해설: `from`은 떠나려는 현재 URL의 Route 정보를 담고 있습니다.

</details>

147. [06] 내비게이션 가드 콜백 함수에서 현재 라우트 이동을 취소하기 위해 반환(return)하는 JavaScript 값을 쓰시오.

<details><summary>정답</summary>

`false`

해설: 가드에서 `return false`를 반환하면 현재 내비게이션이 취소되고 `from` 경로로 유지됩니다.

</details>

148. [06] `main.js`에서 Vue 앱 인스턴스 `app`에 `router` 플러그인을 등록하는 코드 한 줄을 쓰시오.

<details><summary>정답</summary>

`app.use(router)`

해설: `main.js`에서 `app.use(router)`를 호출해야 앱 전체에서 Vue Router를 사용할 수 있습니다.

</details>

149. [06] `<RouterLink>`에 경로 문자열 대신 Named Route `'home'`으로 이동하도록 연결할 때 `to` 속성 전체를 약어로 쓰시오.

<details><summary>정답</summary>

`:to="{ name: 'home' }"`

해설: Named Routes는 `v-bind` 약어 `:`를 사용해 `to`에 `{ name: 'home' }` 객체를 전달합니다.

</details>

150. [06] 중첩 라우트에서 부모 경로(`/user/:id`)로 바로 접속했을 때 기본 자식 컴포넌트를 렌더링하기 위해 자식 라우트의 `path`에 지정하는 값을 작은따옴표 포함해 쓰시오.

<details><summary>정답</summary>

`''`

해설: `children` 배열에 `{ path: '', name: 'user', component: UserProfile }`처럼 빈 문자열 경로를 지정합니다.

</details>

## 서술형 · 01 Introduction of Vue

1. [01] SPA(Single Page Application)의 작동 원리를 최초 로드와 이후 페이지 갱신 과정으로 나누어 설명하시오.

<details><summary>모범 답안</summary>

최초 로드 시 애플리케이션에 필요한 주요 리소스를 다운로드하고, 이후 페이지 갱신 시에는 필요한 데이터만 비동기적으로 받아 화면의 필요한 부분만 동적으로 갱신한다.

핵심 키워드: 최초 로드, 비동기, 필요한 데이터, 동적 갱신

</details>

2. [01] CSR(Client Side Rendering) 방식이 서버에서 화면을 그리는 방식과 어떻게 다른지 작동 원리를 중심으로 설명하시오.

<details><summary>모범 답안</summary>

서버는 최소한의 HTML과 JavaScript 파일만 전송하고, 브라우저가 JavaScript를 실행해 필요한 데이터를 API로 비동기 요청하여 동적으로 화면 콘텐츠를 생성한다.

핵심 키워드: 최소한의 HTML, JavaScript 실행, 비동기 API, 동적 생성

</details>

3. [01] CSR과 SPA 조합의 주요 장점 두 가지를 이유와 함께 쓰시오.

<details><summary>모범 답안</summary>

필요한 데이터(JSON)만 받아 화면 일부만 갱신하므로 페이지 전환이 빠르고 서버 부하가 줄어들며, 새로고침이 없어 네이티브 앱과 유사한 사용자 경험을 제공한다.

핵심 키워드: 빠른 페이지 전환, 서버 부하 감소, 새로고침 없음, 사용자 경험

</details>

4. [01] CSR과 SPA 조합의 주요 단점 두 가지를 원인과 함께 쓰시오.

<details><summary>모범 답안</summary>

JavaScript를 다운로드하고 실행할 때까지 화면이 그려지지 않아 초기 로드 속도가 느리며, 초기 HTML에 콘텐츠가 비어 있어 검색 엔진 최적화(SEO)에 불리할 수 있다.

핵심 키워드: 느린 초기 로드 속도, JS 실행 지연, SEO 문제, 빈 HTML

</details>

5. [01] 현대 웹 개발에서 Vanilla JS만으로 개발하기 어렵고 Client-side frameworks가 필요한 이유를 데이터 관리 관점에서 설명하시오.

<details><summary>모범 답안</summary>

다루는 데이터가 많아지면서 같은 값이 출력되는 여러 DOM 요소를 매번 직접 찾아 수정하는 반복 코드가 늘어나므로, 상태 변경 시 UI를 일관성 있게 자동 추적하고 업데이트하는 도구가 필요하다.

핵심 키워드: 데이터 증가, DOM 직접 조작 반복, 상태 추적, 일관성 있는 UI 업데이트

</details>

6. [01] Vue의 두 가지 핵심 기능인 '선언적 렌더링'과 '반응성'의 개념을 각각 설명하시오.

<details><summary>모범 답안</summary>

선언적 렌더링은 HTML 확장 템플릿 구문으로 JavaScript 상태 기반의 UI를 선언적으로 작성하는 것이고, 반응성은 상태 변경을 자동 추적해 DOM을 업데이트하는 기능이다.

핵심 키워드: 선언적 렌더링, 템플릿 구문, 반응성, 상태 변경 추적, DOM 자동 업데이트

</details>

7. [01] 컴포넌트 기반 아키텍처에서 컴포넌트란 무엇이며, 이를 통해 애플리케이션이 어떤 구조를 이루는지 설명하시오.

<details><summary>모범 답안</summary>

컴포넌트는 UI를 독립적이고 재사용 가능한 일부분으로 분할한 코드 블록이며, 각 부분을 개별적으로 다룸으로써 애플리케이션이 자연스럽게 중첩된 컴포넌트 트리 형태로 구성된다.

핵심 키워드: 재사용 가능한 코드 블록, 독립적 분할, 중첩된 트리 형태

</details>

8. [01] Vue에서 `ref()` 함수의 역할과, 스크립트 내부 및 템플릿 내부에서의 값 접근 방식 차이를 설명하시오.

<details><summary>모범 답안</summary>

`ref()`는 인자를 `.value` 속성을 가진 반응형 객체로 감싸 반환하며, 스크립트에서는 `.value`로 접근해야 하지만 템플릿에서는 자동으로 언래핑되어 `.value` 없이 사용한다.

핵심 키워드: 반응형 상태 선언, `.value` 래핑, 템플릿 자동 언래핑

</details>

9. [01] CDN 방식의 Vue에서 `setup()` 함수가 반드시 객체를 `return`해야 하는 이유를 설명하시오.

<details><summary>모범 답안</summary>

`setup()`은 컴포넌트 동작 전 상태와 함수를 준비하는 시작점이며, 반환된 객체에 포함된 속성과 함수만 템플릿에서 참조해 사용할 수 있기 때문이다.

핵심 키워드: 초기 설정, 객체 반환(return), 템플릿 사용 가능

</details>

10. [01] 기존 Django(MPA + SSR) 방식과 Vue(SPA + CSR) 방식이 링크 클릭 시 동작하는 차이를 비교하여 쓰시오.

<details><summary>모범 답안</summary>

Django는 링크 클릭 시 서버에 새 HTML을 요청해 페이지 전체가 새로고침되지만, Vue는 서버에서 JSON 데이터만 받아 JavaScript가 화면의 필요한 일부만 교체한다.

핵심 키워드: 새 HTML 요청, 새로고침, JSON 데이터, 화면 일부 교체

</details>

11. [01] Vue와 연결할 Django 백엔드가 기존 Django Template 방식에서 DRF로 바뀌는 이유를 설명하시오.

<details><summary>모범 답안</summary>

CSR 구조에서는 브라우저의 Vue가 화면 렌더링을 담당하므로, 서버인 Django는 완성된 HTML 대신 화면 구성에 필요한 JSON 데이터만 응답하는 API 서버 역할을 해야 하기 때문이다.

핵심 키워드: 브라우저 렌더링, HTML 대신 JSON, API 응답, DRF

</details>

12. [01] `createApp()`과 `mount()`의 역할을 Vue 애플리케이션 생성 흐름에 따라 설명하시오.

<details><summary>모범 답안</summary>

`createApp()`에 최상위 Root 컴포넌트 객체를 전달해 Vue 앱 인스턴스를 생성한 뒤, `mount()`를 한 번 호출하여 해당 인스턴스를 실제 HTML DOM 요소에 연결한다.

핵심 키워드: createApp, Root 컴포넌트, 앱 인스턴스 생성, mount, DOM 연결

</details>

13. [01] Vanilla JS의 명령형 방식과 Vue의 선언형 방식이 화면을 갱신하는 과정의 차이를 설명하시오.

<details><summary>모범 답안</summary>

명령형 방식은 `querySelector`로 DOM 요소를 직접 찾아 `textContent`를 수정해야 하지만, Vue의 선언형 방식은 `ref` 데이터 값만 바꾸면 Vue가 자동으로 화면을 갱신한다.

핵심 키워드: 명령형, DOM 직접 조작, 선언형, 데이터만 변경, 자동 갱신

</details>

14. [01] 콧수염 구문(`{{ }}`)의 역할과 그 내부에 작성할 수 있는 코드의 특징을 쓰시오.

<details><summary>모범 답안</summary>

콧수염 구문은 `setup`에서 반환된 데이터 값을 기반으로 템플릿에 동적 텍스트를 렌더링하며, 변수 이름뿐만 아니라 하나의 값으로 평가되는 JavaScript 표현식을 작성할 수 있다.

핵심 키워드: 동적 텍스트 렌더링, 반환된 데이터, JavaScript 표현식

</details>

15. [01] Client-side frameworks를 사용함으로써 얻을 수 있는 세 가지 주요 이점을 쓰시오.

<details><summary>모범 답안</summary>

실시간 데이터 업데이트를 통한 동적이고 반응적인 웹 앱 개발, 컴포넌트 기반 아키텍처와 모듈화를 통한 코드 재사용성 증가, 강력한 개발 도구 지원을 통한 개발 생산성 향상이 있다.

핵심 키워드: 동적·반응적 개발, 코드 재사용성(컴포넌트), 개발 생산성 향상

</details>

16. [01] Vue가 React나 Angular와 비교해 입문자나 단기 프로젝트에서 학습하기 좋은 이유를 쓰시오.

<details><summary>모범 답안</summary>

간결하고 직관적인 문법과 잘 정리된 공식 문서 덕분에 학습 곡선이 낮아 빠르게 익힐 수 있으며, 활발한 커뮤니티와 풍부한 생태계를 통해 효율적으로 결과물을 만들 수 있다.

핵심 키워드: 낮은 학습 곡선, 간결·직관적 문법, 잘 정리된 문서, 커뮤니티·생태계

</details>

17. [01] CDN 방식과 NPM(Vite) 방식의 준비 과정 및 파일 구성 차이를 비교하여 쓰시오.

<details><summary>모범 답안</summary>

CDN 방식은 `<script>` 한 줄로 준비해 `.html` 파일 하나로 작성하는 반면, NPM 방식은 Node 설치와 프로젝트 생성을 거쳐 여러 개의 `.vue` 파일로 구성한다.

핵심 키워드: `<script>` 한 줄, `.html` 하나, Node 설치, `.vue` 여러 개

</details>

18. [01] Vue에서 `v-on` 디렉티브를 사용해 상태를 변경하고 화면을 업데이트하는 과정을 설명하시오.

<details><summary>모범 답안</summary>

`v-on` 디렉티브로 클릭이나 입력 같은 DOM 이벤트를 수신해 연결된 함수를 실행하고, 함수 내부에서 `ref` 변수의 `.value`를 변경하면 반응성에 의해 템플릿이 자동 업데이트된다.

핵심 키워드: DOM 이벤트 수신, 핸들러 함수 실행, `.value` 변경, 자동 업데이트

</details>

19. [01] CSR과 SPA의 초기 로딩 속도 및 SEO 단점을 현대 웹 개발에서 어떻게 보완하고 있는지 쓰시오.

<details><summary>모범 답안</summary>

Next.js나 Nuxt 같은 하이브리드 프레임워크를 활용하여 SPA의 부드러운 사용자 경험 장점은 유지하면서 초기 로딩 속도와 SEO 문제를 대부분 해결할 수 있다.

핵심 키워드: Next.js, Nuxt, 하이브리드 프레임워크, SEO·초기 로딩 해결

</details>

20. [01] Frontend Development의 정의와 클라이언트·프레임워크·서버의 상호작용 관계를 설명하시오.

<details><summary>모범 답안</summary>

Frontend Development는 HTML, CSS, JS로 사용자가 직접 상호작용하는 UI와 UX를 만드는 것이며, 프론트엔드 프레임워크는 클라이언트와 서버(Django) 사이에서 UI와 데이터 통신을 중개한다.

핵심 키워드: UI/UX, 사용자 상호작용, 클라이언트와 서버 중개

</details>

## 서술형 · 02 Basic Syntax 01

21. [02] Vue의 Directive(디렉티브)란 무엇이며 어떤 역할을 하는지 설명하시오.

<details><summary>모범 답안</summary>

디렉티브는 `'v-'` 접두사가 붙은 Vue의 특수 속성으로, 속성 값인 JavaScript 표현식이 변경될 때 DOM 요소에 특정 반응형 동작을 선언적으로 적용하는 명령어다.

핵심 키워드: `v-` 접두사, 특수 속성, 표현식 변경, 반응형 DOM 동작

</details>

22. [02] 콧수염 구문(`{{ }}`)과 `v-html` 디렉티브의 차이점 및 `v-html` 사용 시 주의사항을 쓰시오.

<details><summary>모범 답안</summary>

콧수염 구문은 데이터를 일반 텍스트로 해석하지만 `v-html`은 실제 HTML 요소로 렌더링하며, 문자열을 그대로 실행해 XSS 공격 위험이 있으므로 사용자 입력에는 절대 사용하면 안 된다.

핵심 키워드: 일반 텍스트, 실제 HTML 출력, XSS 공격 위험, 사용자 입력 금지

</details>

23. [02] Vue 템플릿의 콧수염 구문이나 디렉티브 값에 `if`문이나 변수 선언문을 쓸 수 없는 이유와 대안을 쓰시오.

<details><summary>모범 답안</summary>

바인딩 내부에는 하나의 값으로 평가되는 단일 JavaScript 표현식만 허용되고 문(statement)은 사용할 수 없으므로, 조건 분기는 삼항 표현식으로 작성해야 한다.

핵심 키워드: 단일 표현식, 문(statement) 불가, 삼항 표현식

</details>

24. [02] Directive 전체 구문의 4가지 구성 요소(Name, Argument, Modifiers, Value)의 역할을 간략히 쓰시오.

<details><summary>모범 답안</summary>

Name은 기능의 이름, Argument는 콜론 뒤의 동작 대상, Modifiers는 점 뒤에서 기본 동작을 수정하는 접미사, Value는 디렉티브에 연결되는 JavaScript 표현식이다.

핵심 키워드: Name(기능), Argument(대상), Modifiers(동작 수정), Value(표현식)

</details>

25. [02] HTML 속성에 데이터를 바인딩할 때 콧수염 구문 대신 `v-bind`를 사용하는 이유와 바인딩 값이 `null`일 때의 동작을 쓰시오.

<details><summary>모범 답안</summary>

콧수염 구문은 HTML 속성 내부에서 사용할 수 없기 때문에 `v-bind`로 속성과 데이터를 동기화하며, 바인딩 값이 `null`이나 `undefined`이면 해당 속성은 렌더링 요소에서 제거된다.

핵심 키워드: HTML 속성 내 콧수염 불가, 동기화, `null`/`undefined` 시 속성 제거

</details>

26. [02] 동적 인자 이름(`:[key]="myValue"`)의 동작 방식과 HTML 파일 작성 시 주의사항을 쓰시오.

<details><summary>모범 답안</summary>

대괄호 안의 JavaScript 표현식이 평가된 결과를 디렉티브의 최종 인자 이름으로 사용하며, HTML 파일에 직접 작성할 때는 소문자로만 써야 하고 띄어쓰기나 따옴표를 넣을 수 없다.

핵심 키워드: 대괄호 표현식 평가, 최종 인자, 소문자 작성, 띄어쓰기·따옴표 불가

</details>

27. [02] Vue가 `:class`와 `:style` 바인딩에서 단순 문자열 연결 대신 객체나 배열 구문을 지원하는 이유를 쓰시오.

<details><summary>모범 답안</summary>

단순한 문자열 연결로 여러 클래스나 인라인 스타일을 동적으로 조합하는 것은 번거롭고 오류가 발생하기 쉬우므로, 객체와 배열 구문으로 직관적이고 안전하게 제어할 수 있게 지원한다.

핵심 키워드: 문자열 연결 번거로움, 오류 방지, 객체·배열 구문

</details>

28. [02] `:class`에 객체를 바인딩하는 방식과 배열을 바인딩하는 방식의 동작 차이를 설명하시오.

<details><summary>모범 답안</summary>

객체 바인딩은 속성 값의 불리언 참·거짓에 따라 특정 클래스를 동적으로 켜고 끄며, 배열 바인딩은 배열에 담긴 여러 클래스 이름이나 조건부 객체를 목록으로 한꺼번에 적용한다.

핵심 키워드: 객체(불리언 조건 전환), 배열(클래스 목록 적용)

</details>

29. [02] `:style`에 여러 스타일 객체를 배열로 바인딩했을 때 병합 규칙과 속성 충돌 시 우선순위를 설명하시오.

<details><summary>모범 답안</summary>

배열에 작성된 여러 스타일 객체는 하나로 병합되어 동일한 요소에 적용되며, 서로 다른 객체에 같은 CSS 속성이 겹칠 경우 배열에서 뒤에 오는 객체의 값이 우선 적용된다.

핵심 키워드: 객체 병합, 동일 요소 적용, 뒤의 객체 우선

</details>

30. [02] `v-on`의 Inline handlers와 Method handlers의 차이점과 각각 적합한 사용처를 설명하시오.

<details><summary>모범 답안</summary>

Inline handlers는 이벤트 시 실행할 간단한 JS 코드를 템플릿에 직접 쓰며, Method handlers는 `setup`에 정의한 메서드 이름을 연결해 복잡한 로직을 분리하고 재사용할 때 사용한다.

핵심 키워드: Inline(간단한 로직), Method(복잡한 로직 분리·재사용)

</details>

31. [02] Method handler에서 DOM `event` 객체가 전달되는 방식과, 인라인 핸들러에서 사용자 인자와 함께 `event` 객체를 전달하는 방법을 비교하시오.

<details><summary>모범 답안</summary>

괄호 없이 메서드 이름만 연결하면 첫 번째 인자로 `event` 객체가 자동 전달되지만, 인라인 핸들러에서 사용자 인자를 함께 넘길 때는 특별 변수 `$event`를 원하는 위치에 명시해 전달한다.

핵심 키워드: 괄호 없이 자동 전달, 인라인 핸들러, `$event`, 위치 무관

</details>

32. [02] `event.target`과 `event.currentTarget`의 차이를 설명하시오.

<details><summary>모범 답안</summary>

`event.target`은 사용자가 실제로 클릭하거나 이벤트를 발생시킨 가장 안쪽 요소를 가리키고, `event.currentTarget`은 이벤트 리스너가 실제로 부착되어 있는 요소를 가리킨다.

핵심 키워드: `target`(실제 클릭된 요소), `currentTarget`(리스너 부착 요소)

</details>

33. [02] Vue가 Event Modifiers(`.prevent`, `.stop` 등)를 제공하는 이유를 메서드 설계 관점에서 설명하시오.

<details><summary>모범 답안</summary>

메서드 내부에 `event.preventDefault()` 같은 DOM 이벤트 제어 코드를 직접 작성하지 않고 템플릿에서 처리함으로써, 메서드 로직이 순수하게 데이터 관련 처리에만 집중할 수 있게 하기 위함이다.

핵심 키워드: DOM 제어 코드 분리, 순수 데이터 처리 집중

</details>

34. [02] 이벤트 수식어 `.stop`과 `.prevent`의 동작 차이를 비교하여 쓰시오.

<details><summary>모범 답안</summary>

`.stop`은 `event.stopPropagation()`을 호출해 이벤트가 부모 요소로 전파되는 버블링을 차단하고, `.prevent`는 `event.preventDefault()`를 호출해 폼 제출이나 링크 이동 같은 브라우저 기본 동작을 취소한다.

핵심 키워드: `.stop`(버블링·전파 차단), `.prevent`(브라우저 기본 동작 취소)

</details>

35. [02] 이벤트 수식어를 체이닝할 때 `@click.prevent.self`와 `@click.self.prevent`가 다르게 동작하는 이유를 쓰시오.

<details><summary>모범 답안</summary>

체이닝된 수식어는 작성된 순서대로 실행되므로 `.prevent.self`는 자기 자신과 자식 요소 클릭의 기본 동작까지 모두 막지만, `.self.prevent`는 자기 자신을 클릭했을 때만 기본 동작을 막는다.

핵심 키워드: 작성 순서대로 실행, `.prevent.self`(자식 포함), `.self.prevent`(자기 자신만)

</details>

36. [02] 양방향 바인딩을 `v-bind`와 `v-on`의 조합으로 구현하는 원리를 데이터 흐름 방향과 함께 설명하시오.

<details><summary>모범 답안</summary>

`:value`로 반응형 데이터를 input 요소 화면에 내려보내고, `@input` 이벤트가 발생할 때마다 `event.currentTarget.value`를 다시 반응형 변수에 저장해 양방향으로 동기화한다.

핵심 키워드: `:value`(데이터→화면), `@input`(화면→데이터), 실시간 동기화

</details>

37. [02] `v-model` 디렉티브의 역할과 `v-bind` 및 `v-on`과의 관계를 설명하시오.

<details><summary>모범 답안</summary>

`v-model`은 폼 입력 요소의 값과 반응형 데이터를 실시간으로 동기화하는 양방향 바인딩 디렉티브이며, 내부적으로 `v-bind`로 값을 연결하고 `v-on`으로 이벤트를 감지하는 두 동작의 축약형이다.

핵심 키워드: 폼 요소 양방향 바인딩, 실시간 동기화, `v-bind`와 `v-on`의 축약형

</details>

38. [02] 한글 입력 시 `v-model`의 동작 특징과, 검색창 자동완성처럼 한 글자마다 반응해야 할 때의 해결 방법을 쓰시오.

<details><summary>모범 답안</summary>

`v-model`은 한글처럼 글자를 조합하는 중에는 데이터가 즉시 갱신되지 않고 조합이 끝나야 반영되므로, 한 글자마다 반응해야 하는 기능에서는 `v-bind`와 `v-on`을 함께 사용해야 한다.

핵심 키워드: 한글 조합 중 미갱신, 조합 완료 후 반영, `v-bind`+`v-on` 사용

</details>

39. [02] `v-model`을 단일 체크박스와 여러 개의 체크박스에 사용할 때 연결하는 반응형 변수의 타입과 동작 차이를 설명하시오.

<details><summary>모범 답안</summary>

단일 체크박스는 불리언(`false`/`true`) 값과 연결되어 체크 여부를 저장하고, 여러 체크박스는 배열(`[]`)과 연결되어 현재 선택된 체크박스들의 `value` 값들이 배열에 담긴다.

핵심 키워드: 단일(불리언), 다중(배열), 선택된 `value` 저장

</details>

40. [02] `<select>` 요소에서 `v-model` 초기값이 어떤 `<option>`과도 일치하지 않을 때의 상태와 이를 다루는 일반적인 패턴을 쓰시오.

<details><summary>모범 답안</summary>

초기값이 어떤 옵션과도 일치하지 않으면 선택되지 않은(unselected) 상태로 렌더링되므로, 보통 `disabled` 속성과 빈 문자열 `value=""`를 가진 안내용 `<option>`을 추가해 초기 안내를 표시한다.

핵심 키워드: unselected 상태, `disabled`, `value=""` 옵션

</details>

41. [02] `v-model`의 세 가지 수식어 `.lazy`, `.number`, `.trim`의 동작을 각각 쓰시오.

<details><summary>모범 답안</summary>

`.lazy`는 `change` 시점에 값을 반영하고, `.number`는 입력값을 숫자로 변환하며, `.trim`은 입력값의 앞뒤 공백을 자동으로 제거한다.

핵심 키워드: `.lazy`(change 시점), `.number`(숫자 변환), `.trim`(앞뒤 공백 제거)

</details>

42. [02] `v-model`이 적용되는 HTML 요소 종류별(텍스트 input, checkbox, select)로 연결하는 속성과 감지하는 이벤트를 설명하시오.

<details><summary>모범 답안</summary>

텍스트 input과 textarea는 `value` 속성과 `input` 이벤트를, checkbox와 radio는 `checked` 속성과 `change` 이벤트를, select는 `value` 속성과 `change` 이벤트를 사용한다.

핵심 키워드: `value`/`input`, `checked`/`change`, `value`/`change`

</details>

43. [02] Vue 템플릿에서 문자열 리터럴을 디렉티브의 값으로 전달할 때 주의해야 할 표기 규칙을 쓰시오.

<details><summary>모범 답안</summary>

디렉티브의 속성 값은 기본적으로 JavaScript 표현식(변수명 등)으로 해석되므로, 일반 문자열 리터럴을 값으로 주려면 `"'문자열'"`처럼 따옴표로 한 번 더 감싸야 한다.

핵심 키워드: JS 표현식 해석, 문자열 리터럴, 따옴표 이중 감싸기

</details>

44. [02] `v-bind`의 정적 `class` 속성과 동적 `:class` 디렉티브를 같은 태그에 함께 작성했을 때의 동작을 설명하시오.

<details><summary>모범 답안</summary>

일반 `class` 속성과 `:class` 디렉티브는 서로 덮어쓰지 않고 공존할 수 있으며, 최종 렌더링 시 일반 클래스와 동적 조건이 참인 클래스들이 함께 병합되어 적용된다.

핵심 키워드: 공존 가능, 덮어쓰지 않음, 클래스 병합

</details>

45. [02] `v-on` 디렉티브가 다른 디렉티브들과 달리 속성 값에 단일 표현식뿐 아니라 문장(statement)도 허용하는 특징을 예시와 함께 설명하시오.

<details><summary>모범 답안</summary>

대부분의 디렉티브는 하나의 값으로 평가되는 표현식만 허용하지만, `v-on`은 이벤트 발생 시 동작을 실행하는 용도이므로 `count++; log()`처럼 여러 문장을 작성할 수 있다.

핵심 키워드: 예외 디렉티브, 문장(statement) 허용, 동작 실행

</details>

## 서술형 · 03 Basic Syntax 02

46. [03] `computed()` 속성의 가장 큰 특징인 캐싱(caching)이 어떻게 동작하며 어떤 장점을 주는지 설명하시오.

<details><summary>모범 답안</summary>

`computed`는 의존하는 반응형 데이터가 변경될 때만 재평가하고 결과를 임시 저장해 두므로, 의존 데이터가 바뀌지 않으면 여러 번 접근해도 중복 계산 없이 캐시된 값을 즉시 반환해 성능에 유리하다.

핵심 키워드: 의존 데이터 변경 시 재평가, 결과 캐싱, 중복 계산 방지, 성능 유리

</details>

47. [03] `computed`와 `method`의 실행 시점 차이와 각각 어떤 상황에서 사용하는 것이 적절한지 비교하여 쓰시오.

<details><summary>모범 답안</summary>

`computed`는 의존 데이터가 바뀔 때만 재계산해 결과를 캐싱하므로 계산된 값을 보여줄 때 쓰고, `method`는 재렌더링이나 호출마다 실행되므로 인자가 필요한 계산이나 이벤트 동작 처리에 사용한다.

핵심 키워드: `computed`(의존 변경 시 캐싱), `method`(호출마다 실행, 인자 필요·동작 처리)

</details>

48. [03] `v-if`와 `v-show`가 조건이 `false`일 때 요소를 처리하는 방식의 차이를 DOM과 CSS 관점에서 설명하시오.

<details><summary>모범 답안</summary>

`v-if`는 조건이 거짓이면 해당 요소를 DOM 트리에서 완전히 제거하지만, `v-show`는 요소를 항상 DOM에 렌더링한 상태로 유지하고 CSS `display: none` 속성만 전환해 숨긴다.

핵심 키워드: `v-if`(DOM 완전 제거), `v-show`(DOM 유지, `display: none`)

</details>

49. [03] `v-if`와 `v-show`의 렌더링 비용 특성을 비교하고 각각 어떤 UI에 적합한지 예시와 함께 쓰시오.

<details><summary>모범 답안</summary>

`v-if`는 초기 비용이 낮고 토글 비용이 높아 로그인 여부 메뉴처럼 조건이 거의 안 바뀔 때 적합하며, `v-show`는 초기 비용이 높고 토글 비용이 낮아 탭 메뉴나 드롭다운처럼 자주 전환할 때 적합하다.

핵심 키워드: `v-if`(초기 낮음·토글 높음·변경 드묾), `v-show`(초기 높음·토글 낮음·자주 전환)

</details>

50. [03] 여러 요소를 하나의 조건부 블록으로 묶을 때 `<template>` 태그에 `v-if`를 사용하는 이유와 `v-show`와의 차이점을 쓰시오.

<details><summary>모범 답안</summary>

`<template>`은 실제 DOM에 렌더링되지 않는 보이지 않는 wrapper이므로 불필요한 태그 없이 여러 요소를 조건부로 묶을 수 있으며, `v-show`는 `<template>`과 `v-else`에 사용할 수 없다.

핵심 키워드: 보이지 않는 wrapper, DOM 미렌더링, `v-show` 사용 불가

</details>

51. [03] `v-for` 디렉티브를 사용할 때 반드시 `:key` 속성을 함께 작성해야 하는 이유를 가상 DOM 업데이트 관점에서 설명하시오.

<details><summary>모범 답안</summary>

Vue의 내부 가상 DOM 알고리즘이 이전 목록과 새 목록을 비교할 때 각 노드를 고유하게 식별하여, 변경된 항목만 정확하고 효율적으로 업데이트하고 내부 컴포넌트 상태를 일관되게 유지하기 위함이다.

핵심 키워드: 고유 식별자, 가상 DOM 비교, 효율적 업데이트, 상태 일관성

</details>

52. [03] `v-for`의 `:key` 값으로 배열의 `index`를 사용하면 안 되는 이유를 항목 추가·삭제 상황의 예시와 함께 설명하시오.

<details><summary>모범 답안</summary>

`index`는 자리 번호이므로 맨 앞 항목을 추가하거나 삭제하면 나머지 항목의 인덱스가 밀려, Vue가 같은 번호의 기존 요소를 재사용하면서 입력값이나 체크 상태가 엉뚱한 항목에 붙는 문제가 생긴다.

핵심 키워드: 자리 번호, 인덱스 밀림, 요소 잘못 재사용, 상태 불일치

</details>

53. [03] Vue 3에서 동일한 요소에 `v-for`와 `v-if`를 함께 사용하면 오류가 발생하는 이유를 우선순위 관점에서 설명하시오.

<details><summary>모범 답안</summary>

Vue 3에서는 동일 요소에서 `v-if`가 `v-for`보다 우선순위가 높아 `v-if`가 먼저 평가되므로, `v-for` 범위에서 정의되는 지역 변수에 접근할 수 없어 참조 오류가 발생한다.

핵심 키워드: `v-if` 높은 우선순위, 먼저 평가, `v-for` 변수 접근 불가

</details>

54. [03] `v-for`와 `v-if`를 함께 써야 할 때 문제를 해결하는 두 가지 방법을 설명하시오.

<details><summary>모범 답안</summary>

`computed` 속성으로 이미 조건에 맞게 필터링된 배열을 만들어 `v-for`로 반복하거나, `<template v-for>`로 감싸고 내부 자식 요소로 `v-if`의 위치를 분리하여 해결한다.

핵심 키워드: `computed` 필터링, `<template v-for>`, `v-if` 위치 분리

</details>

55. [03] `watch()` 함수의 구조(인자 구성)와 주된 사용 목적을 설명하시오.

<details><summary>모범 답안</summary>

`watch()`는 첫 번째 인자로 감시할 반응형 `source`, 두 번째 인자로 `(newValue, oldValue)`를 받는 콜백 함수를 전달받아, 데이터 변화에 반응해 API 요청 같은 사이드 이펙트를 수행한다.

핵심 키워드: `source`, `(newValue, oldValue)` 콜백, 데이터 감시, 사이드 이펙트

</details>

56. [03] `computed`와 `watch`의 공통점과 가장 중요한 차이점을 목적 중심으로 비교하여 쓰시오.

<details><summary>모범 답안</summary>

둘 다 반응형 데이터의 변화를 감지해 처리하지만, `computed`는 의존 데이터로부터 새로운 계산 값을 만들어 캐싱·반환하는 반면 `watch`는 값 변화에 반응해 특정 작업(사이드 이펙트)을 수행한다.

핵심 키워드: 데이터 변화 감지(공통), `computed`(값 계산·캐싱), `watch`(행동·사이드 이펙트)

</details>

57. [03] `watch`에서 `ref`로 선언한 배열이나 객체 내부의 변화까지 감지해야 할 때 필요한 설정과, 여러 소스를 감시할 때의 콜백 인자 형태를 쓰시오.

<details><summary>모범 답안</summary>

배열이나 객체 내부의 `push`나 속성 변경까지 감시하려면 `{ deep: true }` 옵션을 추가해야 하며, 여러 소스를 배열로 감시할 때는 콜백의 새 값과 이전 값도 같은 순서의 배열로 전달된다.

핵심 키워드: `{ deep: true }`, 내부 변경 감시, 배열 소스, 배열 형태 인자

</details>

58. [03] Lifecycle Hooks란 무엇이며, `onMounted` 훅이 언제 실행되고 주로 어떤 용도로 사용되는지 설명하시오.

<details><summary>모범 답안</summary>

Lifecycle Hooks는 컴포넌트가 생성·마운트·업데이트·소멸되는 각 생애 주기 시점에 로직을 실행하는 함수이며, `onMounted`는 초기 렌더링과 DOM 생성 직후 실행되어 초기 API 요청 등에 주로 쓰인다.

핵심 키워드: 생애 주기 단계 함수, `onMounted`, 초기 렌더링·DOM 생성 완료, 초기 API 요청

</details>

59. [03] `onUpdated` 훅의 실행 시점과 내부에서 반응형 데이터를 수정하면 안 되는 이유를 설명하시오.

<details><summary>모범 답안</summary>

`onUpdated`는 반응형 데이터 변경으로 DOM 갱신이 끝난 직후 실행되며, 내부에서 반응형 데이터를 다시 바꾸면 변경과 업데이트가 무한 반복될 수 있으므로 데이터 반응 로직은 `watch`를 사용해야 한다.

핵심 키워드: DOM 갱신 직후, 반응형 데이터 수정 금지, 무한 반복, `watch` 사용

</details>

60. [03] Composition API의 Lifecycle Hooks를 작성할 때 `setup()`에서 지켜야 하는 호출 규칙을 쓰시오.

<details><summary>모범 답안</summary>

모든 Composition API 라이프사이클 훅은 Vue가 컴포넌트 초기화 시 올바른 타이밍에 등록할 수 있도록 컴포넌트의 `setup()` 단계에서 반드시 동기적으로 호출되어야 한다.

핵심 키워드: `setup()` 단계, 동기적 호출, 초기화 시 등록

</details>

61. [03] Vue Style Guide의 4가지 우선순위 범주(A, B, C, D)와 각 범주의 의미를 간략히 설명하시오.

<details><summary>모범 답안</summary>

A는 오류 방지를 위한 필수, B는 가독성과 개발자 경험을 높이는 적극 권장, C는 일관성을 위한 권장, D는 잠재적 위험을 고려해야 하는 주의 필요 범주이다.

핵심 키워드: A(필수), B(적극 권장), C(권장), D(주의 필요)

</details>

62. [03] `v-for`로 객체를 순회할 때 사용할 수 있는 변수 구성과 순서를 설명하시오.

<details><summary>모범 답안</summary>

객체는 key-value 쌍으로 이루어져 있어 값만 순회하거나 `(value, key)`, `(value, key, index)` 순서로 값, 키, 인덱스를 조합하여 순회할 수 있다.

핵심 키워드: `value`, `key`, `index`, 순서 조합

</details>

63. [03] `v-for`로 숫자를 반복할 때(`v-for="number in 5"`)와 배열을 반복할 때 시작 값의 차이를 쓰시오.

<details><summary>모범 답안</summary>

배열의 인덱스는 0부터 시작하지만 `v-for`로 숫자를 반복할 때는 0이 아닌 1부터 시작해 지정한 숫자(`1, 2, 3, 4, 5`)까지 반복된다.

핵심 키워드: 배열 인덱스 0 시작, 숫자 반복 1 시작

</details>

64. [03] 중첩된 `v-for`의 동작 방식과 하위 영역(scope)의 변수 접근 특성을 설명하시오.

<details><summary>모범 답안</summary>

바깥쪽 `v-for` 요소 안에 안쪽 `v-for`를 중첩해 2차원 배열이나 객체 내부 배열을 반복 렌더링할 수 있으며, 하위 `v-for` 영역은 상위 `v-for`에서 정의한 변수에 자유롭게 접근할 수 있다.

핵심 키워드: 중첩 반복, 하위 영역(scope), 상위 변수 접근 가능

</details>

65. [03] 템플릿에 복잡한 삼항 연산식 등을 직접 넣는 대신 `computed` 속성을 사용하는 이유를 두 가지 측면에서 쓰시오.

<details><summary>모범 답안</summary>

복잡한 로직을 스크립트로 분리해 템플릿 표현식을 단순하고 읽기 쉽게 만들 수 있으며, 여러 곳에서 재사용할 때 계산 결과를 캐싱해 불필요한 반복 연산을 줄여준다.

핵심 키워드: 템플릿 단순화, 재사용성, 캐싱, 반복 연산 방지

</details>

66. [03] `v-for`의 `:key` 값으로 권장되는 값과 피해야 할 값을 각각 두 가지씩 쓰시오.

<details><summary>모범 답안</summary>

권장되는 `key` 값은 데이터베이스의 고유 ID나 UUID 같은 고유 식별자(number 또는 string)이며, 피해야 할 값은 배열의 인덱스(index)와 객체 자체이다.

핵심 키워드: DB 고유 ID, UUID, 배열 인덱스, 객체 자체

</details>

67. [03] 웹 브라우저의 캐시 예시를 들어 '캐시(Cache)'의 개념과 장점을 설명하시오.

<details><summary>모범 답안</summary>

캐시는 데이터나 결과를 일시적으로 저장해 두는 임시 저장소로, 과거 방문한 웹 페이지에 재접속할 때 모든 데이터를 다시 받지 않고 캐시된 데이터를 재사용해 더 빠르게 렌더링할 수 있다.

핵심 키워드: 임시 저장소, 재사용, 빠른 접근·렌더링

</details>

68. [03] `computed`와 `method`가 같은 결과를 반환하더라도 어떤 기준으로 구분해 선택해야 하는지 핵심 차이를 쓰시오.

<details><summary>모범 답안</summary>

둘의 핵심 차이는 결과가 같은지가 아니라 언제 실행되는지이므로, 의존 데이터 변경 시에만 계산해 결과를 보여줄 때는 `computed`, 인자가 필요하거나 호출마다 실행할 때는 `method`를 선택한다.

핵심 키워드: 실행 시점 차이, 의존 변경 시 캐싱, 인자 필요·호출마다 실행

</details>

69. [03] Cat API 예제에서 `onMounted`와 `v-if`가 함께 사용된 이유를 데이터 흐름 중심으로 설명하시오.

<details><summary>모범 답안</summary>

`onMounted`에서 API를 비동기 요청해 `imgUrl`을 채우므로 초기에는 `imgUrl`이 `null`이고, `v-if="imgUrl"`을 사용해 응답이 도착해 이미지 URL 값이 존재할 때만 `<img>` 태그를 DOM에 렌더링하기 위함이다.

핵심 키워드: `onMounted` 초기 요청, 초기값 `null`, `v-if` 조건부 렌더링

</details>

70. [03] Vue Style Guide에서 숨겨야 할 전체 목록의 렌더링을 피하기 위해 `v-for`와 `v-if`를 같이 쓰려는 경우 어떻게 수정해야 하는지 쓰시오.

<details><summary>모범 답안</summary>

목록 항목과 같은 요소에 `v-if`를 두지 말고, `v-if`를 감싸는 컨테이너 엘리먼트(`<ul>`이나 `<ol>` 등)로 이동시켜 조건이 거짓일 때 목록 전체의 렌더링을 피해야 한다.

핵심 키워드: `v-if` 분리, 컨테이너 엘리먼트(`ul`, `ol`)로 이동

</details>

71. [03] `computed` 속성을 스크립트와 템플릿에서 각각 어떻게 참조하는지 `ref`와 비교해 설명하시오.

<details><summary>모범 답안</summary>

`computed`의 반환값은 계산된 ref(computed ref)이므로 일반 `ref`와 마찬가지로 스크립트에서는 `.value`로 참조하고 템플릿에서는 `.value`를 생략하고 괄호 없이 변수처럼 사용한다.

핵심 키워드: computed ref, 스크립트 `.value`, 템플릿 생략·괄호 없음

</details>

72. [03] Vue 컴포넌트의 생애 주기(Lifecycle) 4단계를 순서대로 나열하고 각 단계의 역할을 간략히 쓰시오.

<details><summary>모범 답안</summary>

컴포넌트는 생성(`setup`), 마운트(초기 렌더링 및 DOM 생성), 업데이트(데이터 변경에 따른 DOM 재렌더링), 소멸(컴포넌트 제거)의 4단계를 거치며 각 시점에 훅을 실행할 수 있다.

핵심 키워드: 생성, 마운트, 업데이트, 소멸

</details>

73. [03] `v-for`의 소스 데이터로 사용할 수 있는 자료형들을 나열하고, `alias in expression` 구문의 의미를 설명하시오.

<details><summary>모범 답안</summary>

`v-for`의 소스 데이터로는 Array, Object, Number, String, Iterable을 사용할 수 있으며, `expression`의 각 요소를 `alias` 변수에 차례로 담아 블록을 반복 렌더링한다.

핵심 키워드: Array, Object, Number, String, Iterable, 반복 렌더링

</details>

## 서술형 · 04 Single File Components

74. [04] Single-File Components(SFC)의 개념과 세 가지 최상위 언어 블록의 역할을 설명하시오.

<details><summary>모범 답안</summary>

SFC는 컴포넌트의 구조, 로직, 스타일을 하나의 `*.vue` 파일로 묶어낸 형식이며, `<template>`은 HTML 구조, `<script>`는 JS 로직과 데이터, `<style>`은 CSS 스타일을 담당한다.

핵심 키워드: `*.vue` 파일, `<template>`, `<script>`, `<style>`

</details>

75. [04] CDN 방식의 `setup()`과 SFC의 `<script setup>` 방식의 차이점을 두 가지 이상 쓰시오.

<details><summary>모범 답안</summary>

CDN 방식은 전역 `Vue`에서 구조분해할당하고 `setup()`에서 반드시 `return`해야 하지만, `<script setup>`은 `import`로 함수를 가져오며 선언한 변수와 함수를 `return` 없이 템플릿에서 바로 사용한다.

핵심 키워드: `import`, `return` 생략, 자동 노출

</details>

76. [04] `<style scoped>` 속성의 역할과 SFC 파일 내에서 `<template>`, `<script setup>`, `<style>` 블록의 개수 제한을 쓰시오.

<details><summary>모범 답안</summary>

`scoped`는 CSS가 현재 컴포넌트에만 적용되도록 범위를 제한하며, 하나의 `.vue` 파일에는 최상위 `<template>`과 `<script setup>`은 각각 하나만, `<style>`은 여러 개 포함할 수 있다.

핵심 키워드: 현재 컴포넌트만 적용, `<template>` 1개, `<script setup>` 1개, `<style>` 여러 개

</details>

77. [04] Vite의 역할과 개발 환경 및 배포 환경에서의 동작 특징을 설명하시오.

<details><summary>모범 답안</summary>

Vite는 Vue를 위한 프론트엔드 빌드 도구로, 개발 시에는 파일을 필요할 때만 제공해 서버 시작과 수정 반영이 매우 빠르며 배포 시에는 최적화된 파일로 묶어주는 번들링을 수행한다.

핵심 키워드: 빌드 도구, 빠른 개발 서버, 배포 시 번들링·최적화

</details>

78. [04] Node.js와 NPM의 개념 및 Vue 프로젝트 개발에서의 역할을 설명하시오.

<details><summary>모범 답안</summary>

Node.js는 Chrome V8 엔진 기반의 Server-Side JS 실행 환경으로 Vite와 npm을 실행하며, NPM은 Node.js의 기본 패키지 관리자로 프로젝트에 필요한 외부 패키지를 설치하고 관리한다.

핵심 키워드: V8 엔진, Server-Side 실행 환경, 패키지 관리자, 외부 패키지 설치·관리

</details>

79. [04] JavaScript 모듈(Module)의 개념과, 프로젝트가 커질 때 발생하는 모듈의 한계 및 해결 도구를 쓰시오.

<details><summary>모범 답안</summary>

모듈은 프로그램을 구성하는 독립적인 `*.js` 코드 블록이며, 모듈 수가 늘어나면 의존성이 깊어지고 성능 병목이 생기므로 여러 모듈을 묶고 최적화하는 번들러(Bundler)로 해결한다.

핵심 키워드: 독립적 `*.js` 파일, 의존성 깊이·성능 병목, 번들러(Bundler)

</details>

80. [04] 번들러(Bundler)의 역할과 트리 쉐이킹(Tree Shaking)의 개념을 설명하시오.

<details><summary>모범 답안</summary>

번들러는 여러 모듈과 정적 자원을 하나로 묶어 HTTP 요청을 줄이고 의존성을 관리하며, 트리 쉐이킹을 통해 `import`하지 않은 미사용 코드를 최종 번들에서 자동 제거해 최적화한다.

핵심 키워드: 파일 묶기, HTTP 요청 감소, 의존성 관리, 트리 쉐이킹(미사용 코드 제거)

</details>

81. [04] `package.json`과 `package-lock.json`의 역할 차이를 설명하시오.

<details><summary>모범 답안</summary>

`package.json`은 필요한 패키지 목록과 허용 버전 범위를 기록한 설계도이고, `package-lock.json`은 실제로 설치된 패키지의 정확한 버전을 고정해 다른 환경에서도 동일한 구성을 재현하게 한다.

핵심 키워드: `package.json`(허용 버전 범위·설계도), `package-lock.json`(정확한 버전 고정·재현성)

</details>

82. [04] `node_modules` 폴더의 역할과 협업이나 Git 관리 시 제외하는 이유를 설명하시오.

<details><summary>모범 답안</summary>

`node_modules`는 `npm install`로 설치된 모든 실제 패키지 파일이 저장되는 폴더이며, 용량이 매우 크고 `package.json`을 통해 `npm install`로 언제든 재생성할 수 있어 Git에서 제외한다.

핵심 키워드: 설치된 패키지 저장소, 큰 용량, `npm install` 재생성, `.gitignore`

</details>

83. [04] `public/` 디렉터리와 `src/assets/` 디렉터리의 사용법 및 빌드 시 처리 차이를 비교하여 쓰시오.

<details><summary>모범 답안</summary>

`public/`은 `import` 없이 `/파일명` 루트 절대 경로로 참조하며 빌드 시 그대로 복사되고, `src/assets/`는 컴포넌트에서 `import`해 사용하며 빌드 시 최적화되고 파일명에 해시가 추가된다.

핵심 키워드: `public`(절대 경로·그대로 복사), `src/assets`(import·최적화·해시 추가)

</details>

84. [04] `index.html`, `src/main.js`, `src/App.vue` 세 파일이 협력하여 Vue 앱을 화면에 띄우는 흐름을 설명하시오.

<details><summary>모범 답안</summary>

브라우저가 유일한 HTML인 `index.html`을 받아 `main.js`를 실행하면, `main.js`가 루트 컴포넌트 `App.vue`로 앱을 생성해 `index.html`의 `#app` 요소에 마운트하고 하위 컴포넌트들을 렌더링한다.

핵심 키워드: `index.html`, `main.js` 실행, `App.vue` 루트 컴포넌트, `#app` 마운트

</details>

85. [04] `vite.config.js`와 `jsconfig.json`의 역할 차이를 `@` 경로 별칭 관점에서 설명하시오.

<details><summary>모범 답안</summary>

`vite.config.js`는 빌드 옵션, 플러그인, 개발 서버 설정과 실제 `@`를 `src`로 치환하는 alias 설정을 담당하고, `jsconfig.json`은 빌드에는 영향 없이 VS Code 편집기가 `@/` 경로를 이해하도록 돕는다.

핵심 키워드: `vite.config.js`(실제 빌드·alias 설정), `jsconfig.json`(VS Code 편집기 인식용)

</details>

86. [04] `package.json`의 `"vue": "^3.5.42"`에서 캐럿(`^`) 표기가 의미하는 버전 범위와 이로 인해 `package-lock.json`이 필요한 이유를 쓰시오.

<details><summary>모범 답안</summary>

`"^3.5.42"`는 3.x.x 중 3.5.42 이상 4.0.0 미만을 허용하므로 설치 시점마다 실제 버전이 달라질 수 있어, 모든 개발자가 동일한 버전을 쓰도록 `package-lock.json`에 정확한 버전을 고정한다.

핵심 키워드: `3.5.42` 이상 `4.0.0` 미만, 설치 시점 차이, 정확한 버전 고정

</details>

87. [04] SFC 파일이 브라우저에서 직접 실행되지 않고 빌드 과정이 필요한 이유를 설명하시오.

<details><summary>모범 답안</summary>

`.vue` 파일은 Vue만의 특수한 단일 파일 형식이라 브라우저가 직접 이해할 수 없으므로, Vite 같은 빌드 도구의 컴파일러를 통해 실행 가능한 JavaScript와 CSS 등으로 변환되어야 한다.

핵심 키워드: 브라우저 직접 해석 불가, 컴파일러, 빌드 도구(Vite), 변환

</details>

88. [04] `npm create vue@latest`로 프로젝트를 생성한 뒤 개발 서버를 실행하기까지의 3단계 명령어와 각 역할을 쓰시오.

<details><summary>모범 답안</summary>

`cd vue-project`로 생성된 프로젝트 폴더로 이동한 뒤, `npm install`로 의존성 패키지를 설치하고, `npm run dev`를 입력해 Vite 개발 서버를 실행한다.

핵심 키워드: `cd`, `npm install`, `npm run dev`

</details>

89. [04] Vue 프로젝트에서 자식 컴포넌트를 생성해 부모 컴포넌트(`App.vue`)에 등록하고 사용하는 3단계를 설명하시오.

<details><summary>모범 답안</summary>

`src/components` 폴더에 자식 `.vue` 파일을 생성한 뒤, 부모 컴포넌트의 `<script setup>`에서 `@/components/...` 경로로 `import`하고 `<template>`에서 태그 형태로 작성해 사용한다.

핵심 키워드: `components` 폴더 생성, `import`, `<template>` 태그 사용

</details>

90. [04] `src/components/` 폴더의 역할과, 하나의 하위 컴포넌트(`MyComponentItem`)를 여러 번 배치했을 때 확인할 수 있는 컴포넌트의 장점을 쓰시오.

<details><summary>모범 답안</summary>

`src/components/`는 재사용할 `.vue` 컴포넌트를 모아 두는 폴더이며, 하나의 하위 컴포넌트를 여러 번 반복 배치해 독립적인 UI 조각을 쉽게 재사용하고 유지보수할 수 있는 장점을 확인할 수 있다.

핵심 키워드: 재사용 컴포넌트 보관, 반복 배치, 재사용성·유지보수성

</details>

91. [04] `npm install` 명령어를 실행할 때 반드시 지켜야 하는 실행 위치와 환경 조건을 쓰시오.

<details><summary>모범 답안</summary>

`npm install`은 참조할 `package.json` 파일이 위치한 프로젝트 루트 디렉터리에서 실행해야 하며, 외부 저장소에서 패키지를 다운로드하므로 반드시 네트워크가 연결된 상태여야 한다.

핵심 키워드: `package.json` 위치, 프로젝트 루트, 네트워크 연결

</details>

92. [04] `npm run dev`와 `npm run build`의 동작 차이를 번들링 관점에서 설명하시오.

<details><summary>모범 답안</summary>

개발 중(`npm run dev`)에는 파일을 묶지 않고 필요할 때 바로 제공해 빠른 개발 서버 시작을 지원하며, 배포용(`npm run build`)에는 모든 모듈을 하나로 묶고 압축해 `dist/` 폴더에 번들을 생성한다.

핵심 키워드: `npm run dev`(묶지 않고 즉시 제공), `npm run build`(번들링·압축·`dist/`)

</details>

93. [04] Vue 프로젝트에서 `index.html`이 Vue 앱이 SPA인 이유와 어떻게 연결되는지 설명하시오.

<details><summary>모범 답안</summary>

프로젝트 전체에서 브라우저가 처음 받는 HTML 파일은 `index.html` 하나뿐이며, `main.js`가 이 파일의 `#app` 위치에 `App.vue`와 모든 하위 컴포넌트를 동적으로 마운트해 교체하기 때문이다.

핵심 키워드: 유일한 HTML 파일, `#app` 마운트, 동적 교체

</details>

94. [04] Vue 프로젝트에서 `Node.js`가 사용되는 용도를 백엔드 서버(Django)와 구분하여 설명하시오.

<details><summary>모범 답안</summary>

이 과정에서 Node.js는 백엔드 서버를 구현하는 용도가 아니라 Vite와 npm 같은 프론트엔드 개발 도구를 실행하기 위한 런타임 환경으로 사용되며, 실제 서버 역할은 Django가 담당한다.

핵심 키워드: 개발 도구(Vite·npm) 실행, 런타임 환경, 서버는 Django

</details>

95. [04] SFC 방식이 애플리케이션 개발에서 제공하는 독립성, 재사용성, 생산성 세 가지 장점을 설명하시오.

<details><summary>모범 답안</summary>

`<style scoped>`로 컴포넌트 간 스타일 침범을 막는 독립성, 만든 컴포넌트를 다른 곳에서도 그대로 쓰는 재사용성, Vite를 통해 코드 수정이 즉시 반영되는 생산성을 제공한다.

핵심 키워드: 독립성(`<style scoped>`), 재사용성, 생산성(Vite)

</details>

## 서술형 · 05 Component State Flow

96. [05] 여러 컴포넌트가 동일한 데이터를 출력해야 할 때 각 컴포넌트가 따로 관리하지 않고 공통 부모에서 관리해야 하는 이유를 쓰시오.

<details><summary>모범 답안</summary>

각 컴포넌트가 개별적으로 데이터를 관리하면 값이 바뀔 때마다 모든 컴포넌트에 변경 요청을 해야 하므로, 공통 부모에서 한 번에 관리하고 props로 내려보내 일관되게 갱신해야 한다.

핵심 키워드: 중복 변경 방지, 공통 부모 관리, props 전달, 일관된 갱신

</details>

97. [05] Props의 개념과 One-Way Data Flow(단방향 데이터 흐름) 원칙을 지켜야 하는 이유를 설명하시오.

<details><summary>모범 답안</summary>

Props는 부모에서 자식으로 데이터를 전달하는 읽기 전용 속성이며, 하향식 단방향으로만 흐르게 해야 하위 컴포넌트가 실수로 상위 상태를 바꿔 데이터 흐름의 일관성과 예측 가능성을 해치는 것을 방지할 수 있다.

핵심 키워드: 부모→자식, 읽기 전용, 일관성, 예측 가능성

</details>

98. [05] 자식 컴포넌트에서 전달받은 props를 변경해야 할 때 직접 수정하지 않고 어떻게 처리해야 하는지 설명하시오.

<details><summary>모범 답안</summary>

props는 읽기 전용이므로 자식에서 직접 재할당하지 말고, `emit`을 통해 부모 컴포넌트에게 변경이 필요하다고 이벤트를 발신하여 부모가 직접 원본 데이터를 수정하도록 요청해야 한다.

핵심 키워드: 읽기 전용, 직접 수정 금지, `emit` 발신, 부모가 변경

</details>

99. [05] 자식 컴포넌트에서 객체나 배열 타입의 props 내부 값을 직접 수정하면 안 되는 이유를 쓰시오.

<details><summary>모범 답안</summary>

객체와 배열은 참조형이므로 자식 컴포넌트에서 내부 속성이나 요소를 직접 변경하면 부모 컴포넌트의 원본 데이터도 함께 바뀌어 단방향 데이터 흐름 원칙이 깨지기 때문이다.

핵심 키워드: 참조형, 부모 원본 변경, 단방향 원칙 위배

</details>

100. [05] `defineProps()`의 두 가지 선언 방식(배열, 객체)을 비교하고 객체 방식을 권장하는 이유를 쓰시오.

<details><summary>모범 답안</summary>

문자열 배열 방식은 이름만 나열하지만 객체 방식은 각 prop의 타입 등 상세 유효성 검사를 지정할 수 있어 컴포넌트 안정성을 높이고 코드 자체가 설명서 역할을 하기 때문에 권장된다.

핵심 키워드: 배열 방식, 객체 방식, 유효성 검사, 컴포넌트 설명서

</details>

101. [05] `defineProps()`와 `defineEmits()`를 `<script setup>`에서 `import` 없이 사용할 수 있는 이유를 설명하시오.

<details><summary>모범 답안</summary>

`defineProps()`와 `defineEmits()`는 일반 런타임 함수가 아니라 Vue가 빌드(컴파일) 과정에서 자동으로 처리해 주는 컴파일러 매크로이기 때문에 별도의 `import` 문이 필요 없다.

핵심 키워드: 컴파일러 매크로, 빌드 시 자동 처리, `import` 불필요

</details>

102. [05] Props의 이름 컨벤션(Props Name Casing)을 부모 템플릿과 자식 스크립트로 나누어 설명하시오.

<details><summary>모범 답안</summary>

HTML 속성은 대소문자를 구분하지 않으므로 부모 템플릿에서 props를 전달할 때는 kebab-case(`my-msg`)로 작성하고, 자식 컴포넌트의 JavaScript 스크립트에서 선언할 때는 camelCase(`myMsg`)로 작성한다.

핵심 키워드: 부모 템플릿(kebab-case), 자식 스크립트(camelCase)

</details>

103. [05] Static Props와 Dynamic Props의 차이점을 작성 문법과 데이터 반영 측면에서 설명하시오.

<details><summary>모범 답안</summary>

Static Props는 `v-bind` 없이 고정된 문자열 값을 전달하지만, Dynamic Props는 `v-bind`(`:`)를 사용해 부모의 반응형 데이터를 연결하므로 부모 데이터가 바뀌면 자식 속성도 실시간으로 업데이트된다.

핵심 키워드: Static(고정 값), Dynamic(`v-bind`·반응형 연결), 실시간 업데이트

</details>

104. [05] `<script setup>` 내부에서 선언한 props 데이터에 JavaScript 코드로 접근하는 두 가지 방법을 설명하시오.

<details><summary>모범 답안</summary>

`const props = defineProps(...)`처럼 반환값을 변수에 담아 `props.myMsg`로 접근하거나, `const { myMsg } = defineProps(...)`처럼 구조분해할당으로 꺼내 써도 반응형이 유지된다.

핵심 키워드: `defineProps` 반환 객체(`props.myMsg`), 구조분해할당, 반응형 유지

</details>

105. [05] `Parent` → `ParentChild` → `ParentGrandChild`로 여러 단계에 걸쳐 props를 내려보내는 방법과 업데이트 동작을 설명하시오.

<details><summary>모범 답안</summary>

중간 컴포넌트 `ParentChild`가 전달받은 props를 `v-bind`(`:my-msg="myMsg"`)로 다시 `ParentGrandChild`에 넘기고 각 자식이 `defineProps`로 선언하면, 최상위 `Parent`의 값이 바뀔 때 하위 모두 자동 업데이트된다.

핵심 키워드: 동적 props 재전달, 각 자식 `defineProps`, 하위 전체 자동 업데이트

</details>

106. [05] `v-for`와 동적 props를 함께 사용해 반복되는 배열 데이터를 자식 컴포넌트로 전달하는 방법을 설명하시오.

<details><summary>모범 답안</summary>

부모에서 `<ParentItem v-for="item in items" :key="item.id" :my-prop="item" />`처럼 반복 요소와 `:key`를 함께 동적 props로 넘기고, 자식 컴포넌트에서는 `defineProps({ myProp: Object })`로 선언해 출력한다.

핵심 키워드: `v-for`, `:key`, 동적 props(`:my-prop`), 자식 `defineProps`

</details>

107. [05] Emit(`$emit`)의 개념과 컴포넌트 간 상호작용에서의 역할을 Props와 비교해 설명하시오.

<details><summary>모범 답안</summary>

Props가 부모에서 자식으로 내려가는 데이터 전달이라면, Emit은 자식 컴포넌트가 자신에게 일어난 이벤트를 부모에게 알리고 데이터를 올려보내는 기능으로 컴포넌트 간 완전한 상호작용을 가능하게 한다.

핵심 키워드: 자식→부모, 이벤트 발신, 데이터 전달, 상향식 알림

</details>

108. [05] 템플릿의 `$emit`과 `<script setup>`의 `defineEmits()`를 사용하는 상황 차이를 설명하시오.

<details><summary>모범 답안</summary>

템플릿 표현식에서는 내장 `$emit('event')`으로 직접 발신할 수 있지만 `<script setup>`에서는 `$emit`에 직접 접근할 수 없으므로 `defineEmits()`로 이벤트를 선언하고 반환된 `emit` 함수를 호출해 발신한다.

핵심 키워드: 템플릿(`$emit`), `<script setup>` 직접 접근 불가, `defineEmits` 반환 `emit` 함수

</details>

109. [05] 커스텀 이벤트 이름 컨벤션(Event Name Casing)을 자식 발신 시와 부모 수신 시로 나누어 설명하시오.

<details><summary>모범 답안</summary>

자식 컴포넌트에서 이벤트를 선언(`defineEmits`)하고 발신(`emit`, `$emit`)할 때는 camelCase(`someEvent`)로 작성하고, 부모 컴포넌트 템플릿에서 `v-on`으로 수신할 때는 kebab-case(`@some-event`)로 작성한다.

핵심 키워드: 선언·발신(camelCase), 부모 수신(kebab-case)

</details>

110. [05] 자식 컴포넌트에서 `emit`으로 추가 인자를 부모에게 전달하고 부모가 이를 수신하는 과정을 설명하시오.

<details><summary>모범 답안</summary>

자식에서 `emit('emitArgs', 1, 2, 3)`처럼 이벤트 이름 뒤에 추가 인자들을 나열해 발신하면, 부모에서 `@emit-args="getNumbers"`로 연결된 콜백 함수가 매개변수(`...args` 등)로 해당 값들을 수신한다.

핵심 키워드: 이벤트 이름 뒤 추가 인자, 부모 `@` 수신, 콜백 매개변수

</details>

111. [05] 최하위 손자 컴포넌트(`ParentGrandChild`)에서 최상위 부모(`Parent`)의 반응형 상태를 변경 요청하는 전체 흐름을 설명하시오.

<details><summary>모범 답안</summary>

`ParentGrandChild`가 `updateName` 이벤트를 발신하면 중간 `ParentChild`가 이를 수신해 다시 `emit('updateName')`으로 릴레이 전달하고, 최종 수신한 `Parent`가 자신의 `name.value`를 변경한다.

핵심 키워드: 손자 emit 발신, 중간 컴포넌트 릴레이, 부모 상태 변경

</details>

112. [05] Props와 Emit을 각각 '택배'와 '전화'에 비유했을 때 두 기능의 핵심 원칙을 설명하시오.

<details><summary>모범 답안</summary>

Props는 부모가 보낸 택배처럼 자식이 열어서 읽기만 해야 하고 내용을 바꿀 수 없으며, Emit은 자식이 부모에게 거는 전화처럼 변경을 요청만 하고 실제 수정은 부모가 수행한다.

핵심 키워드: 택배(읽기 전용), 전화(변경 요청), 실제 수정은 부모

</details>

113. [05] 부모 컴포넌트에서 자식이 발신한 이벤트를 수신해 처리하는 과정의 문법 구조를 설명하시오.

<details><summary>모범 답안</summary>

부모 템플릿의 자식 컴포넌트 태그에 `v-on` 또는 `@` 디렉티브와 kebab-case 이벤트 이름으로 콜백 함수를 연결(`@some-event="someCallback"`)하면, 자식이 이벤트를 발신할 때 해당 콜백이 호출된다.

핵심 키워드: `v-on`(`@`), kebab-case 이벤트명, 콜백 함수 호출

</details>

114. [05] `$emit(event, ...args)`에서 `$` 접두사가 가지는 의미와 다른 예시 두 가지를 쓰시오.

<details><summary>모범 답안</summary>

`$` 접두사는 Vue가 템플릿에 미리 넣어 둔 내장 속성이나 메서드를 가리키며, `$emit` 외에도 인라인 이벤트 객체 `$event`와 현재 라우트 정보 `$route` 등이 있다.

핵심 키워드: Vue 내장 속성·메서드, `$event`, `$route`

</details>

115. [05] `defineEmits()`에 배열 방식과 객체 방식을 각각 언제 사용하는지 비교하여 쓰시오.

<details><summary>모범 답안</summary>

일반적으로 발신할 이벤트 이름만 간단히 선언할 때는 기본인 배열 방식을 사용하며, 이벤트와 함께 전달되는 인자의 유효성을 검사하고 싶을 때는 객체 방식을 사용한다.

핵심 키워드: 배열 방식(기본 선언), 객체 방식(이벤트 인자 검사)

</details>

116. [05] 부모 컴포넌트의 `name` 데이터가 업데이트될 때 자식 컴포넌트의 화면이 갱신되는 메커니즘을 설명하시오.

<details><summary>모범 답안</summary>

부모 컴포넌트의 반응형 데이터가 변경되면 부모가 업데이트될 때마다 해당 데이터를 동적 props로 내려받는 모든 자식 컴포넌트의 props도 자동으로 최신 값으로 갱신되어 화면에 반영된다.

핵심 키워드: 부모 데이터 변경, 동적 props, 자식 자동 최신값 갱신

</details>

117. [05] 깊은 컴포넌트 계층에서 `emit`을 릴레이로 전달하는 방식의 단점과 이를 해결하기 위해 이후 배우는 도구를 쓰시오.

<details><summary>모범 답안</summary>

중간 컴포넌트가 이벤트를 직접 쓰지 않으면서도 위로 전달만 하는 릴레이 코드가 계층이 깊어질수록 늘어나 유지보수가 번거로워지며, 이 문제는 상태 관리 라이브러리인 Pinia로 해결한다.

핵심 키워드: 중간 컴포넌트 릴레이, 계층 심화 시 코드 증가, Pinia

</details>

118. [05] Todo List에서 부모(목록)와 자식(각 항목) 컴포넌트가 Props와 Emit으로 협력하는 방식을 설명하시오.

<details><summary>모범 답안</summary>

부모는 각 할 일 항목의 데이터를 props로 자식에게 내려보내 화면에 표시하게 하고, 자식에서 삭제 버튼이 눌리면 emit으로 부모에게 알려 부모가 실제 목록에서 항목을 제거한다.

핵심 키워드: 부모→자식 props, 삭제 버튼 클릭, 자식→부모 emit, 부모 목록 제거

</details>

119. [05] 자식 컴포넌트에서 `defineProps`로 선언하지 않은 props를 사용하려 할 때의 문제점과 선언의 필요성을 쓰시오.

<details><summary>모범 답안</summary>

부모가 내려보낸 데이터를 자식 컴포넌트의 템플릿이나 스크립트에서 정상적으로 참조하고 타입 안정성을 확보하려면, 자식 컴포넌트 내부에서 `defineProps()`로 명시적인 props 선언이 반드시 필요하다.

핵심 키워드: 명시적 선언 필수, `defineProps()`, 템플릿·스크립트 참조

</details>

120. [05] `<ParentChild my-msg="message" />`와 `<ParentChild :my-msg="message" />`의 차이를 설명하시오.

<details><summary>모범 답안</summary>

앞의 코드는 정적 props로 문자열 `'message'` 자체를 전달하지만, 뒤의 코드는 `v-bind`(`:`)를 사용한 동적 props로 부모 컴포넌트의 반응형 변수 `message`의 값을 전달한다.

핵심 키워드: 정적 props(문자열 자체), 동적 props(`v-bind`·변수 값)

</details>

121. [05] `ParentItem`에 `v-for`로 데이터를 전달할 때 `Parent`가 배열 전체가 아니라 개별 `item`을 넘기는 구조의 장점을 쓰시오.

<details><summary>모범 답안</summary>

각 `ParentItem` 컴포넌트가 자신이 표시할 개별 항목 객체(`myProp`)만 전달받아 독립적으로 렌더링하므로 컴포넌트의 재사용성이 높아지고 데이터 구조가 단순해진다.

핵심 키워드: 개별 항목 전달, 독립적 렌더링, 재사용성

</details>

122. [05] 단방향 데이터 흐름이 지켜지지 않고 자식 컴포넌트가 부모 상태를 임의로 변경할 경우 발생할 수 있는 문제를 쓰시오.

<details><summary>모범 답안</summary>

어느 컴포넌트에서 상태가 변경되었는지 추적하기 어려워져 앱 전체의 데이터 흐름 이해가 힘들어지고, 무한 루프나 디버깅 난이도 상승 같은 예측 불가능한 오류가 발생할 수 있다.

핵심 키워드: 상태 변경 추적 어려움, 무한 루프, 디버깅 난이도 상승

</details>

## 서술형 · 06 Vue Router

123. [06] SPA에서 라우팅(Routing)이 없을 때 발생하는 사용자 경험 및 기능상 문제 세 가지를 쓰시오.

<details><summary>모범 답안</summary>

URL이 하나뿐이라 새로고침 시 처음 페이지로 되돌아가고, 링크를 공유해도 첫 페이지만 공유 가능하며, 브라우저의 뒤로 가기 기능을 사용할 수 없는 문제가 발생한다.

핵심 키워드: 새로고침 시 첫 페이지, 링크 공유 불가, 뒤로 가기 불가

</details>

124. [06] SSR에서의 라우팅과 CSR에서의 라우팅의 차이를 수행 주체와 페이지 로드 관점에서 설명하시오.

<details><summary>모범 답안</summary>

SSR 라우팅은 서버가 URL에 맞는 새 HTML을 응답해 전체 페이지를 다시 로드하지만, CSR 라우팅은 클라이언트 JS가 필요한 데이터만 동적으로 가져와 전체 리로드 없이 화면을 교체한다.

핵심 키워드: SSR(서버·새 HTML 전체 로드), CSR(클라이언트·전체 리로드 없음)

</details>

125. [06] Vue Router의 `<RouterLink>`와 `<RouterView>`의 역할을 각각 설명하시오.

<details><summary>모범 답안</summary>

`<RouterLink>`는 페이지를 새로고침하지 않고 URL을 변경하는 `<a>` 태그 링크를 생성하며, `<RouterView>`는 현재 URL 경로와 일치하는 컴포넌트를 화면에 렌더링하는 자리 표시자 역할을 한다.

핵심 키워드: `<RouterLink>`(새로고침 없는 링크·`<a>`), `<RouterView>`(일치 컴포넌트 렌더링 위치)

</details>

126. [06] Vue Router에서 `src/router/index.js`와 `src/views/`의 역할을 각각 설명하시오.

<details><summary>모범 답안</summary>

`router/index.js`는 각 URL 경로에 어떤 컴포넌트를 연결할지 라우팅 설정을 정의하는 파일이고, `views/`는 `RouterView`에 렌더링할 페이지 단위 컴포넌트를 `components/`와 구분해 보관하는 폴더다.

핵심 키워드: `router/index.js`(경로-컴포넌트 매핑), `views/`(페이지 컴포넌트 분류)

</details>

127. [06] `createWebHistory()`의 장점과 실제 배포 서버에서 주의해야 할 사항을 설명하시오.

<details><summary>모범 답안</summary>

HTML5 History API를 사용해 `#` 없는 깔끔한 URL을 제공하지만, 실제 배포 서버에서는 `/about` 같은 하위 경로에서 새로고침 시 404가 발생할 수 있어 모든 경로를 `index.html`로 보내는 서버 설정이 필요하다.

핵심 키워드: `#` 없는 URL, 배포 시 404 위험, 모든 경로 `index.html` 설정

</details>

128. [06] `<RouterLink>`가 자동으로 부여하는 `router-link-active`와 `router-link-exact-active` 클래스의 차이를 쓰시오.

<details><summary>모범 답안</summary>

`router-link-active`는 현재 주소가 링크의 경로를 포함할 때 부여되고, `router-link-exact-active`는 현재 주소와 링크 경로가 정확히 일치할 때 부여되어 현재 활성 메뉴 강조 등에 쓰인다.

핵심 키워드: `router-link-active`(경로 포함), `router-link-exact-active`(정확히 일치)

</details>

129. [06] Named Routes의 개념과 `path` 문자열을 직접 사용하는 방식 대비 어떤 장점이 있는지 설명하시오.

<details><summary>모범 답안</summary>

Named Routes는 라우트에 `name`을 부여하고 `:to="{ name: '...' }"`로 연결하는 방식이며, URL 경로가 변경되어도 링크 코드를 일일이 수정할 필요가 없고 하드코딩과 오타를 방지해 유지보수에 유리하다.

핵심 키워드: `name` 지정, 경로 변경 시 유지보수 유리, 하드코딩·오타 방지

</details>

130. [06] Dynamic Route Matching(동적 경로 매칭)의 개념과 이를 사용하는 이유를 예시와 함께 설명하시오.

<details><summary>모범 답안</summary>

`/user/:id`처럼 URL 일부를 콜론(`:`) 변수로 선언해 동적으로 매칭하는 기능으로, ID만 다른 수많은 사용자 프로필이나 상품 상세 페이지를 하나의 컴포넌트로 재사용해 효율적으로 처리할 수 있다.

핵심 키워드: URL 일부 변수화(`:`), 하나의 컴포넌트 재사용, 효율적 개발

</details>

131. [06] 동적 경로 매칭에서 `<RouterLink>`로 매개변수를 전달할 때의 규칙과 컴포넌트에서 이를 읽는 두 가지 방법을 쓰시오.

<details><summary>모범 답안</summary>

`:to="{ name: 'user', params: { id: userId } }"`처럼 `params` 객체의 키를 라우트 매개변수 이름과 일치시켜 전달하고, 컴포넌트에서는 템플릿의 `$route.params.id`나 스크립트의 `useRoute()`로 읽는다.

핵심 키워드: `params` 키 일치, `$route.params`, `useRoute()`

</details>

132. [06] Nested Routes(중첩 라우트)의 개념과 어떤 UI 구조에 유용한지 설명하시오.

<details><summary>모범 답안</summary>

부모 라우트의 `children` 옵션으로 하위 경로를 정의하는 중첩 라우팅 방식으로, 대시보드나 사용자 페이지처럼 부모 레이아웃은 유지한 채 내부 `<RouterView>` 영역만 프로필·게시글 등으로 교체할 때 유용하다.

핵심 키워드: `children` 옵션, 부모 레이아웃 유지, 내부 `<RouterView>` 교체

</details>

133. [06] 중첩된 Named Routes에서 상위 경로가 아닌 하위 경로(빈 경로 `''` 포함)에 `name`을 지정하는 이유를 쓰시오.

<details><summary>모범 답안</summary>

상위 경로에 이름을 두면 그 이름으로 이동할 때 빈 경로(`''`) 자식 컴포넌트가 렌더링되지 않고 경고가 발생하므로, 하위 경로에 이름을 두어 부모 주소 접속 시 기본 중첩 화면이 바로 렌더링되게 한다.

핵심 키워드: 빈 경로(`''`) 자식 미렌더링, 하위 경로 이름 지정, 기본 중첩 화면 표시

</details>

134. [06] 중첩 라우트 설정 시 자식 라우트의 `path` 작성 규칙과 부모 파라미터 접근 가능 여부를 쓰시오.

<details><summary>모범 답안</summary>

자식 라우트의 `path`는 앞에 `/` 없이 작성해야 부모 경로 뒤에 자동으로 연결되며, 부모 라우트에 정의된 동적 파라미터(`:id`)는 자식 컴포넌트에서도 바로 접근해 사용할 수 있다.

핵심 키워드: `/` 없이 작성, 부모 경로 자동 연결, 부모 파라미터 접근 가능

</details>

135. [06] Programmatic Navigation(프로그래밍적 내비게이션)의 개념과 `<RouterLink>`와의 차이를 설명하시오.

<details><summary>모범 답안</summary>

사용자가 `<RouterLink>`를 클릭해 선언적으로 이동하는 대신, `useRouter()`로 얻은 인스턴스의 `router.push()`나 `router.replace()` 같은 JavaScript 코드 로직으로 페이지를 이동시키는 기능이다.

핵심 키워드: JS 코드 이동, `useRouter()`, `router.push()`, `router.replace()`

</details>

136. [06] `router.push()`와 `router.replace()`의 동작 차이를 history stack과 뒤로 가기 관점에서 비교하시오.

<details><summary>모범 답안</summary>

`router.push()`는 history stack에 새 항목을 쌓아 뒤로 가기 시 이전 페이지로 돌아갈 수 있지만, `router.replace()`는 현재 기록을 교체해 이동 전 페이지로 뒤로 가기가 불가능하다.

핵심 키워드: `push`(history stack 추가·뒤로 가기 가능), `replace`(현재 기록 교체·뒤로 가기 불가)

</details>

137. [06] `useRoute()`로 얻은 `route` 객체와 `useRouter()`로 얻은 `router` 객체의 역할 차이를 비교하여 쓰시오.

<details><summary>모범 답안</summary>

`route` 객체는 현재 URL의 `params`, `query`, `name` 등 경로 상태를 읽는 읽기 전용 반응형 객체이고, `router` 객체는 `push`, `replace`나 가드 등록 등 전체 라우팅 제어와 페이지 이동을 담당한다.

핵심 키워드: `route`(현재 경로 상태 읽기 전용), `router`(라우팅 제어·페이지 이동)

</details>

138. [06] Navigation Guard의 개념과 주요 활용 목적을 설명하시오.

<details><summary>모범 답안</summary>

Navigation Guard는 특정 URL로 이동하기 전후에 실행되어 내비게이션을 허용, 취소하거나 다른 경로로 리다이렉트하는 보호 기능으로, 주로 로그인 여부나 권한 확인 같은 인증 기반 라우팅 제어에 쓰인다.

핵심 키워드: 라우트 전환 전후 실행, 취소·리다이렉트, 로그인·권한 인증 제어

</details>

139. [06] Navigation Guard의 세 가지 종류(전역, 라우터, 컴포넌트)와 각각의 작성 위치를 쓰시오.

<details><summary>모범 답안</summary>

모든 라우트에 적용되는 전역 가드는 `router/index.js`에, 특정 라우트에만 적용되는 라우터 가드는 `index.js`의 각 route 객체에, 특정 컴포넌트에만 적용되는 컴포넌트 가드는 각 컴포넌트의 `<script>` 내부에 작성한다.

핵심 키워드: 전역(`index.js`), 라우터(`index.js` 각 routes), 컴포넌트(컴포넌트 `<script>`)

</details>

140. [06] 전역 가드 `router.beforeEach((to, from) => {})`의 매개변수와 반환값에 따른 세 가지 동작을 설명하시오.

<details><summary>모범 답안</summary>

`to`는 이동할 Route, `from`은 현재 Route 객체이며, `false`를 반환하면 이동 취소, Route 위치를 반환하면 해당 경로로 리다이렉트, 반환값이 없으면 `to` 경로로 정상 이동한다.

핵심 키워드: `to`/`from`, `false`(취소), Route 위치(리다이렉트), 미반환(정상 이동)

</details>

141. [06] 전역 가드 `beforeEach`에서 미인증 사용자를 `login` 페이지로 리다이렉트할 때 `to.name !== 'login'` 조건이 필요한 이유를 쓰시오.

<details><summary>모범 답안</summary>

이 조건이 없으면 미인증 상태에서 `login` 페이지로 리다이렉트되는 이동마저 다시 `beforeEach`에 막혀 무한 반복이 발생하고 Vue Router가 경고 후 이동을 중단하기 때문이다.

핵심 키워드: `login` 이동 재차단, 무한 반복 방지, 경고 후 중단

</details>

142. [06] 전역 가드 `beforeEach`, `beforeResolve`, `afterEach`의 실행 시점과 역할 차이를 설명하시오.

<details><summary>모범 답안</summary>

`beforeEach`는 이동 직전에 접근을 제어하고, `beforeResolve`는 모든 가드 통과 후 확정 직전에 최종 확인을 하며, `afterEach`는 이동 확정 직후 호출되어 취소는 불가하고 로깅 등 후처리에 쓰인다.

핵심 키워드: `beforeEach`(이동 직전), `beforeResolve`(확정 직전), `afterEach`(확정 직후·취소 불가·후처리)

</details>

143. [06] 라우터 가드 `beforeEnter`가 실행되는 조건과 실행되지 않는 경우를 설명하시오.

<details><summary>모범 답안</summary>

`beforeEnter`는 다른 URL 경로에서 해당 특정 라우트로 진입해 올 때만 실행되며, 같은 라우트 내에서 단순히 URL 매개변수나 쿼리 값만 변경될 때는 실행되지 않는다.

핵심 키워드: 다른 URL에서 진입 시 실행, 매개변수·쿼리 변경 시 미실행

</details>

144. [06] 컴포넌트 가드 `onBeforeRouteLeave`와 `onBeforeRouteUpdate`의 실행 시점 차이를 설명하시오.

<details><summary>모범 답안</summary>

`onBeforeRouteLeave`는 현재 라우트에서 다른 라우트로 떠나기 직전에 실행되어 이탈 확인 등에 쓰이고, `onBeforeRouteUpdate`는 이미 렌더링된 컴포넌트가 같은 라우트 내에서 업데이트되기 전에 실행된다.

핵심 키워드: `onBeforeRouteLeave`(다른 라우트로 이탈 전), `onBeforeRouteUpdate`(같은 라우트 내 업데이트 전)

</details>

145. [06] `UserView`에서 `const userId = ref(route.params.id)`로 작성했을 때 `/user/1`에서 `/user/100`으로 이동해도 화면이 갱신되지 않는 이유를 쓰시오.

<details><summary>모범 답안</summary>

같은 라우트 안에서 이동할 때는 컴포넌트를 새로 생성하지 않고 재사용하므로 `setup` 코드가 다시 실행되지 않으며, 처음에 `ref()`로 복사해 둔 `1` 값이 그대로 유지되기 때문이다.

핵심 키워드: 컴포넌트 재사용, `setup` 미재실행, 초기값 복사 연결 끊김

</details>

146. [06] `/user/1`에서 `/user/100`으로 이동할 때 컴포넌트가 재사용되어도 변경된 `id`를 화면에 반영하는 세 가지 방법을 쓰시오.

<details><summary>모범 답안</summary>

`onBeforeRouteUpdate` 가드에서 `userId.value = to.params.id`로 직접 갱신하거나, 반응형인 `route` 객체를 템플릿에서 `{{ route.params.id }}`로 직접 참조하거나, `computed(() => route.params.id)`를 사용한다.

핵심 키워드: `onBeforeRouteUpdate`, `{{ route.params.id }}`, `computed`

</details>

147. [06] `/user/1`에서 `/login`으로 이동할 때 Navigation Guard가 실행되고 화면이 갱신되기까지의 전체 순서를 순서대로 쓰시오.

<details><summary>모범 답안</summary>

떠나는 컴포넌트의 `onBeforeRouteLeave`, 전역 `beforeEach`, 들어갈 라우트의 `beforeEnter`, 확정 직전 `beforeResolve`, 이동 확정 후 `afterEach` 순서로 실행된 뒤 마지막으로 DOM 화면이 갱신된다.

핵심 키워드: `onBeforeRouteLeave`, `beforeEach`, `beforeEnter`, `beforeResolve`, `afterEach`, 화면 갱신

</details>

148. [06] `router.replace()`가 로그인 성공 후 이동이나 결제 완료 페이지에 적합한 이유를 사용자 경험 관점에서 설명하시오.

<details><summary>모범 답안</summary>

`replace`는 현재 히스토리 기록을 새 주소로 교체해 남기지 않으므로, 사용자가 브라우저 뒤로 가기 버튼을 눌렀을 때 이미 완료된 로그인 화면이나 결제 진행 페이지로 다시 돌아가는 문제를 막을 수 있다.

핵심 키워드: 히스토리 교체, 뒤로 가기 방지, 재진입 차단

</details>

149. [06] `useRoute()`가 반환하는 `route` 객체의 반응성과, 값을 다른 일반 `ref` 변수에 복사할 때 발생하는 현상을 설명하시오.

<details><summary>모범 답안</summary>

`route` 객체 자체는 반응형이라 URL이 바뀌면 `route.params.id` 등이 자동 반영되지만, 그 값을 꺼내 `ref(route.params.id)`처럼 새 변수에 복사하는 순간 `route`와의 반응형 연결이 끊긴다.

핵심 키워드: `route` 객체 반응형, URL 변경 자동 반영, 복사 시 연결 끊김

</details>

150. [06] 라우터 가드 `beforeEnter`를 활용해 이미 로그인한 사용자가 `/login` 페이지에 접근하는 것을 막는 로직을 설명하시오.

<details><summary>모범 답안</summary>

`/login` 라우트 객체에 `beforeEnter` 가드를 정의하고, 콜백 안에서 `isAuthenticated === true`처럼 이미 로그인 상태인지 확인해 참이면 `{ name: 'home' }`을 반환하여 홈 페이지로 리다이렉트한다.

핵심 키워드: `/login` `beforeEnter`, 로그인 상태 확인, `{ name: 'home' }` 리다이렉트

</details>
