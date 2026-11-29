'use client'

import { useEffect, useRef, useState } from 'react'

/* Content is reproduced verbatim from the three source images (Arabizi). */
const PHASES = [
  { range: 'Usbou3 1–2', name: 'HTML + CSS + JS', detail: 'Bni 3 mawaki3', tag: 'FOUNDATION' },
  { range: 'Usbou3 3–4', name: 'Git + GitHub + Responsive', detail: 'Koulchi f GitHub', tag: 'VERSIONING' },
  { range: 'Usbou3 5–6', name: 'React', detail: 'T3allam Component, Props, State', tag: 'FRONTEND' },
  { range: 'Usbou3 7–8', name: 'Node.js + API + Base de donnees', detail: '', tag: 'BACKEND' },
  { range: 'Usbou3 9–10', name: 'Projet 1', detail: 'Matjar Electroni Kamil', tag: 'BUILD' },
  { range: 'Usbou3 11–12', name: 'Projet 2 + Portfolio', detail: 'Bda Freelance', tag: 'LAUNCH' },
]

const WEEK1 = [
  { n: '01', label: 'Yawn 1', title: 'AL-I3DAD', lines: [
    ['Nassab VS Code + GitHub + Netlify', ''],
    ['Tahadi:', 'Swwab page "Hello World" fiha smiytek + tsawrtek'],
  ] },
  { n: '02', label: 'Yawn 2', title: 'HTML', lines: [
    ['Marji3:', 'Elzero Web School – HTML Course (YouTube)'],
    ['Tahadi:', 'Swwab CV dyalek kamil b HTML, bla alwan'],
  ] },
  { n: '03', label: 'Yawn 3', title: 'CSS', lines: [
    ['Marji3:', 'Elzero – CSS Course'],
    ['Tahadi:', 'Rja3 l CV, w raddou bhal dyal charika kibira'],
  ] },
  { n: '04', label: 'Yawn 4', title: 'TAHADI AL-MATJAR', lines: [
    ['', 'Swwab safha raissiya dyal matjar electroni kaybi3 telephonat'],
    ['Fih:', 'tsawer, athmina, bouton "Achri Alan" – Man rassek'],
  ] },
  { n: '05–6', label: 'Yawn 5–6', title: 'JAVASCRIPT', lines: [
    ['Marji3:', 'Elzero – JS Course + JavaScript.info'],
    ['Tahadi:', 'Dir calculatrice + Panier (Cart) kayhsab al-maj mou3'],
    ['Hada houwa al-farq binak w bin nass – Ila salitiha, rak dazti', 'callout'],
  ] },
  { n: '07', label: 'Yawn 7', title: 'AN-NACHR', lines: [
    ['', 'Hot projet f GitHub, w nachrou f Netlify, w sifat lien l babak'],
    ['', 'Ila ma siftit-ch, rak ma salit-ch al-usbou3'],
  ] },
]

const ROUTINE = [
  { min: 15, label: 'Qra / tfrraj', detail: 'Ghir fahm al-fikra' },
  { min: 45, label: 'Kteb code', detail: 'Bi yeddek, ma t-copich' },
  { min: 30, label: 'Kassarou', detail: 'Badel fih, jarrab, ghlet' },
  { min: 15, label: 'Sahhah', detail: 'Swwal Muse / Google, fham 3lach ghletti' },
  { min: 15, label: 'Sajjal', detail: 'Chnou t3allamt? Chnou mazal ma fhamti-ch?' },
]

const TOOLS = [
  { badge: 'VS', name: 'VS Code', desc: 'Liktabat al-code', url: 'https://code.visualstudio.com/' },
  { badge: 'GH', name: 'GitHub', desc: 'Hiya CV dyalek, hiya li ghadi tchoufha charikat', url: 'https://github.com/' },
  { badge: 'MU', name: 'Muse', desc: 'Sahbek, ychr7 lik code, yssahal lik aghlat', url: 'https://muse.ai/' },
  { badge: 'FG', name: 'Figma', desc: 'Bach tchouf design al-mawaki3', url: 'https://www.figma.com/' },
  { badge: 'PM', name: 'Postman', desc: 'Bach tkhdem 3la API', url: 'https://www.postman.com/' },
  { badge: 'N/V', name: 'Netlify / Vercel', desc: 'Bach tnchar mawaki3ek favour', url: 'https://vercel.com/' },
]

