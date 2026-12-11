/* Vue 학습 노트 — 정적 사이트 렌더러 (GitHub Pages / 로컬 파일 모두 동작) */
(function () {
  const DATA = window.SITE_DATA
  const $ = (s, el = document) => el.querySelector(s)
  const $$ = (s, el = document) => [...el.querySelectorAll(s)]
  const KEY = 'vue-notes:'
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(KEY + k)) ?? d } catch { return d } },
    set: (k, v) => localStorage.setItem(KEY + k, JSON.stringify(v)),
  }
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')

  if (!DATA) {
    $('#main').innerHTML = '<div class="empty">assets/data.js가 없습니다. <code>node scripts/build.mjs</code>를 먼저 실행하세요.</div>'
    return
  }

  marked.setOptions({ gfm: true, breaks: true })

  /* ---------- Markdown 전처리: ::: 블록 ---------- */
  // ::: code 파일명         → 코드 뷰어 자리
  // ::: tip|note|warn|key [제목]  ...  :::   → 강조 박스
  // 확인 문제 목록 + <details>정답 및 해설</details> → 클릭형 퀴즈
  function preprocess(md) {
    md = buildQuizzes(md.replace(/\r\n?/g, '\n')) // Windows 줄바꿈(CRLF) 통일
    const lines = md.split('\n')
    const out = []
    let inFence = false
    for (const line of lines) {
      if (/^```/.test(line.trim())) inFence = !inFence
      if (inFence) { out.push(line); continue }
      let m
      if ((m = line.match(/^:::\s*code\s+(.+)$/))) {
        out.push(`<div class="code-slot" data-key="${esc(m[1].trim())}"></div>`, '')
      } else if ((m = line.match(/^:::\s*(tip|note|warn|key|practice)\s*(.*)$/))) {
        const label = { tip: 'TIP', note: '참고', warn: '주의', key: '핵심', practice: '실습' }[m[1]]
        out.push(`<div class="callout ${m[1]}"><div class="callout-title">${esc(m[2] || label)}</div>`, '')
      } else if (/^:::\s*$/.test(line)) {
        out.push('', '</div>')
      } else out.push(line)
    }
    return out.join('\n')
  }

  /* ---------- 확인 문제 → 클릭형 퀴즈 ---------- */
  // "1. 질문" + "   a) .. b) .. c) .. d) .." 목록과 바로 뒤의
  // <details><summary>정답 및 해설</summary> 블록(**N.** x) 정답, "N. 해설")을 읽어 퀴즈 하나로 바꿉니다.
  // 형식이 맞지 않으면 원문 그대로 둡니다.
  function buildQuizzes(md) {
    const lines = md.split('\n')
    for (let i = 0; i < lines.length; i++) {
      if (!/^<details><summary>정답 및 해설<\/summary>/.test(lines[i])) continue
      const endIdx = lines.findIndex((l, j) => j > i && /^<\/details>/.test(l))
      if (endIdx < 0) break
      let s = i
      while (s > 0 && !lines[s - 1].trim()) s--
      while (s > 0 && /^(\d+\.\s|\s+a\)\s)/.test(lines[s - 1])) s--
      const qs = []
      for (const l of lines.slice(s, i)) {
        const m = l.match(/^(\d+)\.\s+(.*)$/)
        if (m) qs.push({ n: m[1], text: m[2], opts: [] })
        else if (l.trim() && qs.length) {
          qs[qs.length - 1].opts = l.trim().split(/\s+(?=[a-d]\)\s)/).map((o) => ({ k: o[0], text: o.slice(2).trim() }))
        }
      }
      const body = lines.slice(i + 1, endIdx).join('\n')
      const answers = {}
      for (const m of body.matchAll(/\*\*(\d+)\.\*\*\s*([a-d])\)/g)) answers[m[1]] = m[2]
      const expl = {}
      for (const m of body.matchAll(/^(\d+)\.\s+(.+)$/gm)) expl[m[1]] = m[2]
      if (!qs.length || qs.some((q) => !answers[q.n] || q.opts.length < 2)) continue

      const inline = (t) => marked.parseInline(t)
      const html = `<div class="quiz"><div class="quiz-head"><span class="quiz-score">0 / ${qs.length} 정답</span>` +
        `<button type="button" class="quiz-reset">다시 풀기</button></div>` +
        qs.map((q) => `<div class="quiz-q" data-answer="${answers[q.n]}">` +
          `<p class="quiz-text"><b>${q.n}.</b> ${inline(q.text)}</p><div class="quiz-opts">` +
          q.opts.map((o) => `<button type="button" class="quiz-opt" data-k="${o.k}"><span class="quiz-k">${o.k}</span><span>${inline(o.text)}</span></button>`).join('') +
          `</div><div class="quiz-fb" hidden><b class="quiz-result"></b>${expl[q.n] ? ` <span>${inline(expl[q.n])}</span>` : ''}</div></div>`).join('') +
        `</div>`
      const block = ['', html.replace(/\n/g, ' '), '']
      lines.splice(s, endIdx - s + 1, ...block)
      i = s + block.length - 1
    }
    return lines.join('\n')
  }

  /* ---------- 공통 ---------- */
  const lectures = DATA.lectures
  const hasCode = (lec) => lec.code.some((c) => c.files.length)
  const allFiles = (lec) => lec.code.flatMap((c) => c.files.map((f) => ({ ...f, dir: c.dir })))
  const progressKey = (lec) => `done:${lec.id}`
  const sectionsOf = (lec) => (lec.markdown.match(/^## .+$/gm) || []).map((h) => h.slice(3).trim())
  function progress(lec) {
    const total = sectionsOf(lec).length
    const done = store.get(progressKey(lec), []).length
    return { total, done: Math.min(done, total) }
  }
  const dateLabel = (lec) => {
    const d = new Date(lec.date + 'T00:00:00')
    return `${d.getMonth() + 1}/${d.getDate()}${lec.session ? ' ' + lec.session : ''}`
  }

  /* ---------- 시험 대비 공통 ---------- */
  const EXAM = DATA.exam
  const EXAM_PAGES = [
    { id: 'info', title: '시험 안내' },
    { id: 'concepts', title: '시험 직전 개념보기', desc: '시험 범위 핵심 개념과 헷갈리는 차이점을 시험 직전에 빠르게 훑어보기' },
    { id: 'lecture-quiz', title: '강의안 문제', desc: '강의 노트 끝의 확인 문제를 강의별로 모아 풀기' },
    { id: 'ai-quiz', title: 'AI 예상 문제', desc: '객관식 · 단답형 · 서술형 예상 문제' },
  ]
  const isEmptyMd = (s) => !(s || '').replace(/<!--[\s\S]*?-->/g, '').trim()
  const examHref = (id) => (id === 'info' ? '#/exam' : `#/exam/${id}`)
  function dday() {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const n = Math.round((new Date(EXAM.date + 'T00:00:00') - today) / 86400000)
    return n > 0 ? `D-${n}` : n === 0 ? 'D-DAY' : '시험 종료'
  }
  const examDateLabel = () => {
    const d = new Date(EXAM.date + 'T00:00:00')
    return `${d.getMonth() + 1}/${d.getDate()} (${'일월화수목금토'[d.getDay()]})`
  }
  const examLectures = () => (EXAM.lectures || []).map((id) => lectures.find((l) => l.id === id)).filter(Boolean)
  // 강의 노트의 "## 확인 문제" 섹션 본문 (다음 ## 제목 전까지)
  function quizSection(lec) {
    const m = lec.markdown.match(/^## 확인 문제[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m)
    return m ? m[1].trim() : ''
  }
  const quizCount = (sec) => (sec.split('<details>')[0].match(/^\d+\.\s/gm) || []).length

  /* ---------- 사이드바 ---------- */
  function renderSidebar(current) {
    $('#sidebar').innerHTML = `
      ${EXAM ? `<div class="side-title">시험 대비</div>
      <ul class="lec-list exam-nav">
        <li><a href="#/exam" class="${current === 'exam' ? 'active' : ''}">
          <span class="lec-no">📝</span>
          <span class="lec-name">${esc(EXAM.title)}<small>${examDateLabel()} · ${dday()}</small></span>
          <span></span>
        </a></li>
      </ul>` : ''}
      <div class="side-title">강의 목록</div>
      <ul class="lec-list">
        ${lectures.map((l) => {
          const p = progress(l)
          return `<li><a href="#/${l.id}" class="${current === l.id ? 'active' : ''}">
            <span class="lec-no">${String(l.no).padStart(2, '0')}</span>
            <span class="lec-name">${esc(l.title)}<small>${dateLabel(l)} · ${hasCode(l) ? '코드 있음' : '코드 예정'}</small></span>
            <span class="ring" style="--p:${p.total ? (p.done / p.total) * 100 : 0}"></span>
          </a></li>`
        }).join('')}
      </ul>
      <div class="side-foot">빌드: ${new Date(DATA.builtAt).toLocaleString('ko-KR')}</div>`
  }

  /* ---------- 홈 ---------- */
  function renderHome() {
    renderSidebar(null)
    $('#toc').innerHTML = ''
    $('#main').innerHTML = `
      <section class="hero">
        <p class="eyebrow">SSAFY 16기 · Python · Vue</p>
        <h1>Vue 학습 노트</h1>
        <p>학습 내용과 강의 실습 코드를 한 곳에서. 강의를 들으며 섹션별로 <b>학습 완료</b>를 체크하고,
        실습 파일(<code>TODO</code>)과 정답(<code>done/</code>)을 나란히 비교해 보세요.</p>
      </section>
      ${EXAM ? `<a class="exam-banner" href="#/exam">
        <span class="badge dday">${dday()}</span>
        <span><b>${esc(EXAM.title)}</b> <span class="muted">${examDateLabel()} ${esc(EXAM.time)}</span></span>
        <span class="go">시험 대비 →</span>
      </a>` : ''}
      <div class="cards">
        ${lectures.map((l) => {
          const p = progress(l)
          const files = allFiles(l)
          return `<a class="card" href="#/${l.id}">
            <div class="card-top"><span class="lec-no big">${String(l.no).padStart(2, '0')}</span>
              <span class="badge ${hasCode(l) ? 'ok' : 'wait'}">${hasCode(l) ? `코드 ${files.length}개` : '코드 추가 예정'}</span></div>
            <h3>${esc(l.title)}</h3>
            <p class="muted">${l.date}${l.session ? ' ' + l.session : ''}</p>
            <div class="bar"><span style="width:${p.total ? (p.done / p.total) * 100 : 0}%"></span></div>
            <p class="muted small">${p.done} / ${p.total} 섹션 학습 완료</p>
          </a>`
        }).join('')}
      </div>`
    window.scrollTo(0, 0)
  }

  /* ---------- 강의 페이지 ---------- */
  function renderLecture(lec, anchor) {
    renderSidebar(lec.id)
    const doneSet = new Set(store.get(progressKey(lec), []))
    const html = marked.parse(preprocess(lec.markdown))
    const main = $('#main')
    main.innerHTML = `
      <div class="lec-head">
        <p class="eyebrow">${String(lec.no).padStart(2, '0')} · ${lec.date}${lec.session ? ' ' + lec.session : ''}</p>
        <div class="lec-head-row"><h1>${esc(lec.title)}</h1>
        <span class="badge ${hasCode(lec) ? 'ok' : 'wait'}">${hasCode(lec) ? '강의 코드 연결됨' : '강의 코드 추가 예정'}</span></div>
      </div>
      <article class="md" id="article">${html}</article>
      <section class="code-index" id="all-code"></section>
      <nav class="pager">${pager(lec)}</nav>`

    // h2 단위로 섹션 묶기 + 학습완료 체크
    const article = $('#article')
    const h2s = $$('h2', article)
    h2s.forEach((h2) => {
      const id = slug(h2.textContent)
      h2.id = id
      const sec = document.createElement('section')
      sec.className = 'sec' + (doneSet.has(id) ? ' is-done' : '')
      sec.dataset.id = id
      h2.before(sec)
      let n = h2
      const nodes = []
      while (n && !(n !== h2 && n.tagName === 'H2')) { nodes.push(n); n = n.nextSibling }
      nodes.forEach((x) => sec.appendChild(x))
      const btn = document.createElement('button')
      btn.className = 'check'
      btn.innerHTML = '<span class="box"></span><span>학습 완료</span>'
      btn.onclick = () => {
        const set = new Set(store.get(progressKey(lec), []))
        set.has(id) ? set.delete(id) : set.add(id)
        store.set(progressKey(lec), [...set])
        sec.classList.toggle('is-done', set.has(id))
        $(`#toc a[href$="/${id}"]`)?.classList.toggle('done', set.has(id))
        renderSidebar(lec.id)
      }
      sec.appendChild(btn)
    })
    $$('h3', article).forEach((h) => (h.id = slug(h.textContent)))

    // 코드 블록 하이라이트
    $$('pre code', article).forEach((c) => {
      if (/language-vue/.test(c.className)) c.className = 'language-xml'
      hljs.highlightElement(c)
      addCopy(c.parentElement, () => c.textContent)
    })

    // 코드 슬롯 → 뷰어
    const files = allFiles(lec)
    $$('.code-slot', article).forEach((slot) => {
      const key = slot.dataset.key
      const f = findFile(files, key)
      slot.replaceWith(f ? codeViewer(f) : pendingSlot(key))
    })

    // 강의 코드 전체 목록
    const all = $('#all-code')
    if (files.length) {
      all.innerHTML = `<h2 id="강의-코드-전체">강의 코드 전체</h2>
        <p class="muted">code/${lec.code.map((c) => c.dir).join(', code/')} 폴더의 파일입니다. 클릭해서 펼쳐 보세요.</p>`
      files.forEach((f) => {
        const d = document.createElement('details')
        d.className = 'code-acc'
        d.innerHTML = `<summary><code>${esc(f.key)}</code> ${f.practice ? '<span class="tag">실습</span>' : ''}${f.done ? '<span class="tag ok">정답</span>' : ''}</summary>`
        d.addEventListener('toggle', () => { if (d.open && !d.dataset.r) { d.appendChild(codeViewer(f)); d.dataset.r = 1 } }, { once: false })
        all.appendChild(d)
      })
    } else {
      all.innerHTML = `<h2 id="강의-코드-전체">강의 코드</h2>
        <div class="pending big">아직 이 강의의 코드가 없습니다.<br>
        <code>code/${esc(lec.codePrefix)}…</code> 폴더를 추가하고 <code>node scripts/build.mjs</code>를 실행(또는 GitHub에 push)하면 여기에 자동으로 표시됩니다.</div>`
    }

    // 오른쪽 목차
    const tocItems = [...h2s.map((h) => ({ id: h.id, t: h.textContent, lvl: 2 })), { id: '강의-코드-전체', t: '강의 코드', lvl: 2 }]
    $('#toc').innerHTML = `<div class="side-title">이 페이지</div><ul>${tocItems.map((i) =>
      `<li><a href="#/${lec.id}/${i.id}" class="${doneSet.has(i.id) ? 'done' : ''}">${esc(i.t)}</a></li>`).join('')}</ul>`

    spy()
    if (anchor) {
      const el = document.getElementById(decodeURIComponent(anchor))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }

  function pager(lec) {
    const i = lectures.indexOf(lec)
    const p = lectures[i - 1], n = lectures[i + 1]
    return `${p ? `<a href="#/${p.id}">← ${esc(p.title)}</a>` : '<span></span>'}${n ? `<a href="#/${n.id}">${esc(n.title)} →</a>` : '<span></span>'}`
  }

  // ::: code 뒤의 이름으로 파일 찾기
  // 1) 정확한 경로  2) 경로 끝 일치  3) 앞 번호·확장자를 뗀 이름 일치 (예: "computed" → "01_computed.html")
  //    4) 이름에 키워드 포함
  function findFile(files, key) {
    const norm = (s) => s.split('/').pop().replace(/\.[^.]+$/, '').replace(/^\d+[_-]/, '').toLowerCase().replace(/-/g, '_')
    const k = norm(key)
    return files.find((x) => x.key === key)
      || files.find((x) => x.key.endsWith('/' + key))
      || files.find((x) => norm(x.key) === k)
      || files.find((x) => norm(x.key).includes(k))
  }

  function pendingSlot(key) {
    const d = document.createElement('div')
    d.className = 'pending'
    d.innerHTML = `📌 강의 코드 <code>${esc(key)}</code> — 강의 후 추가 예정`
    return d
  }

  function langOf(key) {
    const ext = key.split('.').pop()
    return { html: 'xml', vue: 'xml', js: 'javascript', mjs: 'javascript', ts: 'typescript', css: 'css', json: 'json', md: 'markdown', py: 'python' }[ext] || 'plaintext'
  }

  function codeViewer(f) {
    const wrap = document.createElement('div')
    wrap.className = 'viewer'
    const tabs = []
    if (f.practice) tabs.push(['practice', '실습 (TODO)', f.practice])
    if (f.done) tabs.push(['done', '정답', f.done])
    let cur = store.get('tab', 'practice')
    if (!tabs.find((t) => t[0] === cur)) cur = tabs[0][0]
    wrap.innerHTML = `
      <div class="viewer-bar">
        <span class="file">📄 ${esc(f.key)}</span>
        <div class="tabs">${tabs.map((t) => `<button data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
        <div class="actions"></div>
      </div>
      <pre><code></code></pre>`
    const code = $('code', wrap)
    const actions = $('.actions', wrap)
    function show(t) {
      cur = t
      const item = tabs.find((x) => x[0] === t)[2]
      code.className = 'language-' + langOf(f.key)
      code.textContent = item.source
      delete code.dataset.highlighted
      hljs.highlightElement(code)
      $$('.tabs button', wrap).forEach((b) => b.classList.toggle('on', b.dataset.t === t))
      actions.innerHTML = (f.runnable ? `<a href="${encodeURI(item.path)}" target="_blank" rel="noopener">▶ 실행</a>` : '') +
        `<a href="${encodeURI(item.path)}" target="_blank" rel="noopener" download>원본</a>`
    }
    $$('.tabs button', wrap).forEach((b) => (b.onclick = () => { store.set('tab', b.dataset.t); show(b.dataset.t) }))
    show(cur)
    addCopy($('pre', wrap), () => code.textContent)
    return wrap
  }

  function addCopy(pre, get) {
    const b = document.createElement('button')
    b.className = 'copy'
    b.textContent = '복사'
    b.onclick = async () => {
      try { await navigator.clipboard.writeText(get()); b.textContent = '복사됨!' } catch { b.textContent = '실패' }
      setTimeout(() => (b.textContent = '복사'), 1200)
    }
    pre.appendChild(b)
  }

  /* ---------- 스크롤 스파이 ---------- */
  let observer
  function spy() {
    observer?.disconnect()
    const links = $$('#toc a')
    observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        links.forEach((a) => a.classList.toggle('cur', a.getAttribute('href').endsWith('/' + e.target.id)))
      })
    }, { rootMargin: '-80px 0px -70% 0px' })
    $$('#article h2, #all-code h2').forEach((h) => observer.observe(h))
  }

  /* ---------- 시험 대비 페이지 ---------- */
  // #/exam (안내) · #/exam/concepts · #/exam/lecture-quiz · #/exam/ai-quiz  (+ /목차id)
  let examSub = null
  function renderExam(sub, anchor) {
    const page = EXAM_PAGES.find((p) => p.id === (sub || 'info')) || EXAM_PAGES[0]
    examSub = page.id
    renderSidebar('exam')
    const pending = (what) => `<div class="pending big">${what}은(는) 아직 준비 중입니다.</div>`
    let body
    if (page.id === 'info') {
      const n = examLectures().reduce((s, l) => s + quizCount(quizSection(l)), 0)
      const badge = { concepts: isEmptyMd(EXAM.concepts) ? '준비 중' : '정리됨', 'lecture-quiz': `${n}문항`, 'ai-quiz': isEmptyMd(EXAM.aiQuiz) ? '준비 중' : '문제 있음' }
      body = marked.parse(preprocess(EXAM.info)) +
        `<h2>공부하기</h2><div class="cards exam-cards">${EXAM_PAGES.slice(1).map((p) =>
          `<a class="card" href="${examHref(p.id)}"><div class="card-top"><b>${esc(p.title)}</b>
            <span class="badge ${badge[p.id] === '준비 중' ? 'wait' : 'ok'}">${badge[p.id]}</span></div>
            <p class="muted small">${esc(p.desc)}</p></a>`).join('')}</div>`
    } else if (page.id === 'concepts') {
      body = isEmptyMd(EXAM.concepts) ? pending('시험 직전 개념보기') : marked.parse(preprocess(EXAM.concepts))
    } else if (page.id === 'ai-quiz') {
      body = isEmptyMd(EXAM.aiQuiz) ? pending('AI 예상 문제') : marked.parse(preprocess(EXAM.aiQuiz))
    } else {
      // 강의안 문제: 시험 범위 강의 노트의 확인 문제를 그대로 모음 (노트를 고치면 여기도 함께 바뀜)
      body = marked.parse(preprocess(examLectures().map((l) => {
        const sec = quizSection(l)
        return `## ${String(l.no).padStart(2, '0')} · ${l.title}\n\n` +
          `<p class="muted small">${quizCount(sec)}문항 · <a href="#/${l.id}">강의 노트 보기</a></p>\n\n` +
          (sec || '_이 강의 노트에는 확인 문제가 없습니다._')
      }).join('\n\n')))
    }

    $('#main').innerHTML = `
      <div class="lec-head exam-head">
        <p class="eyebrow">시험 대비 · ${esc(EXAM.round || '')}</p>
        <div class="lec-head-row"><h1>${esc(page.id === 'info' ? EXAM.title : page.title)}</h1>
        <span class="badge dday">${dday()}</span></div>
        <p class="muted small">${examDateLabel()} ${esc(EXAM.time)} · ${esc(EXAM.types)}</p>
      </div>
      <nav class="exam-tabs">${EXAM_PAGES.map((p) =>
        `<a href="${examHref(p.id)}" class="${p.id === page.id ? 'on' : ''}">${esc(p.title)}</a>`).join('')}</nav>
      <article class="md" id="article">${body}</article>`

    const article = $('#article')
    const h2s = $$('h2', article)
    h2s.forEach((h) => (h.id = slug(h.textContent)))
    $$('h3', article).forEach((h) => (h.id = slug(h.textContent)))
    $$('pre code', article).forEach((c) => {
      if (/language-vue/.test(c.className)) c.className = 'language-xml'
      hljs.highlightElement(c)
      addCopy(c.parentElement, () => c.textContent)
    })
    // 개념보기 등에서 ::: code 를 쓰면 시험 범위 강의 코드에서 찾음
    const files = examLectures().flatMap(allFiles)
    $$('.code-slot', article).forEach((slot) => {
      const f = findFile(files, slot.dataset.key)
      slot.replaceWith(f ? codeViewer(f) : pendingSlot(slot.dataset.key))
    })

    $('#toc').innerHTML = h2s.length
      ? `<div class="side-title">이 페이지</div><ul>${h2s.map((h) =>
        `<li><a href="#/exam/${page.id}/${h.id}">${esc(h.textContent)}</a></li>`).join('')}</ul>`
      : ''
    spy()
    if (anchor) {
      const el = document.getElementById(decodeURIComponent(anchor))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }

  /* ---------- 검색 ---------- */
  function renderSearch(q) {
    renderSidebar(null)
    $('#toc').innerHTML = ''
    const term = q.trim().toLowerCase()
    const results = []
    lectures.forEach((l) => {
      let section = ''
      l.markdown.split('\n').forEach((line) => {
        if (line.startsWith('## ')) section = line.slice(3).trim()
        if (term && line.toLowerCase().includes(term) && results.length < 200) {
          results.push({ l, section, line: line.replace(/^[#>\-*\d.\s]+/, '').slice(0, 160) })
        }
      })
    })
    const hl = (s) => esc(s).replace(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (m) => `<mark>${m}</mark>`)
    $('#main').innerHTML = `<h1>“${esc(q)}” 검색 결과 <small class="muted">${results.length}건</small></h1>
      <ul class="results">${results.map((r) => `<li><a href="#/${r.l.id}/${slug(r.section)}">
        <span class="muted small">${esc(r.l.title)} › ${esc(r.section)}</span><br>${hl(r.line)}</a></li>`).join('') || '<p class="muted">결과가 없습니다.</p>'}</ul>`
  }

  /* ---------- 라우터 ---------- */
  function route() {
    const parts = location.hash.split('/')
    const [, id, anchor] = parts
    document.body.classList.remove('menu-open')
    if (id === 'search') return renderSearch(decodeURIComponent(anchor || ''))
    if (id === 'exam' && EXAM) return renderExam(parts[2], parts[3])
    const lec = lectures.find((l) => l.id === id)
    lec ? renderLecture(lec, anchor) : renderHome()
  }

  // 같은 강의 내 목차 클릭은 다시 그리지 않고 스크롤만
  window.addEventListener('hashchange', () => {
    const parts = location.hash.split('/')
    const [, id, anchor] = parts
    // 시험 대비: 같은 하위 페이지 안의 목차 클릭이면 스크롤만
    if (id === 'exam') {
      if ($('.exam-head') && (parts[2] || 'info') === examSub && parts[3]) {
        document.getElementById(decodeURIComponent(parts[3]))?.scrollIntoView({ behavior: 'smooth' })
        return
      }
      return route()
    }
    const cur = $('#article') && $('.lec-head') && $('#sidebar a.active')?.getAttribute('href') === `#/${id}`
    if (cur && anchor) { document.getElementById(decodeURIComponent(anchor))?.scrollIntoView({ behavior: 'smooth' }); return }
    route()
  })

  $('#menu-btn').onclick = () => document.body.classList.toggle('menu-open')
  $('#theme-btn').onclick = () => {
    const dark = document.documentElement.dataset.theme !== 'dark'
    document.documentElement.dataset.theme = dark ? 'dark' : ''
    store.set('theme', dark ? 'dark' : 'light')
    syncHl()
  }
  function syncHl() {
    const dark = document.documentElement.dataset.theme === 'dark'
    $('#hl-light').disabled = dark
    $('#hl-dark').disabled = !dark
  }
  let t
  $('#search').addEventListener('input', (e) => {
    clearTimeout(t)
    t = setTimeout(() => { location.hash = e.target.value ? `#/search/${encodeURIComponent(e.target.value)}` : '#/' }, 250)
  })

  // 확인 문제: 보기 클릭 → 바로 채점
  document.addEventListener('click', (e) => {
    const quiz = e.target.closest('.quiz')
    if (!quiz) return
    if (e.target.closest('.quiz-reset')) {
      $$('.quiz-q', quiz).forEach((q) => {
        q.classList.remove('answered')
        $$('.quiz-opt', q).forEach((b) => { b.classList.remove('correct', 'wrong'); b.disabled = false })
        $('.quiz-fb', q).hidden = true
      })
    } else {
      const opt = e.target.closest('.quiz-opt')
      const q = opt && opt.closest('.quiz-q')
      if (!q || q.classList.contains('answered')) return
      const ans = q.dataset.answer
      const ok = opt.dataset.k === ans
      q.classList.add('answered')
      opt.classList.add(ok ? 'correct' : 'wrong')
      $(`.quiz-opt[data-k="${ans}"]`, q).classList.add('correct')
      $$('.quiz-opt', q).forEach((b) => (b.disabled = true))
      const fb = $('.quiz-fb', q)
      fb.className = 'quiz-fb ' + (ok ? 'ok' : 'no')
      $('.quiz-result', fb).textContent = ok ? '정답입니다!' : `오답입니다. 정답은 ${ans})`
      fb.hidden = false
    }
    const right = $$('.quiz-q.answered', quiz).filter((q) => !$('.quiz-opt.wrong', q)).length
    $('.quiz-score', quiz).textContent = `${right} / ${$$('.quiz-q', quiz).length} 정답`
  })

  syncHl()
  route()
})()
