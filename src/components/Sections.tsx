import { useState } from 'react'
import { contact, experience, profile, projects, showreel, skills, socials, type Video } from '../data/portfolio'
import { asset } from '../lib/media'
import { CountText } from '../lib/CountUp'
import { Reveal } from '../lib/Reveal'
import { navLinks } from './Header'
import { ScreenshotGrid, VideoCard, VideoPlayer } from './media'
import { Icon, PendingButton, Placeholder, Section } from './ui'

/* ───────────── About ───────────── */

export function About() {
  const facts = [
    { k: '1 year', v: 'Unity development' },
    { k: '2.5 years', v: 'Unity animation & FX/VFX' },
    { k: `${projects.length}`, v: 'Published games on Google Play' },
  ]
  return (
    <Section id="about" eyebrow="About me" title="Gameplay you can feel, motion that tells you what happened." tone="mist">
      <div className="grid items-start gap-10 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <div className="float aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-white" style={{ ['--float' as string]: '-8px', ['--dur' as string]: '9s' }}>
            {profile.photo ? (
              <img src={asset(profile.photo)} alt={profile.name} className="h-full w-full object-cover" />
            ) : (
              <Placeholder label="Profile photo placeholder" path="images/profile/ravi-jethva.jpg" icon="person" />
            )}
          </div>
        </Reveal>
        <Reveal className="space-y-5 text-[17px] md:col-span-7" delay={80}>
          <p>
            I work in Unity on both sides of game production: building gameplay, and bringing it to life through
            motion. At <span className="text-ink">ARTH-i SOFT PVT. LTD.</span> I’ve spent 2.5 years as a Unity
            animator and FX/VFX artist, and 1 year as a Unity developer.
          </p>
          <p>
            My animation work covers 2D and 3D — characters, UI and gameplay moments — along with FX and VFX that add
            feedback and polish. I’ve worked on published mobile games, including the three Google Play titles featured
            below.
          </p>
          <p>
            What I care about most is the gameplay experience itself: how a button answers a tap, how a character
            reacts, and how an effect makes a moment feel rewarding.
          </p>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line pt-0 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.v} className="group bg-white px-5 py-5 transition duration-300 hover:bg-mist">
                <dt className="sr-only">{f.v}</dt>
                <dd className="font-display text-3xl font-semibold tracking-tight text-ink transition duration-300 group-hover:-translate-y-0.5">
                  <CountText text={f.k} />
                </dd>
                <dd className="mt-1 text-sm text-muted">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}

/* ───────────── Showreel ───────────── */

const reelFilters = ['All', 'Gameplay', '2D Animation', '3D Animation', 'FX / VFX', 'UI Animation'] as const

