import type React from 'react'
import { profile } from '../data/portfolio'
import { Icon, btnPrimary, btnSecondary } from './ui'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pt-28 pb-16 sm:px-8 md:pt-36 md:pb-24">
      <FloatingShapes />
      <div className="relative mx-auto max-w-6xl text-center">
        <p style={{ animationDelay: '0ms' }} className="hero-in mx-auto inline-flex max-w-full items-center gap-2 rounded-2xl border sm:rounded-full border-line px-4 py-1.5 text-[13px] font-medium text-body">
          <span className="size-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
          <span>{profile.title}</span>
        </p>
        <h1 style={{ animationDelay: '120ms' }} className="hero-in mx-auto mt-7 max-w-4xl font-display text-[clamp(40px,7.2vw,84px)] leading-[1.02] font-semibold tracking-[-0.035em] text-ink">
          {profile.heroHeading}
        </h1>
        <p style={{ animationDelay: '240ms' }} className="hero-in mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-body md:text-lg">
          {profile.heroText}
        </p>
        <div style={{ animationDelay: '360ms' }} className="hero-in mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#work" className={btnPrimary}>
            View My Work
            <Icon name="down" />
          </a>
          <a href="#contact" className={btnSecondary}>
            Contact Me
          </a>
        </div>
      </div>

      <figure style={{ animationDelay: '500ms' }} className="hero-in relative mx-auto mt-14 max-w-5xl md:mt-20">
        <div className="float overflow-hidden rounded-[28px] border border-line bg-mist" style={{ ['--float' as string]: '-6px', ['--dur' as string]: '8s' }}>
          <BounceVisual />
        </div>
        <figcaption className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[13px] text-muted">
          <span>Squash &amp; stretch</span>
          <span aria-hidden="true">·</span>
          <span>Ease in / ease out</span>
          <span aria-hidden="true">·</span>
          <span>Keyframed in a timeline</span>
        </figcaption>
      </figure>
    </section>
  )
}

/** Soft keyframe-style shapes drifting behind the hero text. */
function FloatingShapes() {
  const v = (vars: Record<string, string>) => vars as React.CSSProperties
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* keyframe diamond, top left */}
      <div className="float absolute top-[22%] left-[7%] hidden sm:block" style={v({ '--dur': '7s', '--float': '-14px' })}>
        <div className="size-5 rotate-45 rounded-[3px] bg-ink/10" />
      </div>
      {/* ring, top right */}
      <div className="float absolute top-[16%] right-[8%]" style={v({ '--dur': '9s', '--delay': '-2s', '--float': '-18px' })}>
        <div className="size-14 rounded-full border border-[#dedede] md:size-20" />
      </div>
      {/* small dot, left middle */}
      <div className="float absolute top-[48%] left-[14%] hidden md:block" style={v({ '--dur': '5s', '--delay': '-1s', '--float': '-10px' })}>
        <div className="size-2.5 rounded-full bg-ink/20" />
      </div>
      {/* outlined diamond, right middle */}
      <div className="float absolute top-[46%] right-[15%] hidden md:block" style={v({ '--dur': '8s', '--delay': '-3s', '--float': '-12px' })}>
        <div className="spin-slow size-6" style={v({ '--dur': '40s' })}>
          <div className="size-6 rotate-45 rounded-[4px] border border-ink/20" />
        </div>
      </div>
      {/* plus, bottom left */}
      <div className="float absolute top-[8%] left-[38%] hidden lg:block" style={v({ '--dur': '10s', '--delay': '-4s', '--float': '-8px' })}>
        <svg viewBox="0 0 16 16" className="size-4 text-ink/20"><path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </div>
    </div>
  )
}