const RESOURCES = [
  { badge: 'EZ', name: 'Elzero Web School', desc: 'Ahsan Wahad b al-3arabiya (YouTube)', url: 'https://elzero.org/' },
  { badge: 'MD', name: 'MDN Web Docs', desc: 'Al-marji3 ar-rasmi', url: 'https://developer.mozilla.org/' },
  { badge: 'JS', name: 'JavaScript.info', desc: 'Bach tfham JS mzyan', url: 'https://javascript.info/' },
  { badge: 'FC', name: 'freeCodeCamp.org', desc: 'Tamrin + Chawahid', url: 'https://www.freecodecamp.org/' },
  { badge: 'FM', name: 'Frontend Mentor', desc: 'Tahaddiyat haqiqiya', url: 'https://www.frontendmentor.io/' },
  { badge: 'LC', name: 'LeetCode', desc: "Bach twajad l'entretien", url: 'https://leetcode.com/' },
]

const RULES = [
  'Mamnou3 t-copy paste bla ma tfham',
  'Mamnou3 tdouz 2 nhar bla code',
  'Koul projet khassou ykoun f GitHub',
  'Koul mochkil, qallab 3lih 30 min 3ad swwal',
  'Al-hadaf machi t3allam, al-hadaf t-bni chi haja',
]

const NAV = [
  ['progress', 'Taqaddum'], ['khatta', 'Al-Khitta al-Kamila'], ['week1', 'Al-Usbou3 1'],
  ['days', '90 Yawm'], ['routine', 'L-Routine'], ['tools', 'L-Adwat'],
  ['resources', 'L-Maraji3'], ['rules', 'L-Qawanin'], ['message', 'Risala lik'],
]

const PROGRESS_KEY = 'yawm90_progress_v1'
const ROUTINE_KEY = 'yawm90_routine_v1'
const THEME_KEY = 'yawm90_theme_v1'
const CIRC = 2 * Math.PI * 66

function phaseOf(day: number) { return day <= 14 ? 0 : day <= 28 ? 1 : day <= 42 ? 2 : day <= 56 ? 3 : day <= 70 ? 4 : 5 }
function currentDay(done: Set<number>) { for (let i = 1; i <= 90; i++) if (!done.has(i)) return i; return 91 }
function todayKey() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
function fmt(s: number) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') }

function beep() {
  try {
    const AC = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return
    const ctx = new AC(), o = ctx.createOscillator(), g = ctx.createGain()
    o.type = 'sine'; o.frequency.value = 880
    g.gain.setValueAtTime(0.0001, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5)
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.55)
    o.onended = () => { void ctx.close() }
  } catch { /* audio is best-effort */ }
}

