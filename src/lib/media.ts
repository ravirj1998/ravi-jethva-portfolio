/** Resolve a path inside /public so it works with the relative build base. */
export const asset = (path: string) =>
  /^(https?:)?\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

/** True when the link points to YouTube or Vimeo rather than a video file. */
export const isEmbed = (src: string) => /youtube\.com|youtu\.be|vimeo\.com/.test(src)

/** Turn a normal YouTube / Vimeo URL into its embeddable player URL. */
export function toEmbedUrl(src: string): string {
  const yt = src.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`
  return src
}

/** YouTube thumbnail for embeds without a poster. */
export function embedThumb(src: string): string {
  const yt = src.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return yt ? `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg` : ''
}