export function Showreel() {
  const [filter, setFilter] = useState<(typeof reelFilters)[number]>('All')
  const [playing, setPlaying] = useState<Video | null>(null)
  const list = filter === 'All' ? showreel : showreel.filter((v) => v.category === filter)
  return (
    <Section
      id="showreel"
      eyebrow="Video"
      title="Animation & Gameplay Showreel"
      intro="Unity gameplay, 2D and 3D animation, FX/VFX and game UI animation. Click any video to play it."
    >
      <div role="tablist" aria-label="Filter videos" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {reelFilters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`min-h-10 shrink-0 rounded-full px-4 text-sm transition ${
              filter === f ? 'bg-ink text-white' : 'border border-line text-body hover:border-ink'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:[&>*:first-child]:col-span-2 lg:[&>*:first-child]:row-span-2">
        {list.map((v) => (
          <VideoCard key={v.title} video={v} onPlay={() => setPlaying(v)} />
        ))}
      </div>
      <VideoPlayer video={playing} onClose={() => setPlaying(null)} />
    </Section>
  )
}

/* ───────────── Screenshot gallery ───────────── */

export function Gallery() {
  const [active, setActive] = useState(projects[0].id)
  const p = projects.find((x) => x.id === active)!
  return (
    <Section
      id="gallery"
      eyebrow="Screenshots"
      title="In-game, uncropped."
      intro="A separate gallery for each game. Tap any screenshot to view it full size."
      tone="mist"
    >
      <div role="tablist" aria-label="Choose a game" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        {projects.map((x) => (
          <button
            key={x.id}
            id={`tab-${x.id}`}
            type="button"
            role="tab"
            aria-selected={active === x.id}
            aria-controls={`panel-${x.id}`}
            onClick={() => setActive(x.id)}
            className={`min-h-10 shrink-0 rounded-full px-4 text-sm transition ${
              active === x.id ? 'bg-ink text-white' : 'border border-line bg-white text-body hover:border-ink'
            }`}
          >
            {x.title}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} key={p.id} className="animate-[fadein_.3s_ease]">
        <ScreenshotGrid shots={p.screenshots} title={p.title} />
      </div>
    </Section>
  )
}

/* ───────────── Skills ───────────── */

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills & expertise" title="Development, animation and effects — in one pipeline.">
      <div className="grid gap-10 md:grid-cols-3 md:gap-8">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 80} className="border-t border-ink pt-6">
            <h3 className="font-display text-xl font-semibold text-ink">{g.group}</h3>
            <ul className="stagger mt-5 space-y-3">
              {g.items.map((s, j) => (
                <li
                  key={s}
                  style={{ ['--i' as string]: j }}
                  className="group flex items-center justify-between border-b border-line pb-3 text-body transition-colors hover:text-ink"
                >
                  {s}
                  <span className="size-1.5 rounded-full bg-ink opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ───────────── Experience ───────────── */

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I’ve built and animated games." tone="mist">
      <Reveal className="grid gap-8 rounded-[28px] border border-line bg-white p-6 sm:p-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-sm text-muted">Company</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{experience.company}</h3>
        </div>
        <ol className="relative space-y-8 border-l border-line pl-7 md:col-span-8">
          {experience.roles.map((r) => (
            <li key={r.role} className="relative">
              <span className="absolute top-2 -left-[33px] size-[11px] rounded-full border-2 border-white bg-ink ring-1 ring-line" aria-hidden="true" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h4 className="font-display text-lg font-semibold text-ink">{r.role}</h4>
                <p className="text-sm whitespace-nowrap text-muted">
                  {r.dates ? `${r.dates} · ` : ''}
                  {r.duration}
                </p>
              </div>
              <p className="mt-2 text-body">{r.summary}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  )
}

/* ───────────── Contact ───────────── */

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable — the address is visible to copy by hand */
    }
  }
  const light =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition whitespace-nowrap'
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink px-5 py-24 text-white sm:px-8 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="float absolute top-[14%] left-[8%]" style={{ ['--float' as string]: '-16px', ['--dur' as string]: '9s' }}>
          <div className="size-24 rounded-full border border-white/10 md:size-36" />
        </div>
        <div className="float absolute right-[10%] bottom-[16%]" style={{ ['--float' as string]: '-12px', ['--dur' as string]: '7s', ['--delay' as string]: '-2s' }}>
          <div className="size-5 rotate-45 rounded-[3px] bg-white/10" />
        </div>
        <div className="float absolute top-[22%] right-[22%] hidden md:block" style={{ ['--float' as string]: '-8px', ['--dur' as string]: '5s', ['--delay' as string]: '-1s' }}>
          <div className="size-2.5 rounded-full bg-white/25" />
        </div>
      </div>
      <Reveal className="relative mx-auto max-w-4xl text-center">
        <p className="mb-4 text-sm font-medium text-white/60">Contact</p>
        <h2 id="contact-title" className="font-display text-[clamp(38px,6.4vw,72px)] leading-[1.03] font-semibold tracking-[-0.03em]">
          Let’s Create Something Amazing.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[17px] text-white/70">
          Have a game, an animation or an effect in mind? I’d love to hear about it.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {contact.email ? (
            <a href={`mailto:${contact.email}`} className={`${light} bg-white text-ink hover:bg-white/90`}>
              <Icon name="mail" />
              Contact Me
            </a>
          ) : (
            <PendingButton label="Contact Me" hint="Add your email in src/data/portfolio.ts" />
          )}
          {contact.linkedin ? (
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={`${light} border border-white/25 hover:border-white`}>
              LinkedIn <Icon name="arrow" className="size-3.5" />
            </a>
          ) : (
            <PendingButton label="LinkedIn" hint="Add your LinkedIn URL in src/data/portfolio.ts" />
          )}
          {contact.resume ? (
            <a href={asset(contact.resume)} download className={`${light} border border-white/25 hover:border-white`}>
              Download Resume <Icon name="down" />
            </a>
          ) : (
            <PendingButton label="Download Resume" hint="Put your PDF in public/resume and set contact.resume" />
          )}
        </div>

        <div className="mt-8 text-sm text-white/60">
          {contact.email ? (
            <p>
              <span className="text-white">{contact.email}</span>{' '}
              <button type="button" onClick={copy} className="ml-2 underline underline-offset-4 hover:text-white">
                {copied ? 'Copied' : 'Copy'}
              </button>
            </p>
          ) : (
            <p>Email: placeholder — add your address in src/data/portfolio.ts</p>
          )}
        </div>
      </Reveal>
    </section>
  )
}

/* ───────────── Footer ───────────── */

export function Footer() {
  return (
    <footer className="border-t border-line bg-white px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display font-semibold text-ink">{profile.name}</p>
          <p className="text-sm text-muted">{profile.shortTitle}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink">
              {l.label}
            </a>
          ))}
          {socials.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="text-ink hover:underline">
              {s.label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-muted">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
