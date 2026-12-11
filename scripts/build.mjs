// 학습 노트 Markdown(content/) + 강의 코드(code/)를 하나의 assets/data.js로 묶는 스크립트
// 사용법:  node scripts/build.mjs
// - code/ 아래에 새 강의 폴더(예: 03_Basic_Syntax_02)를 넣고 다시 실행하면 자동으로 반영됩니다.
// - 폴더 이름이 content/lectures.json 의 codePrefix(예: "03_")로 시작하면 해당 강의에 연결됩니다.
// - 폴더 안의 done/ 하위 파일은 "정답", 나머지는 "실습" 파일로 짝지어집니다.

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, extname, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(fileURLToPath(import.meta.url), '..', '..')
const CONTENT = join(ROOT, 'content')
const CODE = join(ROOT, 'code')

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', '.vite', '.idea', '.vscode'])
const TEXT_EXT = new Set([
  '.html', '.htm', '.js', '.mjs', '.cjs', '.ts', '.vue', '.css', '.scss',
  '.json', '.md', '.txt', '.jsx', '.tsx', '.py',
])
const SKIP_FILES = new Set(['package-lock.json', 'yarn.lock', 'pnpm-lock.yaml'])
const MAX_SIZE = 200 * 1024

const toPosix = (p) => p.split(sep).join('/')

function walk(dir, base = dir, out = []) {
  for (const name of readdirSync(dir).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) {
      if (!SKIP_DIRS.has(name)) walk(full, base, out)
    } else {
      const ext = extname(name).toLowerCase()
      if (TEXT_EXT.has(ext) && !SKIP_FILES.has(name) && st.size <= MAX_SIZE) {
        out.push(toPosix(relative(base, full)))
      }
    }
  }
  return out
}

function collectCode(dirName) {
  const dirPath = join(CODE, dirName)
  const map = new Map()
  const files = walk(dirPath)
  const doneKeys = new Set(files.filter((r) => r.startsWith('done/')).map((r) => r.slice(5)))
  for (const rel of files) {
    const isDone = rel.startsWith('done/')
    // 실습이 하위 폴더(예: vue-project/src/App.vue)에 있고 done/에 같은 파일(done/src/App.vue)이 있으면
    // 앞 폴더를 떼서 정답과 짝지음. done/에 짝이 없으면 원래 경로를 그대로 키로 사용
    const stripped = rel.slice(rel.indexOf('/') + 1)
    const key = isDone ? rel.slice(5) : rel.includes('/') && doneKeys.has(stripped) ? stripped : rel
    if (!map.has(key)) map.set(key, { key })
    const entry = map.get(key)
    const source = readFileSync(join(dirPath, rel), 'utf8').replace(/\r\n/g, '\n')
    entry[isDone ? 'done' : 'practice'] = { path: `code/${dirName}/${rel}`, source }
  }
  // 실행 가능한 단일 html 파일(= CDN 방식)만 "새 탭에서 실행" 링크를 붙임
  return [...map.values()].map((e) => ({
    ...e,
    runnable: e.key.endsWith('.html') && !e.key.includes('/'),
  }))
}

const lectures = JSON.parse(readFileSync(join(CONTENT, 'lectures.json'), 'utf8'))
const codeDirs = existsSync(CODE)
  ? readdirSync(CODE).filter((d) => statSync(join(CODE, d)).isDirectory())
  : []

const result = lectures.map((lec) => {
  const mdPath = join(CONTENT, lec.file)
  const markdown = existsSync(mdPath) ? readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n') : ''
  const dirs = codeDirs.filter((d) => lec.codePrefix && d.startsWith(lec.codePrefix))
  const code = dirs.map((dir) => ({ dir, files: collectCode(dir) }))
  return { ...lec, markdown, code }
})

// 시험 대비 (content/exam/): 시험 정보(exam.json) + 안내·개념보기·AI 문제 Markdown
const EXAM = join(CONTENT, 'exam')
const readMd = (p) => (existsSync(p) ? readFileSync(p, 'utf8').replace(/\r\n/g, '\n') : '')
const exam = existsSync(join(EXAM, 'exam.json'))
  ? {
      ...JSON.parse(readFileSync(join(EXAM, 'exam.json'), 'utf8')),
      info: readMd(join(EXAM, 'info.md')),
      concepts: readMd(join(EXAM, 'concepts.md')),
      aiQuiz: readMd(join(EXAM, 'ai-quiz.md')),
    }
  : null

const data = { builtAt: new Date().toISOString(), lectures: result, exam }
const out = `// 자동 생성 파일입니다. 직접 수정하지 말고 \`node scripts/build.mjs\`를 실행하세요.\nwindow.SITE_DATA = ${JSON.stringify(data)};\n`
writeFileSync(join(ROOT, 'assets', 'data.js'), out)

for (const l of result) {
  const n = l.code.reduce((s, c) => s + c.files.length, 0)
  console.log(`${String(l.no).padStart(2)}. ${l.title.padEnd(26)} md:${l.markdown ? 'O' : 'X'}  code: ${l.code.map((c) => c.dir).join(', ') || '-'} (${n} files)`)
}
if (exam) {
  const has = (s) => (s.replace(/<!--[\s\S]*?-->/g, '').trim() ? 'O' : '준비 중')
  console.log(`시험 대비: ${exam.title} ${exam.date}  개념보기:${has(exam.concepts)}  AI 문제:${has(exam.aiQuiz)}`)
}
console.log('→ assets/data.js 생성 완료')
