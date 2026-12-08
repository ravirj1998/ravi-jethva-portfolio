import { useState } from 'react'
import { contact, education, experience, profile, projects, skills } from '../data/portfolio'
import { asset } from '../lib/media'
import { CountText } from '../lib/CountUp'
import { Reveal } from '../lib/Reveal'
import { ScreenshotGrid, useShape } from './media'
import { Icon, PendingButton, Placeholder, Section } from './ui'

/* ───────────── About ───────────── */

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Gameplay you can feel, motion that tells you what happened." tone="mist">
      <div className="grid items-start gap-10 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5 md:self-center">
          <div className="float mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-[28px] border border-line bg-white" style={{ ['--float' as string]: '-8px', ['--dur' as string]: '9s' }}>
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
            motion. I began at <span className="text-ink">Qtonz Infosoft PVT. LTD.</span> (Dec 2019 – May 2022),
            where I spent 2 years as a Unity animator and FX/VFX artist. At{' '}
            <span className="text-ink">ARTH-i SOFT PVT. LTD.</span> I’ve spent 2.5 years as a Unity animator and
            FX/VFX artist, and 1 year as a Unity developer.
          </p>
          <p>
            My animation work covers 2D and 3D — characters, UI and gameplay moments — along with FX and VFX that add
            feedback and polish. I’ve worked on published mobile games and apps, including the five Google Play titles featured
            below.
          </p>
          <p>
            What I care about most is the gameplay experience itself: how a button answers a tap, how a character
            reacts, and how an effect makes a moment feel rewarding.
          </p>
          <dl className="group overflow-hidden rounded-2xl border border-line bg-white px-5 py-5 transition duration-300 hover:bg-mist">
            <dt className="sr-only">Total years of experience</dt>
            <dd className="font-display text-3xl font-semibold tracking-tight text-ink transition duration-300 group-hover:-translate-y-0.5">
              <CountText text="5+ years" />
            </dd>
            <dd className="mt-1 text-sm text-muted">Total years of experience</dd>
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}

/* ───────────── Screenshot gallery ───────────── */

export function Gallery() {
  const [active, setActive] = useState(projects[0].id)
  const p = projects.find((x) => x.id === active)!
  // Tall phone screenshots would fill the screen at full width; keep them medium-sized.
  const portrait = useShape(p.screenshots[0]?.src ? asset(p.screenshots[0].src) : '') === 'portrait'
  return (
    <Section
      id="gallery"
      eyebrow="Screenshots"
      title="In-game, uncropped."
      intro="A separate gallery for each game and app. Tap any screenshot to view it full size."
      tone="mist"
    >
      <div role="tablist" aria-label="Choose a game or app" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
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
      <div role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} key={p.id} className={`animate-[fadein_.3s_ease] ${portrait ? 'mx-auto max-w-3xl' : ''}`}>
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
      <div className="space-y-6">
        {experience.map((job, i) => (
          <Reveal
            key={job.company}
            delay={i * 80}
            className="grid gap-8 rounded-[28px] border border-line bg-white p-6 sm:p-10 md:grid-cols-12"
          >
            <div className="md:col-span-4">
              <p className="text-sm text-muted">Company</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{job.company}</h3>
            </div>
            <ol className="relative space-y-8 border-l border-line pl-7 md:col-span-8">
              {job.roles.map((r) => (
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
        ))}
      </div>
    </Section>
  )
}

/* ───────────── Education ───────────── */

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Computer applications, bachelor’s to master’s.">
      <ol className="border-t border-ink">
        {education.map((e, i) => (
          <Reveal
            as="li"
            key={e.degree}
            delay={i * 80}
            className="grid gap-x-8 gap-y-2 border-b border-line py-7 sm:grid-cols-12 sm:items-baseline"
          >
            <p className="text-sm text-muted sm:col-span-3">{e.year}</p>
            <div className="sm:col-span-6">
              <h3 className="font-display text-xl font-semibold text-ink">
                {e.degree}
                <span className="ml-2 font-sans text-base font-normal text-body">{e.name}</span>
              </h3>
              <p className="mt-1 text-body">{e.institution}</p>
            </div>
            <div className="sm:col-span-3 sm:text-right">
              <p className="font-display text-lg font-semibold text-ink">{e.score}</p>
              {e.note && <p className="text-sm text-muted">{e.note}</p>}
            </div>
          </Reveal>
        ))}
      </ol>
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
          {contact.whatsapp ? (
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact me on WhatsApp"
              className={`${light} bg-white text-ink hover:bg-white/90`}
            >
              <Icon name="chat" />
              Contact Me
            </a>
          ) : (
            <PendingButton label="Contact Me" hint="Add your WhatsApp number in src/data/portfolio.ts" />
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
              <a href={`mailto:${contact.email}`} className="text-white hover:underline hover:underline-offset-4">
                {contact.email}
              </a>{' '}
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
