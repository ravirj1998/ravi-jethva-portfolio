import { useState } from 'react'
import { projects, type Project, type Video } from '../data/portfolio'
import { asset } from '../lib/media'
import { Reveal } from '../lib/Reveal'
import { ScreenshotGrid, VideoCard, VideoPlayer } from './media'
import { CloseButton, Icon, Modal, Placeholder, Section, btnPrimary, btnSecondary } from './ui'

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <Section
      id="work"
      eyebrow="Selected projects"
      title="Published mobile games I’ve worked on."
      intro="Three titles live on the App Store. Open a project for its screenshots, gameplay video and App Store page."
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
        <img src={asset(project.cover)} alt={`${project.title} app icon`} className="h-full w-full object-cover" />
      ) : (
        <Placeholder label="Cover" icon="image" compact />
      )}
    </div>
  )
}

/** Phone-shaped screenshot frame used in the project rows. */
function PhoneShot({ src, caption, path }: { src: string; caption: string; path: string }) {
  return (
    <div className="aspect-[9/19] w-full overflow-hidden rounded-[18px] border border-line bg-white p-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] md:rounded-[24px] md:p-1.5">
      <div className="h-full overflow-hidden rounded-[14px] md:rounded-[19px]">
        {src ? (
          <img src={asset(src)} alt={caption} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <Placeholder label="Screenshot" path={path} compact />
        )}
      </div>
    </div>
  )
}

function ProjectRow({ project: p, flip, onOpen }: { project: Project; flip: boolean; onOpen: () => void }) {
  const preview = p.screenshots.slice(0, 3)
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
        <div className="mx-auto grid max-w-md grid-cols-3 items-end gap-3 sm:gap-4">
          {preview.map((s, i) => (
            <div
              key={i}
              className={`transition duration-500 ${i === 1 ? '-translate-y-4 group-hover:-translate-y-6' : 'group-hover:-translate-y-1'}`}
            >
              <PhoneShot src={s.src} caption={`${p.title} — ${s.caption}`} path={s.suggestedPath} />
            </div>
          ))}
        </div>
        <div className="absolute -bottom-6 left-6 sm:left-10">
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
        <p className="mt-4 text-body">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Showcase highlights">
          {p.highlights.map((h) => (
            <li key={h} className="rounded-full border border-line px-3 py-1 text-[13px] text-body">
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={onOpen} className={btnPrimary}>
            View Project
          </button>
          <a href={p.appStoreUrl} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
            <Icon name="apple" />
            App Store
            <Icon name="arrow" className="size-3.5" />
          </a>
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
                      <dt className="text-muted">Publisher (App Store)</dt>
                      <dd className="mt-1 text-ink">{p.publisher}</dd>
                    </div>
                  </dl>
                  <a
                    href={p.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnPrimary} mt-7`}
                  >
                    <Icon name="apple" />
                    View on the App Store
                    <Icon name="arrow" className="size-3.5" />
                  </a>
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

              <div>
                <h4 className="mb-4 font-display text-lg font-semibold text-ink">Gameplay video</h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  {p.videos.map((v) => (
                    <VideoCard key={v.title} video={v} onPlay={() => setVideo(v)} />
                  ))}
                </div>
              </div>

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
