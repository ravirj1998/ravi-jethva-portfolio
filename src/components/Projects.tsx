import { useState } from 'react'
import { projects, type Project, type Video } from '../data/portfolio'
import { asset } from '../lib/media'
import { CountText, CountUp } from '../lib/CountUp'
import { Reveal } from '../lib/Reveal'
import { ScreenshotGrid, VideoCard, VideoPlayer, useShape } from './media'
import { CloseButton, Icon, Modal, Placeholder, PlayRating, PlayStoreButton, Section, btnPrimary } from './ui'

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <Section
      id="work"
      eyebrow="Selected projects"
      title="Published mobile games and apps I’ve worked on."
      intro="Five titles live on Google Play. Open a project for its screenshots and store page."
    >
      <div className="space-y-20 md:space-y-28">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} project={p} flip={i % 2 === 1} onOpen={() => setOpen(p)} />
        ))}
      </div>
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </Section>
  )
}

function Cover({ project, size = 'md' }: { project: Project; size?: 'md' | 'lg' }) {
  const dim = size === 'lg' ? 'size-20 md:size-24' : 'size-16 md:size-20'
  return (
    <div className={`${dim} shrink-0 overflow-hidden rounded-[22%] border border-line bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]`}>
      {project.cover ? (
        <img
          src={asset(project.cover)}
          alt={`${project.title} app icon`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      ) : (
        <Placeholder label="Cover" icon="image" compact />
      )}
    </div>
  )
}

/** Phone-shaped screenshot frame used in the project rows. */
function PhoneShot({ src, caption, path }: { src: string; caption: string; path: string }) {
  return (
    <div
      className={`w-full overflow-hidden rounded-[18px] border border-line bg-white p-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] md:rounded-[24px] md:p-1.5 ${
        src ? '' : 'aspect-[9/19]'
      }`}
    >
      <div className="h-full overflow-hidden rounded-[14px] md:rounded-[19px]">
        {src ? (
          <img
            src={asset(src)}
            alt={caption}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="block h-auto w-full"
          />
        ) : (
          <Placeholder label="Screenshot" path={path} compact />
        )}
      </div>
    </div>
  )
}

/** Preview for landscape screenshots: one large frame and two smaller ones. */
function LandscapePreview({ project: p }: { project: Project }) {
  const [a, b, c] = p.screenshots
  const frame = (s: (typeof p.screenshots)[number] | undefined, cls = '') =>
    s ? (
      <div className={`overflow-hidden rounded-xl border border-line bg-white p-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.14)] ${cls}`}>
        <img src={asset(s.src)} alt={s.caption} loading="lazy" referrerPolicy="no-referrer" className="block h-auto w-full rounded-lg" />
      </div>
    ) : null
  return (
    <div className="mx-auto max-w-xl">
      <div className="float" style={{ ['--float' as string]: '-8px', ['--dur' as string]: '7s' }}>
        {frame(a, 'transition duration-500 group-hover:-translate-y-1')}
      </div>
      {(b || c) && (
        <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4">
          <div className="float" style={{ ['--float' as string]: '-6px', ['--dur' as string]: '6s', ['--delay' as string]: '-1.5s' }}>{frame(b)}</div>
          <div className="float" style={{ ['--float' as string]: '-6px', ['--dur' as string]: '6.5s', ['--delay' as string]: '-3s' }}>{frame(c)}</div>
        </div>
      )}
    </div>
  )
}

function ProjectRow({ project: p, flip, onOpen }: { project: Project; flip: boolean; onOpen: () => void }) {
  const preview = p.screenshots.slice(0, 3)
  const firstShape = useShape(preview[0]?.src ? asset(preview[0].src) : '')
  const landscape = preview[0]?.orientation === 'landscape' || (preview[0]?.orientation === 'auto' && firstShape === 'landscape')
  return (
    <Reveal as="article" className="grid items-center gap-12 md:grid-cols-12">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${p.title} project details`}
        className={`group relative rounded-[28px] border border-line bg-mist px-6 pt-10 pb-8 transition hover:border-[#d6d6d6] sm:px-10 md:col-span-7 ${
          flip ? 'md:order-2' : ''
        }`}
      >
        {landscape ? (
          <LandscapePreview project={p} />
        ) : (
          <div className="mx-auto grid max-w-md grid-cols-3 items-end gap-3 sm:gap-4">
            {preview.map((s, i) => (
              <div
                key={i}
                className={`transition duration-500 ${i === 1 ? '-translate-y-4 group-hover:-translate-y-6' : 'group-hover:-translate-y-1'}`}
              >
                <div
                  className="float"
                  style={{ ['--float' as string]: '-8px', ['--dur' as string]: `${6 + i}s`, ['--delay' as string]: `${-i * 1.3}s` }}
                >
                  <PhoneShot src={s.src} caption={s.caption} path={s.suggestedPath} />
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="float absolute -bottom-6 left-6 sm:left-10" style={{ ['--float' as string]: '-5px', ['--dur' as string]: '5s' }}>
          <Cover project={p} />
        </div>
      </button>

      <div className={`md:col-span-5 ${flip ? 'md:order-1' : ''}`}>
        <p className="text-sm text-muted">
          Project {p.number} · {p.genre}
        </p>
        <h3 className="mt-2 font-display text-[28px] leading-[1.1] font-semibold tracking-[-0.02em] text-ink md:text-[34px]">
          {p.title}
        </h3>
        {p.rating && <PlayRating rating={p.rating} className="mt-3" />}
        <p className="mt-4 text-body">{p.description}</p>
        <ul className="stagger mt-5 flex flex-wrap gap-2" aria-label="Showcase highlights">
          {p.highlights.map((h, i) => (
            <li key={h} style={{ ['--i' as string]: i }} className="rounded-full border border-line px-3 py-1 text-[13px] text-body">
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onOpen} className={`${btnPrimary} min-h-12`}>
            View Project
          </button>
          <PlayStoreButton href={p.playStoreUrl} label={p.title} />
        </div>
      </div>
    </Reveal>
  )
}

function Contributions({ items }: { items: string[] }) {
  if (items.length)
    return (
      <ul className="space-y-2">
        {items.map((c) => (
          <li key={c} className="flex gap-3 text-body">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
            {c}
          </li>
        ))}
      </ul>
    )
  return (
    <p className="rounded-xl border border-dashed border-[#d4d4d4] px-4 py-3 text-sm text-muted">
      Placeholder — add your specific contributions to this project in{' '}
      <code className="text-ink">src/data/portfolio.ts</code> (<code>contributions</code>).
    </p>
  )
}

function ProjectModal({ project: p, onClose }: { project: Project | null; onClose: () => void }) {
  const [video, setVideo] = useState<Video | null>(null)
  return (
    <>
      <Modal open={p !== null && video === null} onClose={onClose} label={p?.title ?? 'Project'}>
        {p && (
          <article className="mx-auto max-h-[calc(100dvh-24px)] max-w-5xl overflow-y-auto rounded-[28px] bg-white shadow-2xl sm:max-h-[calc(100dvh-48px)]">
            <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-white/90 px-5 py-4 backdrop-blur sm:px-8">
              <div className="flex min-w-0 items-center gap-4">
                <div className="hidden sm:block">
                  <Cover project={p} />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] text-muted">Project {p.number}</p>
                  <h3 className="truncate font-display text-xl font-semibold text-ink sm:text-2xl">{p.title}</h3>
                </div>
              </div>
              <CloseButton onClick={onClose} />
            </header>

            <div className="space-y-12 px-5 py-8 sm:px-8 sm:py-10">
              <div className="grid gap-8 md:grid-cols-5">
                <div className="md:col-span-3">
                  <p className="text-[17px] text-body">{p.description}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-muted">Genre</dt>
                      <dd className="mt-1 text-ink">{p.genre}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Publisher (Google Play)</dt>
                      <dd className="mt-1 text-ink">{p.publisher}</dd>
                    </div>
                    {p.rating && (
                      <>
                        <div>
                          <dt className="text-muted">Google Play rating</dt>
                          <dd className="mt-1 inline-flex items-center gap-1 text-ink">
                            <Icon name="star" className="size-4" />
                            <CountUp value={p.rating.stars} decimals={1} />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-muted">Downloads</dt>
                          <dd className="mt-1 text-ink">
                            <CountText text={p.rating.downloads} />
                          </dd>
                        </div>
                      </>
                    )}
                  </dl>
                  {p.rating && <p className="mt-3 text-xs text-muted">Google Play figures as of {p.rating.asOf}.</p>}
                  <div className="mt-7">
                    <PlayStoreButton href={p.playStoreUrl} label={p.title} dark />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h4 className="mb-3 font-medium text-ink">My contributions</h4>
                  <Contributions items={p.contributions} />
                  <h4 className="mt-6 mb-3 font-medium text-ink">Showcase</h4>
                  <ul className="flex flex-wrap gap-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="rounded-full bg-mist px-3 py-1 text-[13px] text-body">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {p.videos.length > 0 && (
                <div>
                  <h4 className="mb-4 font-display text-lg font-semibold text-ink">Gameplay video</h4>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {p.videos.map((v) => (
                      <VideoCard key={v.title} video={v} onPlay={() => setVideo(v)} />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="mb-4 font-display text-lg font-semibold text-ink">Screenshots</h4>
                <ScreenshotGrid shots={p.screenshots} title={p.title} />
              </div>
            </div>
          </article>
        )}
      </Modal>
      <VideoPlayer video={video} onClose={() => setVideo(null)} />
    </>
  )
}