/** Minimal animation-principles visual: a keyed bouncing ball, its spacing chart and curve. */
function BounceVisual() {
  // ease-in spacing for the onion-skin frames (top → ground)
  const ghosts = [62, 68, 84, 110, 146, 190]
  const ticks = Array.from({ length: 41 }, (_, i) => 100 + i * 20)
  // bounce height curve for the graph panel
  const curve = Array.from({ length: 61 }, (_, i) => {
    const t = i / 60
    const x = 660 + t * 240
    const y = 70 + Math.abs(Math.cos(t * Math.PI * 2)) * -1 * 120 + 120 + 30
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }).join(' ')

  // The moving parts sit in their own HTML layers over the static SVG, positioned in
  // viewBox units (1000 × 330) as percentages. Transforms on HTML layers run on the
  // GPU; the same transforms on SVG children make the browser redraw the whole
  // drawing every frame, which stutters on slower machines.
  const at = (x: number, y: number, w: number, h: number): React.CSSProperties => ({
    left: `${x / 10}%`,
    top: `${(y / 330) * 100}%`,
    width: `${w / 10}%`,
    height: `${(h / 330) * 100}%`,
  })

  return (
    <div className="relative">
    <svg
      viewBox="0 0 1000 330"
      role="img"
      aria-label="Animated bouncing ball showing squash and stretch, its spacing chart, and a keyframe timeline"
      className="block h-auto w-full"
    >
      {/* spacing chart (onion skins) */}
      <g fill="none" stroke="#111">
        {ghosts.map((y, i) => (
          <circle key={y} cx="300" cy={y} r="26" strokeOpacity={0.08 + i * 0.05} strokeWidth="1.5" />
        ))}
      </g>
      <line x1="250" y1="34" x2="250" y2="218" stroke="#d4d4d4" strokeWidth="1" />
      {ghosts.map((y) => (
        <line key={`t${y}`} x1="244" y1={y} x2="256" y2={y} stroke="#9a9a9a" strokeWidth="1.5" />
      ))}

      {/* ground */}
      <line x1="160" y1="240" x2="840" y2="240" stroke="#dcdcdc" strokeWidth="1.5" />

      {/* graph editor curve */}
      <g>
        <line x1="660" y1="40" x2="660" y2="220" stroke="#d4d4d4" />
        <path d={curve} fill="none" stroke="#111" strokeWidth="2" />
        {[660, 720, 780, 840, 900].map((x, i) => (
          <circle key={x} cx={x} cy={i % 2 ? 220 : 100} r="4.5" fill="#fff" stroke="#111" strokeWidth="2" />
        ))}
      </g>

      {/* timeline */}
      <rect x="80" y="268" width="840" height="40" rx="12" fill="#fff" stroke="#eaeaea" />
      {ticks.map((x, i) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1={i % 5 ? 284 : 279}
          y2="292"
          stroke={i % 5 ? '#e2e2e2' : '#bdbdbd'}
          strokeWidth="1.2"
        />
      ))}
      {[100, 300, 500, 700, 900].map((x) => (
        <rect key={`k${x}`} x={x - 6} y={282} width="12" height="12" rx="2" transform={`rotate(45 ${x} 288)`} fill="#111" />
      ))}
    </svg>

      {/* shadow (ellipse at 500,242, 68 × 10) */}
      <div aria-hidden="true" className="ball-shadow absolute rounded-[50%] bg-[#111]" style={at(466, 237, 68, 10)} />

      {/* the ball (circle at 500,62, r 28) */}
      <div aria-hidden="true" className="ball-y absolute" style={at(472, 34, 56, 56)}>
        <svg viewBox="0 0 56 56" className="ball-squash block h-full w-full">
          <circle cx="28" cy="28" r="28" fill="#111" />
          <circle cx="18" cy="18" r="7" fill="#fff" fillOpacity="0.18" />
        </svg>
      </div>

      {/* playhead (line x 100, y 262–314; knob r 4), travels 800 units = 100 × its width */}
      <div aria-hidden="true" className="playhead absolute" style={at(96, 258, 8, 56)}>
        <svg viewBox="0 0 8 56" className="block h-full w-full">
          <line x1="4" y1="4" x2="4" y2="56" stroke="#111" strokeWidth="2" />
          <circle cx="4" cy="4" r="4" fill="#111" />
        </svg>
      </div>
    </div>
  )
}
