# 프로젝트 메모 (Claude 작업 기록)

SSAFY 16기 Python 트랙 Vue 강의 학습 노트 정적 사이트. 프레임워크 없이 순수 HTML/JS, GitHub Pages(Actions) 배포.
자세한 사용법은 README.md 참고.

## 핵심 구조
- `content/lectures.json`: 강의 목록. `codePrefix`(예: `03_`)로 `code/` 폴더와 연결
- `content/NN-*.md`: 강의별 노트. `::: code 이름`, `::: tip|note|warn|key|practice` 커스텀 문법
- `code/<prefix>_<이름>/`: 강의 코드. `done/` 하위 = 정답, 나머지 = 실습
- `scripts/build.mjs`: content + code → `assets/data.js` (자동 생성, 직접 수정 금지)
- `assets/app.js`: 렌더러 (라우팅, 코드 뷰어, 퀴즈, 진도 체크, 검색, 다크모드)
- 루트 PDF(강의 자료)는 .gitignore로 제외

## 강의 코드 추가 절차
1. `code/` 아래에 codePrefix로 시작하는 폴더 넣기
2. `node scripts/build.mjs` 실행
3. 코드 폴더 + `assets/data.js` 함께 커밋

## 작업 기록
- 2026-12-01: `03_Basic_Syntax_02`, `04_Single_File_Components`(Vite 프로젝트 `vue-project/` 포함) 코드 추가,
  data.js 재빌드 후 커밋 (3e34a74). 빌드 결과: 01~04 코드 연결됨, 05·06은 코드 없음.
- 2026-12-01: 04 노트에 `::: code` 연결 지점 보강 (c88f0f7). 연결 현황:
  - SFC 파일 예시 → `MyComponent.vue` (04 폴더 루트의 Hello World 예시)
  - 2.3 src/App.vue, CSS scoped 스타일 전파(2/2) → `App` (vue-project/src/App.vue)
  - 2.4 src/main.js → `main`
  - 추가 하위 컴포넌트 등록 후 활용 → `vue-project/src/components/MyComponent.vue`, `MyComponentItem`
  - 직접 DOM 엘리먼트 접근 → `TemplateRefInput` (본문 예시에 `input.value.focus()` 추가해 실제 파일과 맞춤)
  - 주의: `MyComponent.vue`가 루트와 vue-project 안에 2개 있음. 이름만 쓰면 정렬상 루트 파일이 먼저 잡히므로
    vue-project 쪽은 반드시 경로로 지정

- 2026-12-11: `05_Component_State_Flow` ~ `10_Vue_with_DRF` 코드 추가, data.js 재빌드 (5b0dbaa).
  - 07~10은 `lectures.json`에 강의 항목·노트가 없어 사이트에는 아직 안 나옴 (저장소에만 있음)
- 2026-12-11: build.mjs 짝짓기 규칙 수정 (451fde8). 05·06처럼 실습이 `vue-project/src/...`, 정답이
  `done/src/...`이면 앞 폴더를 떼서 같은 키(`src/...`)로 짝지음. done/에 짝이 없으면 원래 경로 유지
  (그래서 04의 `vue-project/...` 키는 그대로). 05·06 노트 연결 수정: `updateName` → `src/components/Parent.vue`,
  `router` → `src/router/index.js`
- 2026-12-11: 1207~1209 강의안 PDF 4개를 노트로 변환해 07~10 노트 추가, `lectures.json` 등록(id: `state`,
  `drf1`, `drf2`, `drf3`), data.js 재빌드 (f1a9d03). PDF는 이미지 전용이라 페이지를 이미지로 뽑아 읽고 작성.
  - 08~10 코드는 `done/` 폴더가 없어 파일 키가 전체 경로(`vue-project/src/...`, `django-pjt/...`). 09는 Django만
    있고 루트에 바로 `articles/`, `my_api/`가 있음. 이름이 겹치는 파일은 `src/stores/articles.js`,
    `my_api/settings.py`처럼 경로로 연결 (`articles`만 쓰면 `fixtures/articles.json`이 먼저 잡힘)
  - 강의안과 코드 차이: 10강 강의안은 `signUp`/`logIn`/`logOut`, 코드는 `signup`/`login`/`logout` (노트에 안내).
    07강 `done/todo.js`는 `ref([])`로 시작, 강의안은 예시 todo 2개로 시작 (노트는 강의안 기준)
- 2026-12-11: 시험 대비 공간에 07~10 추가 (aefd69b). **12/21 시험 범위는 공지대로 01~06** (07~10은 범위 밖이지만 함께 복습용)
  - `content/exam/exam.json`의 `lectures`에 `state`, `drf1`, `drf2`, `drf3` 추가 → 강의안 문제 108문항
  - 개념보기(`concepts.md`)에 07~10 섹션 추가, 공통 표·목록의 07~10 항목은 이름 뒤에 `(07)`처럼 강의 번호 표시
  - 시험 안내(`info.md`)와 개념보기 07 첫머리에 "07~10은 공지 범위 밖" 안내
  - 시험 범위 예외(각 교재 '참고' 챕터, SFC '추가 주제')는 개념보기에서 제외
  - 범위를 01~10으로 바꿨다가(b282155) 사용자 착오로 확인되어 01~06으로 되돌림
