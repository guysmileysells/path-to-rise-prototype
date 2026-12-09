import { useLayoutEffect, useRef } from 'react'
import { Disclosure } from './InlineExpansion'
import { getRoadmapForDay } from './dayRoadmap'
import './whatToExpect.css'

export function WhatToExpect({ onHome, onSupport }: { onHome: () => void; onSupport: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const counts = getRoadmapForDay(1)!.expectedWins
  useLayoutEffect(() => {
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [])
  return <section className="stack what-to-expect" aria-labelledby="expect-title">
    <header>
      <h1 id="expect-title" ref={heading} tabIndex={-1}>What to Expect on Your Path to Rise</h1>
      <p className="muted">The Good, the Bad, and the Ugly of the 28-Day Nervous System Reset</p>
    </header>

    <article className="expect-before" aria-labelledby="expect-before-title">
      <h2 id="expect-before-title">Before You Begin</h2>
      <p>A typical day has <strong>{counts.total} checklist practices</strong>: {counts.morning} morning-routine actions, {counts.daily} daily activities and {counts.evening} evening-routine actions. Some fit into things you already do, such as brushing your teeth. The checklist puts them in wake-to-bedtime order.</p>
      <p><strong>Time varies by day and practice.</strong> Day 1 includes a 15-minute walk plus 5 minutes of stretching, 5 minutes of silent breathing and a 10-minute reset. Those timed parts alone total {15 + 5 + 5 + 10} minutes, before writing, conversation and routine actions.</p>
      <p>Later movement sessions can be longer: Day 28 specifies 15 minutes of activation, a 20-minute walk and 10 minutes of stretching. Writing and several routine actions have no set duration. Read each task’s What / When / How before planning your time; there is no single fixed daily total.</p>
      <p><strong>Work with your shifts.</strong> “Morning” means after you wake up—even if that’s 4 p.m. Fit other practices around a suitable break and when you wind down. Follow any sequence inside a practice, and never practice during driving or safety-critical work.</p>
      <p><strong>Optional:</strong> extra end-of-day reflection, Feeling Stuck?, RESET, Toolbox and Real-Time Support are there when useful. They do not add required checklist tasks or automatically complete a program day.</p>
    </article>

    <Disclosure className="expect-section">
      <summary><h2>🟢 The Good — Small shifts you might notice</h2></summary>
      <div className="expect-content">
        <p>You might notice tension in your shoulders sooner, ask for a few minutes to decompress after shift, or make time for something you used to enjoy.</p>
        <p>Everyone’s experience will be different. You may notice small changes, uneven changes, or nothing clear yet. There is no promised result or deadline for feeling better.</p>
        <p>Judge progress by what you notice and do differently in everyday life—not just the number of boxes you tick.</p>
      </div>
    </Disclosure>

    <Disclosure className="expect-section">
      <summary><h2>🟠 The Bad — When the plan meets real life</h2></summary>
      <div className="expect-content">
        <p>Overtime, rough calls, poor sleep and family demands can disrupt the plan. Some practices may feel awkward. A demanding day is not a personal failure.</p>
        <p>Choose something smaller if that fits: write one honest sentence or use one short Toolbox practice. You can also stop and return later.</p>
        <p><strong>After a missed day:</strong> open Today and tap Start Day or Continue Day on Your path. The app opens your first unfinished day, using the progress saved in this browser. Open Today’s Tasks and return to an unticked task. It does not reset your progress or move you ahead because a calendar day passed.</p>
        <p><strong>Does a shortened practice count?</strong> Only tapping Mark as Done on that program task adds a completion tick. If you choose to mark a shortened version done, the app records a full tick; it does not check duration and has no partial credit. Use Undo if you want to leave it unfinished.</p>
        <p>Writing one sentence or finishing a standalone Toolbox practice does not automatically tick a program task. Unticked tasks stay available, and the day remains incomplete until all {counts.total} required tasks are marked done. You can leave it unfinished without losing the tasks you already completed.</p>
      </div>
    </Disclosure>

    <Disclosure className="expect-section">
      <summary><h2>🔴 The Ugly — When something hits closer to home</h2></summary>
      <div className="expect-content">
        <p>You may notice how often you say “I’m fine,” how hard it feels to ask for help, or how much of your identity is tied to being the dependable one.</p>
        <p><strong>You can skip a question, stop a practice, or come back later.</strong> You never have to describe a call or revisit a memory to take part.</p>
        <p>If distress feels overwhelming or lingers, pause and reach out to someone you trust, peer support, or a qualified health professional. You do not need to push through distress to finish this program.</p>
        <button className="secondary" type="button" onClick={onSupport}>Connect With Support</button>
      </div>
    </Disclosure>

    <Disclosure className="expect-section">
      <summary><h2>🧭 How the Four Weeks Unfold</h2></summary>
      <div className="expect-content">
        <p><strong>Week 1 · Stabilize</strong><br />Find practical ways to settle after demanding moments and build a routine that fits your shifts.</p>
        <p><strong>Week 2 · Awareness &amp; Honesty</strong><br />Notice how stress shows up and what you need when it builds.</p>
        <p><strong>Week 3 · Acceptance &amp; Letting Go</strong><br />Focus on what you can influence and make room for what’s still unresolved.</p>
        <p><strong>Week 4 · Identity &amp; Purpose</strong><br />Reconnect with what matters beyond the uniform and choose what to carry forward.</p>
        <p>By Day 28, choose one thing that helped you and decide when you’ll use it again in your everyday life.</p>
      </div>
    </Disclosure>

    <button className="secondary" type="button" onClick={onHome}>Back to Home</button>
  </section>
}
