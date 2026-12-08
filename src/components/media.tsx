import { useCallback, useEffect, useState } from 'react'
import type { Screenshot, Video } from '../data/portfolio'
import { asset, embedThumb, isEmbed, toEmbedUrl } from '../lib/media'
import { CloseButton, Icon, Modal, Placeholder } from './ui'

/* ───────────── Image shape detection ───────────── */

export type Shape = 'portrait' | 'landscape'

/** Loads an image off-screen and reports whether it is portrait or landscape. */
export function useShape(src: string): Shape | null {
  const [shape, setShape] = useState<Shape | null>(null)
  useEffect(() => {
    if (!src) return
    const img = new Image()
    img.onload = () => setShape(img.naturalWidth >= img.naturalHeight ? 'landscape' : 'portrait')
    img.src = src
  }, [src])
  return shape
}

/* ───────────── Screenshot grid + lightbox ───────────── */

export function ScreenshotGrid({ shots, title }: { shots: Screenshot[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null)
  return (
    <>
      <ul
        className={
          shots.some((s) => s.orientation === 'auto' && s.src)
            ? 'columns-2 gap-3 sm:gap-4 lg:columns-3 [&>li]:mb-5 [&>li]:break-inside-avoid'
            : 'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4'
        }
      >
        {shots.map((s, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open screenshot: ${s.caption}`}
              className="group block w-full overflow-hidden rounded-2xl border border-line bg-mist text-left transition hover:border-[#cfcfcf]"
            >
              <div
                className={`overflow-hidden ${
                  s.orientation === 'auto' && s.src
                    ? ''
                    : s.orientation === 'landscape'
                      ? 'aspect-video'
                      : 'aspect-[9/16]'
                }`}
              >
                {s.src ? (
                  <img
                    src={asset(s.src)}
                    alt={s.caption}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full transition duration-500 group-hover:scale-[1.02] ${
                      s.orientation === 'auto' ? 'h-auto' : 'h-full object-contain'
                    }`}
                  />
                ) : (
                  <Placeholder label="Screenshot placeholder" path={s.suggestedPath} />
                )}
              </div>
            </button>
            {s.orientation !== 'auto' && <p className="mt-2 text-[13px] text-muted">{s.caption}</p>}
          </li>
        ))}
      </ul>
      <Lightbox shots={shots} title={title} index={index} setIndex={setIndex} />
    </>
  )
}

function Lightbox({
  shots,
  title,
  index,
  setIndex,
}: {
  shots: Screenshot[]
  title: string
  index: number | null
  setIndex: (i: number | null) => void
}) {
  const close = useCallback(() => setIndex(null), [setIndex])
  const go = useCallback(
    (d: number) => index !== null && setIndex((index + d + shots.length) % shots.length),
    [index, setIndex, shots.length],
  )
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    },
    [go],
  )
  const s = index !== null ? shots[index] : null
  return (
    <Modal open={s !== null} onClose={close} label={`${title} screenshots`} dark onKey={onKey}>
      {s && (
        <figure className="mx-auto flex h-[calc(100dvh-24px)] max-w-5xl flex-col sm:h-[calc(100dvh-48px)]">
          <div className="flex items-center justify-between gap-3 pb-3 text-white">
            <figcaption className="text-sm">
              <span className="font-medium">{title}</span>
              <span className="text-white/60">
                {' '}
                · {index! + 1}/{shots.length}
              </span>
            </figcaption>
            <CloseButton onClick={close} light />
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            <div
              key={index}
              className={`max-w-full animate-[fadein_.25s_ease] overflow-hidden rounded-2xl ${
                s.orientation === 'auto' && s.src
                  ? 'flex h-full items-center justify-center'
                  : s.orientation === 'landscape'
                    ? 'aspect-video h-auto w-full'
                    : 'aspect-[9/16] h-full'
              }`}
            >
              {s.src ? (
                <img
                  src={asset(s.src)}
                  alt={s.caption}
                  referrerPolicy="no-referrer"
                  className={
                    s.orientation === 'auto'
                      ? 'max-h-full max-w-full rounded-2xl object-contain'
                      : 'h-full w-full object-contain'
                  }
                />
              ) : (
                <Placeholder label="Screenshot placeholder" path={s.suggestedPath} />
              )}
            </div>
            {shots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous screenshot"
                  className="absolute left-0 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-2"
                >
                  <Icon name="left" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next screenshot"
                  className="absolute right-0 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-2"
                >
                  <Icon name="right" className="size-5" />
                </button>
              </>
            )}
          </div>
        </figure>
      )}
    </Modal>
  )
}