- 2026-12-11: 확인 문제 중 시험 범위 예외 챕터에서 나온 문항에 표식 추가. 문항 줄 끝에
  `<span class="badge ref-tag" title="...">참고 챕터</span>`(SFC는 `추가 주제`)를 붙이면 배지 + 점선 테두리로 표시
  (`style.css`의 `.ref-tag`). 현재 표시: 03강 12번(computed 원본 배열 정렬), 04강 10번(Virtual DOM, 추가 주제),
  10강 7번(VITE_ 환경 변수), 9번(로그아웃), 10번(회원가입 후 자동 로그인)
- 2026-12-11: **시험 대비 공간에서 07~10을 숨김** (ceac8a7, 사용자 요청. 나중에 다시 보이게 할 예정). 삭제가 아니라 주석 처리:
  - `exam.json`: `lectures`는 01~06만, 07~10 id는 `hiddenLectures`로 옮겨 둠 → 강의안 문제 72문항
  - `concepts.md` 4곳(07~10 섹션, 차이점·단답형·서술형의 07~10 항목), `info.md` 1곳을
    `<!-- [07~10 숨김] 시작 …` ~ `[07~10 숨김] 끝 -->` 주석으로 감쌈
  - 다시 보이게 하기: `hiddenLectures` 4개를 `lectures` 끝으로 옮기고, 위 주석의 시작·끝 줄을 지운 뒤 빌드 → push
  - 07~10 강의 노트 자체와 참고 챕터 표식은 그대로 사이트에 보임

## 남은 일 / 참고
- **12/02 수업 때 강의 코드 수정본이 올라올 수 있음.** 수정본을 받으면:
  1. 해당 `code/` 폴더를 수정본으로 교체하고 `git diff --stat`으로 바뀐 파일 확인
  2. 파일 이름이 바뀌거나 삭제·추가됐으면 노트의 `::: code` 연결이 깨지지 않았는지 확인
     (특히 04 노트는 `vue-project/src/components/MyComponent.vue`처럼 경로로 지정한 곳이 있음)
  3. 본문 코드 블록이 실제 파일과 어긋나면 사용자에게 알리고 맞출지 물어보기
  4. `node scripts/build.mjs` 재빌드 → 커밋 → push
- **[할 일] AI 예상 문제의 단답형·서술형을 직접 풀고 채점받는 형식으로 바꾸기** (2026-12-11 기록, 아직 착수 안 함)
  - 현재 상태: `content/exam/ai-quiz.md`에 객관식·단답형·서술형 각 150문항, 유형마다 강의별 `## 유형 · NN 제목` 섹션
    (eeedb14). 객관식은 강의별 클릭형 퀴즈, 정답을 a~d 고르게 분산함 (105ac10). 생성 프롬프트는 `ai-quiz-prompt.md`
  - 단답형 md 형식: `N. [NN] 문제` → `<details><summary>정답</summary>` → `` `정답` `` → `해설: ...` → `</details>`
  - 서술형 md 형식: `N. [NN] 문제` → `<details><summary>모범 답안</summary>` → 답안 문단 → `핵심 키워드: a, b, c` → `</details>`
  - 계획 (md 형식은 그대로 두고 렌더러만 고침, 문제 재생성 불필요):
    1. `assets/app.js`: ai-quiz 렌더(390행 부근, 지금은 `marked.parse`만 함)에서 `buildQuizzes`처럼 전처리하는 함수 추가.
       단답형 `<details>정답</details>` 묶음을 찾아 입력창 + 채점 버튼으로 바꾸고, 정답·해설은 채점 후에 보여주기
    2. 단답형 채점: 앞뒤 공백·백틱·따옴표 빼고, 대소문자·띄어쓰기 무시하고 비교 → 정답/오답 표시.
       표현이 달라도 맞을 수 있으니 오답일 때 "정답으로 인정" 버튼(직접 판정) 두기
    3. 서술형 채점: textarea에 답 작성 → 채점 시 `핵심 키워드`가 답에 몇 개 들어갔는지 세서 점수(예: 3/4)로 보여주고,
       포함/누락 키워드 표시 + 모범 답안 펼치기. 최종 판정은 사용자가 직접(맞음/부족 버튼)
    4. 강의 섹션별 점수 합계 표시, 입력한 답·판정은 진도 체크처럼 localStorage에 저장 (다시 풀기 버튼으로 초기화)
    5. `assets/style.css`에 입력창·결과 스타일 추가 (다크모드 변수 사용) → 빌드 → 사이트에서 확인 → 커밋·push
- 커밋 메시지에 Claude 귀속 줄(Co-Authored-By 등) 넣지 않기
