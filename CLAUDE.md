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

## 남은 일 / 참고
- 05 Component State Flow(12/02), 06 Vue Router(12/03) 강의 코드는 아직 없음 → 강의 후 위 절차대로 추가
- `content/04-single-file-components.md`의 `::: code` 연결 지점이 1개뿐 — SFC 코드(MyComponent, MyComponentItem,
  TemplateRefInput)를 본문에 더 연결할 여지 있음 (사용자 요청 시에만)
- 커밋 메시지에 Claude 귀속 줄(Co-Authored-By 등) 넣지 않기