export default function ChallengeApp() {
  const [done, setDone] = useState<Set<number>>(() => new Set())
  const [routine, setRoutine] = useState<boolean[]>(() => ROUTINE.map(() => false))
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [timerStep, setTimerStep] = useState(0)
  const [timerLeft, setTimerLeft] = useState(ROUTINE[0].min * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [active, setActive] = useState('progress')

  const leftRef = useRef(ROUTINE[0].min * 60)
  const stepRef = useRef(0)
  const routineRef = useRef(routine)
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => { routineRef.current = routine }, [routine])

  useEffect(() => {
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]')
      if (Array.isArray(raw)) {
        setDone(new Set(raw.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 90)))
      }
      const s: unknown = JSON.parse(localStorage.getItem(ROUTINE_KEY) || '{}')
      if (s && typeof s === 'object' && 'date' in s && s.date === todayKey() && 'done' in s && Array.isArray(s.done) && s.done.length === ROUTINE.length) {
        setRoutine(s.done as boolean[])
      }
      const t = localStorage.getItem(THEME_KEY)
      if (t === 'light' || t === 'dark') setTheme(t)
    } catch { /* ignore corrupt local state */ }
  }, [])

  useEffect(() => {
    const nodes = NAV.map(([id]) => document.getElementById(id)).filter((n): n is HTMLElement => !!n)
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id) })
    }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 })
    nodes.forEach(n => io.observe(n))
    return () => io.disconnect()
  }, [])

  function updateDone(next: Set<number>) { setDone(next); try { localStorage.setItem(PROGRESS_KEY, JSON.stringify([...next])) } catch {} }
  function updateRoutine(next: boolean[]) { setRoutine(next); routineRef.current = next; try { localStorage.setItem(ROUTINE_KEY, JSON.stringify({ date: todayKey(), done: next })) } catch {} }
  function updateTheme(next: 'dark' | 'light') { setTheme(next); try { localStorage.setItem(THEME_KEY, next) } catch {} }

  const cd = currentDay(done)
  const pct = Math.round(done.size / 90 * 100)
  const nextLabel = String(Math.min(cd, 90)).padStart(2, '0')

  function toggleDay(d: number) {
    const next = new Set(done)
    if (next.has(d)) next.delete(d); else next.add(d)
    updateDone(next)
  }
  function resetAll() {
    if (!window.confirm('Tma3na? Tmchi l-koul t-tag d l-90 yawm w t-bda men sifr.')) return
    updateDone(new Set())
    updateRoutine(ROUTINE.map(() => false))
    stopTimer(); setLeft(ROUTINE[0].min * 60); setTimerStep(0); stepRef.current = 0
  }

  function setLeft(v: number) { leftRef.current = v; setTimerLeft(v) }
  function stopTimer() { if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null } setIsRunning(false) }
  function selectStep(i: number) {
    stopTimer(); setTimerStep(i); stepRef.current = i; setLeft(ROUTINE[i].min * 60)
  }
  function finishStep() {
    stopTimer(); beep()
    const r = [...routineRef.current]
    r[stepRef.current] = true
    updateRoutine(r)
    let next = -1
    for (let k = 1; k <= ROUTINE.length; k++) { const i = (stepRef.current + k) % ROUTINE.length; if (!r[i]) { next = i; break } }
    const idx = next >= 0 ? next : stepRef.current
    setTimerStep(idx); stepRef.current = idx; setLeft(ROUTINE[idx].min * 60)
  }
  function tick() { const v = leftRef.current - 1; if (v <= 0) finishStep(); else setLeft(v) }
  useEffect(() => {
    if (!isRunning) return
    tickRef.current = setInterval(tick, 1000)
    return () => { if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null } }
  }, [isRunning])
  function toggleTimer() {
    if (isRunning) { stopTimer(); return }
    if (leftRef.current <= 0) setLeft(ROUTINE[stepRef.current].min * 60)
    setIsRunning(true)
  }
  function resetTimer() { stopTimer(); setLeft(ROUTINE[stepRef.current].min * 60) }

  const weeks = Array.from({ length: 13 }, (_, i) => ({ num: i + 1, start: i * 7 + 1, count: i === 12 ? 6 : 7 }))

  return (
    <div className="challenge-app" data-theme={theme} dir="ltr" id="top">
      <div className="app">

        <aside className="sidebar">
          <a className="brand" href="#top" aria-label="90 Yawm — home">
            <span className="brand-mark" aria-hidden="true">90<span style={{ fontSize: 9 }}>YM</span></span>
            <span className="brand-name">90 YAWM KAMLA<span className="brand-sub">Barnamaj Tahadi</span></span>
          </a>
          <div>
            <div className="side-label">L-KHITTA</div>
            <nav className="nav" aria-label="Challenge sections">
              {NAV.map(([id, label], i) => (
                <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
                  <span className="nav-num">{String(i + 1).padStart(2, '0')}</span>{label}
                </a>
              ))}
            </nav>
          </div>
          <div className="side-bottom">
            <div className="side-mini">
              <div className="side-mini-top"><span>Yawm li fayn</span><strong>{done.size} / 90</strong></div>
              <div className="mini-bar"><i style={{ width: pct + '%' }} /></div>
            </div>
            <div className="side-actions">
              <button type="button" onClick={() => updateTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀ Light' : '☾ Dark'}</button>
              <button type="button" onClick={resetAll}>Reset</button>
            </div>
          </div>
        </aside>

        <main className="main">
          <header className="program-header">
            <div className="eyebrow">Moudhakira — Barnamaj Tahadi 90 Yawm</div>
            <h1>90 Yawm Kamla + Maraji3</h1>
            <p className="tagline">90 Yawm, 3 Machari3, 1 Portfolio, 0 A3dar</p>
            <div className="stats-strip" aria-label="Program numbers">
              <div className="stat-chip"><b>90</b><span>Yawm</span></div>
              <div className="stat-chip"><b>3</b><span>Machari3</span></div>
              <div className="stat-chip"><b>1</b><span>Portfolio</span></div>
              <div className="stat-chip"><b>0</b><span>A3dar</span></div>
            </div>
          </header>

          <section className="section" id="progress">
            <div className="section-head">
              <div>
                <div className="section-kicker">01 / Taqaddum</div>
                <h2>L-youma f wajh l-90</h2>
                <p className="section-note">Koul nhar khassou natija. Check l-yawm li kammalti, w t-tab3i chof fayn rak.</p>
              </div>
              <span className="section-index">LOCAL · SAVED</span>
            </div>
            <div className="progress-card">
              <div className="donut-wrap" role="img" aria-label="Progress percentage">
                <svg viewBox="0 0 160 160" aria-hidden="true">
                  <circle className="donut-track" cx="80" cy="80" r="66" />
                  <circle className="donut-fill" cx="80" cy="80" r="66" strokeDasharray={`${(CIRC * pct / 100).toFixed(2)} ${CIRC.toFixed(2)}`} />
                </svg>
                <div className="donut-center"><strong>{pct}%</strong><span>Kammalti</span></div>
              </div>
              <div>
                <div className="progress-stats">
                  <div className="pstat accent"><div className="k">Ayyam kamlin</div><div className="v">{done.size}<small> / 90</small></div></div>
                  <div className="pstat"><div className="k">Ayyam mazalin</div><div className="v">{90 - done.size}</div></div>
                  <div className="pstat"><div className="k">L-mer7la l-haliya</div><div className="v" style={{ fontSize: 14, lineHeight: 1.5 }}>{cd <= 90 ? PHASES[phaseOf(cd)].range : 'Kammalti l-90!'}</div></div>
                </div>
                <div className="strip-head"><span>Koul yawm f s-sala</span><b>DAY {nextLabel} → 90</b></div>
                <div className="strip" aria-hidden="true">
                  {Array.from({ length: 90 }, (_, i) => <i key={i} className={i + 1 < cd ? (done.has(i + 1) ? 'done' : '') : (i + 1 === cd ? 'current' : '')} />)}
                </div>
                <div className="progress-actions">
                  <button className="btn btn-primary" type="button" disabled={cd > 90} onClick={() => { if (cd <= 90) updateDone(new Set([...done, cd])) }}>
                    {cd > 90 ? '✓ Kammalti l-koulchi ' : '✓ Kammel l-yawm '}<span className="kbd">{nextLabel}</span>
                  </button>
                  <button className="btn" type="button" onClick={() => document.getElementById('days')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>Shouf l-lista ↓</button>
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="khatta">
            <div className="section-head">
              <div>
                <div className="section-kicker">02 / Al-Khitta</div>
                <h2>AL-KHITTA AL-KAMILA</h2>
                <p className="section-note">12 USBOU3 · MN SIFR ILA AWAL KHADMA. Koul mer7la kayn fiha natija li khassha tkoun mawjouda f GitHub.</p>
              </div>
              <span className="section-index">12 WEEKS</span>
            </div>
            <div className="phase-list">
              {PHASES.map((p, i) => (
                <div key={p.range} className={'phase-row' + (cd <= 90 && phaseOf(cd) === i ? ' is-current' : '')}>
                  <span className="phase-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="phase-range">{p.range}</span>
                  <div className="phase-main"><b>{p.name}</b>{p.detail ? <span>{p.detail}</span> : null}</div>
                  <span className="phase-tag">{p.tag}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="section" id="week1">
            <div className="section-head">
              <div>
                <div className="section-kicker">03 / Al-Usbou3 1</div>
                <h2>AL-USBOU3 1 : AL-ASSAS — HTML / CSS</h2>
                <p className="section-note">Semaine 1 : Bni, Ma Tqrach Ghir.</p>
              </div>
              <span className="section-index">7 YAWM</span>
            </div>
            <div className="week1-goal"><span className="k">Al-hadaf</span><strong>Tebni mawqi3 kamil bi yeddek</strong></div>
            <div>
              {WEEK1.map(w => {
                const d = w.n.startsWith('05') ? 6 : parseInt(w.n, 10)
                return (
                  <article className="day-card" key={w.n}>
                    <div className="day-badge"><div className="n">{w.n}</div><div className="l">{w.label}</div></div>
                    <div>
                      <h3>{w.title}</h3>
                      {w.lines.map((l, i) => (
                        <p key={i} className={l[1] === 'callout' ? 'callout' : ''}>
                          {l[0] && l[1] !== 'callout' ? <b>{l[0]}</b> : null}{l[1]}
                        </p>
                      ))}
                      <button className="done-link" type="button" onClick={() => updateDone(new Set([...done, d]))}>
                        {done.has(d) ? '✓ Kammalti — merci!' : '✓ Kammel hada l-yawm'}
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <section className="section" id="days">
            <div className="section-head">
              <div>
                <div className="section-kicker">04 / Checklist</div>
                <h2>90 YAWM — KOUL YAWM NATIJA</h2>
                <p className="section-note">Ila ma kammalti-ch natija dyal nhar, ma tdouz-ch lli ba3dou. Ma kaynch 'gheda ndirha' — kayn ghir 'salitha daba'.</p>
              </div>
              <span className="section-index">{done.size} / 90</span>
            </div>
            <div className="weeks-wrap">
              {weeks.map(w => (
                <div className="week-row" key={w.num}>
                  <div className="week-meta"><b>{w.num <= 12 ? 'USBOU3 ' + w.num : 'AYYAM 85–90'}</b><span>Yawn {w.start} → {w.start + w.count - 1}</span></div>
                  <div className="days-row">
                    {Array.from({ length: 7 }, (_, k) => {
                      const d = w.start + k
                      if (k >= w.count) return <span className="day empty" key={d} aria-hidden="true" />
                      return (
                        <button key={d} type="button" className={'day' + (done.has(d) ? ' done' : '') + (d === cd ? ' current' : '')}
                          aria-label={`Yawm ${d}`} aria-pressed={done.has(d)} onClick={() => toggleDay(d)}>
                          <span className="n">{d}</span><span className="tick">✓</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
              <div className="legend">
                <span><i className="done" /> Kammalti</span><span><i className="now" /> L-yawm</span><span><i /> Mazal</span>
              </div>
            </div>
          </section>

          <section className="section" id="routine">
            <div className="section-head">
              <div>
                <div className="section-kicker">05 / Manhajiyat</div>
                <h2>MANHAJIYAT AL-3AMAL</h2>
                <p className="section-note">Kifach khassek tkhdem — 2h f nhar, qassmin 5. Click 3la l-step bash tkhter l-minuterie.</p>
              </div>
              <span className="section-index">2H / DAY</span>
            </div>
            <div className="routine-grid">
              <div className="routine-steps">
                {ROUTINE.map((s, i) => (
                  <div key={s.label} className={'rstep' + (routine[i] ? ' done' : '') + (i === timerStep ? ' on' : '')}
                    role="button" tabIndex={0} aria-pressed={routine[i]}
                    onClick={() => { const r = [...routine]; r[i] = !r[i]; updateRoutine(r); selectStep(i) }}
                    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const r = [...routine]; r[i] = !r[i]; updateRoutine(r); selectStep(i) } }}>
                    <span className="box">✓</span>
                    <span><b>{s.label}</b><span>{s.detail}</span></span>
                    <span className="mins">{s.min} min</span>
                  </div>
                ))}
              </div>
              <div className="timer-panel">
                <div className="timer-label">L-mer7la l-haliya</div>
                <div className="timer-step">{ROUTINE[timerStep].label}</div>
                <div className="timer-display">{fmt(timerLeft)}</div>
                <div className="timer-track"><i style={{ width: (timerLeft / (ROUTINE[timerStep].min * 60) * 100).toFixed(2) + '%' }} /></div>
                <div className="timer-buttons">
                  <button className="btn btn-primary" type="button" onClick={toggleTimer}>{isRunning ? '❚❚ Waqaf' : '▶ Bda'}</button>
                  <button className="btn" type="button" onClick={resetTimer}>↺ Zero</button>
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="tools">
            <div className="section-head">
              <div><div className="section-kicker">06 / Adwat al-3amal</div><h2>ADWAT AL-3AMAL</h2><p className="section-note">L-adwat li khassk f koul nhar. Dirha, t3allamha, w khdem biha.</p></div>
              <span className="section-index">6 TOOLS</span>
            </div>
            <div className="link-grid">
              {TOOLS.map(t => (
                <a key={t.name} className="link-item" href={t.url} target="_blank" rel="noopener noreferrer">
                  <span className="link-badge">{t.badge}</span><span><b>{t.name}</b><span>{t.desc}</span></span><span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>

          <section className="section" id="resources">
            <div className="section-head">
              <div><div className="section-kicker">07 / Maraji3</div><h2>MARAJI3 MOUWTHOUQA</h2><p className="section-note">Maraji3 s7i7a, mujarraba, w magtou3ch 3la l-3arabiya w l-injiliziya.</p></div>
              <span className="section-index">6 SOURCES</span>
            </div>
            <div className="link-grid">
              {RESOURCES.map(r => (
                <a key={r.name} className="link-item" href={r.url} target="_blank" rel="noopener noreferrer">
                  <span className="link-badge">{r.badge}</span><span><b>{r.name}</b><span>{r.desc}</span></span><span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>

          <section className="section" id="rules">
            <div className="section-head">
              <div><div className="section-kicker">08 / Al-Qaida</div><h2>AL-QAIDA AL-ASSASSIYA</h2><p className="section-note">Hada machi cours. Hada tahadi. Koul nhar khassou natija.</p></div>
              <span className="section-index">3 PRINCIPLES</span>
            </div>
            <div className="principles">
              {[
                'Hada machi cours. Hada tahadi. Koul nhar khassou natija.',
                'Ila ma kammalti-ch natija dyal nhar, ma tdouz-ch lli ba3dou.',
                "Ma kaynch 'gheda ndirha'. Kayn ghir 'salitha daba'.",
              ].map((p, i) => <div className="principle" key={i}><span className="pn">{String(i + 1).padStart(2, '0')}</span><p>{p}</p></div>)}
            </div>
            <div className="section-head" style={{ paddingTop: 8, marginBottom: 12 }}>
              <div><h2 style={{ fontSize: 19 }}>QAWANIN AL-TAHADI</h2></div><span className="section-index">5 RULES</span>
            </div>
            <div className="rules-wrap">
              {RULES.map((r, i) => <div className="rule" key={r}><span className="rn">{String(i + 1).padStart(2, '0')}</span><p>{r}</p></div>)}
            </div>
          </section>

          <section className="section" id="message">
            <div className="section-head">
              <div><div className="section-kicker">09 / Risala</div><h2>RISALA LIK NTA</h2></div>
              <span className="section-index">LIL-MOUBAR MIJ AL-JADID</span>
            </div>
            <div className="message-card">
              <p>Nta ma talafch. Nta jma3ti tajriba f e-commerce.</p>
              <p>Daba ghadir t3allam tsawb al-matajir, machi ghir tb3i fihom.</p>
              <p>Al-li kaybi3 khdma, kayrbeh ktaar man al-li kaybi3 montoj.</p>
              <p>Bda daba. Ma tsannach gheda. 90 yawm w ghadi tchouf farq.</p>
            </div>
          </section>

          <footer className="footer">
            <span className="mono">MOUDHAKIRA — BARNAMAJ TAHADI 90 YAWM</span>
            <span>L&apos;il-moubar mij al-jadid · Min sifr ila awal khadma — Bila hanan, Ghir khedma</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
