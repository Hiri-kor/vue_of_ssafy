# Vue 학습 노트 (SSAFY 16기 Python · Vue)

교안 내용과 강의 실습 코드를 한 페이지에서 보며 공부하기 위한 정적 사이트입니다.

- 강의별 교안 내용 전체 (학습 목표 → 이론 → 참고 → 확인 문제 → 활동 정리)
- 섹션별 **학습 완료 체크** (브라우저 localStorage에 저장)
- 강의 코드 뷰어: **실습(TODO) / 정답(done)** 탭 전환, 복사, 새 탭에서 실행
- 전체 교안 검색, 다크 모드, 모바일 대응

## 폴더 구조

```
.
├── index.html                 # 사이트 진입점
├── assets/
│   ├── app.js                 # 렌더러 (Markdown → 화면, 코드 뷰어, 진도 체크)
│   ├── style.css
│   └── data.js                # ⚙ 자동 생성 (직접 수정 X)
├── content/
│   ├── lectures.json          # 강의 목록 + 코드 폴더 연결(codePrefix)
│   ├── 01-introduction.md     # 교안 내용 (강의별 Markdown)
│   └── ...
├── code/                      # 강의 코드
│   ├── 01_introduction_of_vue/
│   │   ├── 01_vanilla_js.html      # 실습 파일 (TODO)
│   │   └── done/01_vanilla_js.html # 정답 파일
│   └── 02_Basic_Syntax_01/
├── scripts/build.mjs          # content + code → assets/data.js
└── .github/workflows/pages.yml
```

## 강의 코드 추가하기 (강의 끝날 때마다)

1. 강의 코드 폴더를 `code/` 아래에 그대로 넣습니다.
   폴더 이름은 `content/lectures.json`의 `codePrefix`로 시작해야 합니다.

   | 강의 | codePrefix | 폴더 이름 예 |
   |---|---|---|
   | Basic Syntax 02 | `03_` | `03_Basic_Syntax_02` |
   | Single File Components | `04_` | `04_Single_File_Components` |
   | Component State Flow | `05_` | `05_Component_State_Flow` |
   | Vue Router | `06_` | `06_Vue_Router` |

   - 같은 이름의 파일이 `done/` 안에 있으면 "정답" 탭으로 짝지어집니다.
   - Vite 프로젝트 폴더도 그대로 넣으면 됩니다. (`node_modules`, `dist`는 자동으로 무시)
2. `node scripts/build.mjs` 실행 (GitHub Actions를 쓰면 push만 해도 자동 실행)
3. 교안 본문의 `::: code computed` 같은 자리에 파일이 자동으로 연결되고,
   각 강의 페이지 맨 아래 **강의 코드 전체** 목록에도 표시됩니다.

### 본문에 코드 연결하기

교안 Markdown(`content/*.md`)에서 원하는 위치에 한 줄을 넣습니다.

```md
::: code computed
```

파일 이름에서 앞 번호와 확장자를 뗀 이름이 같거나 포함되면 연결됩니다.
(`computed` → `01_computed.html`, `MyComponent` → `src/components/MyComponent.vue`)
아직 파일이 없으면 "강의 후 추가 예정"으로 표시됩니다.

### 강조 박스 문법

```md
::: tip 제목(생략 가능)
내용
:::
```

`tip` · `note` · `warn` · `key` · `practice` 다섯 종류가 있습니다.

## 로컬에서 보기

`assets/data.js`가 코드까지 모두 담고 있어서 `index.html`을 더블클릭해도 열립니다.
(`▶ 실행` 버튼은 강의 html 파일을 그대로 엽니다.)

## GitHub Pages 배포

1. 이 폴더를 GitHub 저장소로 push
2. 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 선택
3. 이후 `main`에 push할 때마다 `scripts/build.mjs`가 실행되고 자동 배포됩니다.

> Actions 없이 "Deploy from a branch"를 쓰려면, push 전에 로컬에서 `node scripts/build.mjs`를 실행해
> `assets/data.js`를 함께 커밋하면 됩니다.