/* ───────────── Video card + player ───────────── */

export function VideoCard({ video, onPlay }: { video: Video; onPlay: () => void }) {
  const thumb = video.poster ? asset(video.poster) : video.src && isEmbed(video.src) ? embedThumb(video.src) : ''
  const ready = Boolean(video.src)
  const portrait = video.orientation === 'portrait'
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={ready ? `Play video: ${video.title}` : `Video placeholder: ${video.title}`}
      className={`group block w-full text-left ${portrait ? 'mx-auto max-w-[240px]' : ''}`}
    >
      <div
        className={`relative overflow-hidden rounded-2xl border border-line bg-mist ${portrait ? 'aspect-[9/20]' : 'aspect-video'}`}
      >
        {thumb ? (
          <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
        ) : ready && !isEmbed(video.src) ? (
          <video
            src={`${asset(video.src)}#t=0.5`}
            preload="metadata"
            muted
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <Placeholder label="Video placeholder" path={video.suggestedPath} icon="video" />
        )}
        {ready && (
          <span className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-black/15">
            <span className="grid size-14 place-items-center rounded-full bg-white/95 text-ink shadow-sm transition group-hover:scale-105">
              <Icon name="play" className="ml-0.5 size-5" />
            </span>
          </span>
        )}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="font-medium text-ink">{video.title}</p>
        <span className="shrink-0 text-[13px] text-muted">{video.category}</span>
      </div>
    </button>
  )
}

export function VideoPlayer({ video, onClose }: { video: Video | null; onClose: () => void }) {
  return (
    <Modal open={video !== null} onClose={onClose} label={video?.title ?? 'Video'} dark>
      {video && (
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center justify-between gap-3 pb-3 text-white">
            <p className="text-sm">
              <span className="font-medium">{video.title}</span>
              <span className="text-white/60"> · {video.category}</span>
            </p>
            <CloseButton onClick={onClose} light />
          </div>
          <div
            className={`overflow-hidden rounded-2xl bg-black ${
              video.orientation === 'portrait'
                ? 'mx-auto aspect-[9/20] h-[calc(100dvh-110px)] max-w-full'
                : 'aspect-video max-h-[calc(100dvh-110px)] w-full'
            }`}
          >
            {!video.src ? (
              <div className="grid h-full place-items-center p-6 text-center text-white">
                <div>
                  <p className="font-display text-xl font-semibold">Video placeholder</p>
                  <p className="mt-2 text-sm text-white/70">
                    This is not gameplay footage. Add the file at
                  </p>
                  <code className="mt-2 inline-block rounded bg-white/10 px-2 py-1 text-xs break-all">
                    public/{video.suggestedPath}
                  </code>
                  <p className="mt-2 text-sm text-white/70">
                    and set its <code>src</code> in src/data/portfolio.ts
                  </p>
                </div>
              </div>
            ) : isEmbed(video.src) ? (
              <iframe
                src={toEmbedUrl(video.src)}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <video
                src={asset(video.src)}
                poster={video.poster ? asset(video.poster) : undefined}
                controls
                autoPlay
                playsInline
                className="h-full w-full bg-black object-contain"
              />
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}
