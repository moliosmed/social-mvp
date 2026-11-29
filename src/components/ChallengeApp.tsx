'use client'

import { useEffect, useRef, useState } from 'react'

import { getChallengeContent } from '@/components/challenge-content'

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

export default function ChallengeApp({ lang }: { lang: string }) {
  const c = getChallengeContent(lang)
  const steps = c.routine.steps.map(s => ({ min: Number(s[0]), label: String(s[1]), detail: String(s[2]) }))
  const phases = c.khatta.phases.map(p => ({ range: p[0], name: p[1], detail: p[2], tag: p[3] }))
  const tools = c.tools.items.map(t => ({ badge: t[0], name: t[1], desc: t[2], url: t[3] }))
  const resources = c.resources.items.map(r => ({ badge: r[0], name: r[1], desc: r[2], url: r[3] }))

  const [done, setDone] = useState<Set<number>>(() => new Set())
  const [routine, setRoutine] = useState<boolean[]>(() => steps.map(() => false))
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [timerStep, setTimerStep] = useState(0)
  const [timerLeft, setTimerLeft] = useState(steps[0].min * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [active, setActive] = useState('progress')

  const leftRef = useRef(steps[0].min * 60)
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
      if (s && typeof s === 'object' && 'date' in s && s.date === todayKey() && 'done' in s && Array.isArray(s.done) && s.done.length === steps.length) {
        setRoutine(s.done as boolean[])
      }
      const t = localStorage.getItem(THEME_KEY)
      if (t === 'light' || t === 'dark') setTheme(t)
    } catch { /* ignore corrupt local state */ }
  }, [])

  useEffect(() => {
    const nodes = c.nav.map(([id]) => document.getElementById(id)).filter((n): n is HTMLElement => !!n)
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
    if (!window.confirm(c.resetConfirm)) return
    updateDone(new Set())
    updateRoutine(steps.map(() => false))
    stopTimer(); setLeft(steps[0].min * 60); setTimerStep(0); stepRef.current = 0
  }

  function setLeft(v: number) { leftRef.current = v; setTimerLeft(v) }
  function stopTimer() { if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null } setIsRunning(false) }
  function selectStep(i: number) {
    stopTimer(); setTimerStep(i); stepRef.current = i; setLeft(steps[i].min * 60)
  }
  function finishStep() {
    stopTimer(); beep()
    const r = [...routineRef.current]
    r[stepRef.current] = true
    updateRoutine(r)
    let next = -1
    for (let k = 1; k <= steps.length; k++) { const i = (stepRef.current + k) % steps.length; if (!r[i]) { next = i; break } }
    const idx = next >= 0 ? next : stepRef.current
    setTimerStep(idx); stepRef.current = idx; setLeft(steps[idx].min * 60)
  }
  function tick() { const v = leftRef.current - 1; if (v <= 0) finishStep(); else setLeft(v) }
  useEffect(() => {
    if (!isRunning) return
    tickRef.current = setInterval(tick, 1000)
    return () => { if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null } }
  }, [isRunning])
  function toggleTimer() {
    if (isRunning) { stopTimer(); return }
    if (leftRef.current <= 0) setLeft(steps[stepRef.current].min * 60)
    setIsRunning(true)
  }
  function resetTimer() { stopTimer(); setLeft(steps[stepRef.current].min * 60) }

  const weeks = Array.from({ length: 13 }, (_, i) => ({ num: i + 1, start: i * 7 + 1, count: i === 12 ? 6 : 7 }))

  return (
    <div className="challenge-app" data-theme={theme} dir="ltr" id="top">
      <div className="app">

        <aside className="sidebar">
          <a className="brand" href="#top" aria-label="90 days — home">
            <span className="brand-mark" aria-hidden="true">90<span style={{ fontSize: 9 }}>YM</span></span>
            <span className="brand-name">90 YAWM KAMLA<span className="brand-sub">Barnamaj Tahadi</span></span>
          </a>
          <div>
            <div className="side-label">{c.days.week}</div>
            <nav className="nav" aria-label="Challenge sections">
              {c.nav.map(([id, label], i) => (
                <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
                  <span className="nav-num">{String(i + 1).padStart(2, '0')}</span>{label}
                </a>
              ))}
            </nav>
          </div>
          <div className="side-bottom">
            <div className="side-mini">
              <div className="side-mini-top"><span>{c.days.day}</span><strong>{done.size} / 90</strong></div>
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
            <div className="eyebrow">{c.eyebrow}</div>
            <h1>{c.title}</h1>
            <p className="tagline">{c.tagline}</p>
            <div className="stats-strip" aria-label="Program numbers">
              <div className="stat-chip"><b>90</b><span>{c.chips[0]}</span></div>
              <div className="stat-chip"><b>3</b><span>{c.chips[1]}</span></div>
              <div className="stat-chip"><b>1</b><span>{c.chips[2]}</span></div>
              <div className="stat-chip"><b>0</b><span>{c.chips[3]}</span></div>
            </div>
          </header>

          <section className="section" id="progress">
            <div className="section-head">
              <div>
                <div className="section-kicker">{c.progress.kicker}</div>
                <h2>{c.progress.title}</h2>
                <p className="section-note">{c.progress.note}</p>
              </div>
              <span className="section-index">{c.progress.saved}</span>
            </div>
            <div className="progress-card">
              <div className="donut-wrap" role="img" aria-label="Progress percentage">
                <svg viewBox="0 0 160 160" aria-hidden="true">
                  <circle className="donut-track" cx="80" cy="80" r="66" />
                  <circle className="donut-fill" cx="80" cy="80" r="66" strokeDasharray={`${(CIRC * pct / 100).toFixed(2)} ${CIRC.toFixed(2)}`} />
                </svg>
                <div className="donut-center"><strong>{pct}%</strong><span>{c.days.done}</span></div>
              </div>
              <div>
                <div className="progress-stats">
                  <div className="pstat accent"><div className="k">{c.progress.completed}</div><div className="v">{done.size}<small> / 90</small></div></div>
                  <div className="pstat"><div className="k">{c.progress.left}</div><div className="v">{90 - done.size}</div></div>
                  <div className="pstat"><div className="k">{c.progress.phase}</div><div className="v" style={{ fontSize: 14, lineHeight: 1.5 }}>{cd <= 90 ? phases[phaseOf(cd)].range : c.progress.doneAll}</div></div>
                </div>
                <div className="strip-head"><span>{c.progress.strip}</span><b>DAY {nextLabel} → 90</b></div>
                <div className="strip" aria-hidden="true">
                  {Array.from({ length: 90 }, (_, i) => <i key={i} className={i + 1 < cd ? (done.has(i + 1) ? 'done' : '') : (i + 1 === cd ? 'current' : '')} />)}
                </div>
                <div className="progress-actions">
                  <button className="btn btn-primary" type="button" disabled={cd > 90} onClick={() => { if (cd <= 90) updateDone(new Set([...done, cd])) }}>
                    {cd > 90 ? c.progress.allDone : c.progress.complete}<span className="kbd">{nextLabel}</span>
                  </button>
                  <button className="btn" type="button" onClick={() => document.getElementById('days')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{c.progress.seeList}</button>
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="khatta">
            <div className="section-head">
              <div>
                <div className="section-kicker">{c.khatta.kicker}</div>
                <h2>{c.khatta.title}</h2>
                <p className="section-note">{c.khatta.note}</p>
              </div>
              <span className="section-index">{c.khatta.index}</span>
            </div>
            <div className="phase-list">
              {phases.map((p, i) => (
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
                <div className="section-kicker">{c.week1.kicker}</div>
                <h2>{c.week1.title}</h2>
                <p className="section-note">{c.week1.note}</p>
              </div>
              <span className="section-index">{c.week1.index}</span>
            </div>
            <div className="week1-goal"><span className="k">{c.week1.goalKey}</span><strong>{c.week1.goal}</strong></div>
            <div>
              {c.week1.days.map(w => {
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
                        {done.has(d) ? c.week1.doneBtn : c.week1.doBtn}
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
                <div className="section-kicker">{c.days.kicker}</div>
                <h2>{c.days.title}</h2>
                <p className="section-note">{c.days.note}</p>
              </div>
              <span className="section-index">{done.size} / 90</span>
            </div>
            <div className="weeks-wrap">
              {weeks.map(w => (
                <div className="week-row" key={w.num}>
                  <div className="week-meta"><b>{w.num <= 12 ? c.days.week + ' ' + w.num : c.days.final}</b><span>{c.days.day} {w.start} → {w.start + w.count - 1}</span></div>
                  <div className="days-row">
                    {Array.from({ length: 7 }, (_, k) => {
                      const d = w.start + k
                      if (k >= w.count) return <span className="day empty" key={d} aria-hidden="true" />
                      return (
                        <button key={d} type="button" className={'day' + (done.has(d) ? ' done' : '') + (d === cd ? ' current' : '')}
                          aria-label={`${c.days.day} ${d}`} aria-pressed={done.has(d)} onClick={() => toggleDay(d)}>
                          <span className="n">{d}</span><span className="tick">✓</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
              <div className="legend">
                <span><i className="done" /> {c.days.done}</span><span><i className="now" /> {c.days.now}</span><span><i /> {c.days.todo}</span>
              </div>
            </div>
          </section>

          <section className="section" id="routine">
            <div className="section-head">
              <div>
                <div className="section-kicker">{c.routine.kicker}</div>
                <h2>{c.routine.title}</h2>
                <p className="section-note">{c.routine.note}</p>
              </div>
              <span className="section-index">{c.routine.index}</span>
            </div>
            <div className="routine-grid">
              <div className="routine-steps">
                {steps.map((s, i) => (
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
                <div className="timer-label">{c.routine.current}</div>
                <div className="timer-step">{steps[timerStep].label}</div>
                <div className="timer-display">{fmt(timerLeft)}</div>
                <div className="timer-track"><i style={{ width: (timerLeft / (steps[timerStep].min * 60) * 100).toFixed(2) + '%' }} /></div>
                <div className="timer-buttons">
                  <button className="btn btn-primary" type="button" onClick={toggleTimer}>{isRunning ? c.routine.pause : c.routine.start}</button>
                  <button className="btn" type="button" onClick={resetTimer}>{c.routine.zero}</button>
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="tools">
            <div className="section-head">
              <div><div className="section-kicker">{c.tools.kicker}</div><h2>{c.tools.title}</h2><p className="section-note">{c.tools.note}</p></div>
              <span className="section-index">{c.tools.index}</span>
            </div>
            <div className="link-grid">
              {tools.map(t => (
                <a key={t.name} className="link-item" href={t.url} target="_blank" rel="noopener noreferrer">
                  <span className="link-badge">{t.badge}</span><span><b>{t.name}</b><span>{t.desc}</span></span><span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>

          <section className="section" id="resources">
            <div className="section-head">
              <div><div className="section-kicker">{c.resources.kicker}</div><h2>{c.resources.title}</h2><p className="section-note">{c.resources.note}</p></div>
              <span className="section-index">{c.resources.index}</span>
            </div>
            <div className="link-grid">
              {resources.map(r => (
                <a key={r.name} className="link-item" href={r.url} target="_blank" rel="noopener noreferrer">
                  <span className="link-badge">{r.badge}</span><span><b>{r.name}</b><span>{r.desc}</span></span><span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>

          <section className="section" id="rules">
            <div className="section-head">
              <div><div className="section-kicker">{c.rules.kicker}</div><h2>{c.rules.title}</h2><p className="section-note">{c.rules.note}</p></div>
              <span className="section-index">{c.rules.index}</span>
            </div>
            <div className="principles">
              {c.rules.principles.map((p, i) => <div className="principle" key={i}><span className="pn">{String(i + 1).padStart(2, '0')}</span><p>{p}</p></div>)}
            </div>
            <div className="section-head" style={{ paddingTop: 8, marginBottom: 12 }}>
              <div><h2 style={{ fontSize: 19 }}>{c.rules.rulesTitle}</h2></div><span className="section-index">{c.rules.rulesIndex}</span>
            </div>
            <div className="rules-wrap">
              {c.rules.list.map((r, i) => <div className="rule" key={r}><span className="rn">{String(i + 1).padStart(2, '0')}</span><p>{r}</p></div>)}
            </div>
          </section>

          <section className="section" id="message">
            <div className="section-head">
              <div><div className="section-kicker">{c.message.kicker}</div><h2>{c.message.title}</h2></div>
              <span className="section-index">{c.message.index}</span>
            </div>
            <div className="message-card">
              {c.message.lines.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </section>

          <footer className="footer">
            <span className="mono">{c.footer.left}</span>
            <span>{c.footer.right}</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
