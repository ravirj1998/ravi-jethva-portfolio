/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES IN THIS FILE.
 *  Edit text, add screenshots / videos, and fill in contact
 *  details here — no component code needs to change.
 *
 *  Asset paths are relative to /public, e.g.
 *    'images/christmas-blast/gameplay-01.jpg'
 *  → put the file at public/images/christmas-blast/gameplay-01.jpg
 *
 *  Anything left as an empty string ('') shows as a clearly
 *  labelled placeholder on the site.
 * ─────────────────────────────────────────────────────────────
 */

export type Screenshot = {
  /** Path inside /public. Leave '' to show a placeholder. */
  src: string
  /** Short caption, also used as alt text. */
  caption: string
  /** 'portrait' for phone screenshots (9:19.5), 'landscape' for 16:9 */
  orientation: 'portrait' | 'landscape'
  /** Where the file should go — shown on the placeholder. */
  suggestedPath: string
}

export type Video = {
  title: string
  category: 'Gameplay' | '2D Animation' | '3D Animation' | 'FX / VFX' | 'UI Animation'
  /**
   * Either a local MP4 path ('videos/gameplay/christmas-blast.mp4')
   * or an embed link (YouTube / Vimeo URL). Leave '' for a placeholder.
   */
  src: string
  /** Optional poster image path for the thumbnail. */
  poster: string
  /** Where the file should go — shown on the placeholder so it's easy to replace. */
  suggestedPath: string
}

export type Project = {
  id: string
  number: string
  title: string
  genre: string
  publisher: string
  appStoreUrl: string
  description: string
  /** What this project showcases (from the brief). */
  highlights: string[]
  /**
   * YOUR contributions on this project.
   * Intentionally empty — add only what you actually did.
   * e.g. 'Animated all popup and button transitions in Unity'
   */
  contributions: string[]
  /** App icon / cover image. Leave '' for a placeholder. */
  cover: string
  screenshots: Screenshot[]
  videos: Video[]
}

export const profile = {
  name: 'Ravi Jethva',
  title: 'Unity Developer | Unity 2D & 3D Animator | FX/VFX Artist',
  shortTitle: 'Unity Developer & Animator',
  heroHeading: 'Bringing Games to Life Through Animation & Development.',
  heroText:
    'I’m Ravi Jethva, a Unity Developer and 2D/3D Animator passionate about creating engaging gameplay experiences, expressive animations, and immersive visual effects.',
  /** Profile photo path, e.g. 'images/profile/ravi-jethva.jpg'. '' = placeholder. */
  photo: '',
}

export const contact = {
  /** e.g. 'ravi@example.com' — leave '' until supplied */
  email: '',
  /** e.g. 'https://www.linkedin.com/in/your-handle' */
  linkedin: '',
  /** e.g. 'resume/Ravi-Jethva-Resume.pdf' (put the file in public/resume) */
  resume: '',
}

/** Extra social links for the footer — add { label, url } entries when available. */
export const socials: { label: string; url: string }[] = []

const shot = (folder: string, n: number, caption: string): Screenshot => ({
  src: '',
  caption,
  orientation: 'portrait',
  suggestedPath: `images/${folder}/screenshot-0${n}.jpg`,
})

export const projects: Project[] = [
  {
    id: 'christmas-blast',
    number: '01',
    title: 'Christmas Blast',
    genre: 'Casual puzzle · iOS',
    publisher: 'GameAnnie',
    appStoreUrl: 'https://apps.apple.com/in/app/christmas-blast/id6444334083',
    description:
      'A festive casual puzzle game featuring engaging match-style gameplay, candies, boosters, progression, UI interactions, buttons, popups, and events.',
    highlights: [
      'Gameplay',
      'UI animations',
      'Button & popup interactions',
      'Special events',
      'Visual effects',
    ],
    contributions: [],
    cover: '',
    screenshots: [
      shot('christmas-blast', 1, 'Match gameplay'),
      shot('christmas-blast', 2, 'Boosters'),
      shot('christmas-blast', 3, 'Popup & button interactions'),
      shot('christmas-blast', 4, 'Special event'),
    ],
    videos: [
      {
        title: 'Christmas Blast — gameplay & UI',
        category: 'Gameplay',
        src: '',
        poster: '',
        suggestedPath: 'videos/gameplay/christmas-blast-gameplay.mp4',
      },
    ],
  },
  {
    id: 'mansion-mystery',
    number: '02',
    title: 'Mansion Mystery: Secrets Home',
    genre: 'Match-3 · Home design · iOS',
    publisher: 'GameAnnie',
    appStoreUrl: 'https://apps.apple.com/in/app/mansion-mystery-secrets-home/id1661743894',
    description:
      'A mystery-themed match-3 game combining puzzle gameplay, home decoration, renovation, and story progression.',
    highlights: [
      'Match-3 gameplay',
      'Mansion decoration',
      'Renovation features',
      'UI animations',
    ],
    contributions: [],
    cover: '',
    screenshots: [
      shot('mansion-mystery', 1, 'Match-3 gameplay'),
      shot('mansion-mystery', 2, 'Mansion decoration'),
      shot('mansion-mystery', 3, 'Renovation'),
      shot('mansion-mystery', 4, 'Story progression'),
    ],
    videos: [
      {
        title: 'Mansion Mystery — gameplay & renovation',
        category: 'Gameplay',
        src: '',
        poster: '',
        suggestedPath: 'videos/gameplay/mansion-mystery-gameplay.mp4',
      },
    ],
  },
  {
    id: 'american-cooking-star',
    number: '03',
    title: 'American Cooking Star',
    genre: 'Cooking simulation · iOS',
    publisher: 'GameAnnie',
    appStoreUrl: 'https://apps.apple.com/in/app/american-cooking-star/id1661741639',
    description:
      'A cooking simulation game featuring food preparation, customer interactions, expressive character animations, and multiple food trucks.',
    highlights: [
      'Food animations',
      'Customer animations & expressions',
      'UI interactions',
      'In-game events',
      '10+ food trucks',
      'VS challenges',
    ],
    contributions: [],
    cover: '',
    screenshots: [
      shot('american-cooking-star', 1, 'Food preparation'),
      shot('american-cooking-star', 2, 'Customer expressions'),
      shot('american-cooking-star', 3, 'Food trucks'),
      shot('american-cooking-star', 4, 'VS challenge'),
    ],
    videos: [
      {
        title: 'American Cooking Star — gameplay',
        category: 'Gameplay',
        src: '',
        poster: '',
        suggestedPath: 'videos/gameplay/american-cooking-star-gameplay.mp4',
      },
    ],
  },
]

/** Showreel: the project gameplay videos plus dedicated animation reels. */
export const showreel: Video[] = [
  ...projects.flatMap((p) => p.videos),
  {
    title: '2D animation demo',
    category: '2D Animation',
    src: '',
    poster: '',
    suggestedPath: 'videos/animation/2d-animation-reel.mp4',
  },
  {
    title: '3D animation demo',
    category: '3D Animation',
    src: '',
    poster: '',
    suggestedPath: 'videos/animation/3d-animation-reel.mp4',
  },
  {
    title: 'FX / VFX showcase',
    category: 'FX / VFX',
    src: '',
    poster: '',
    suggestedPath: 'videos/vfx/fx-vfx-reel.mp4',
  },
  {
    title: 'Game UI animations',
    category: 'UI Animation',
    src: '',
    poster: '',
    suggestedPath: 'videos/animation/ui-animation-reel.mp4',
  },
]

export const skills = [
  {
    group: 'Game Development',
    items: ['Unity', 'Gameplay Implementation', 'Game UI Integration'],
  },
  {
    group: 'Animation',
    items: ['2D Animation', '3D Animation', 'Character Animation', 'UI Animation'],
  },
  {
    group: 'Visual Effects',
    items: ['FX Animation', 'VFX Animation', 'Visual Polish'],
  },
]

export const experience = {
  company: 'ARTH-i SOFT PVT. LTD.',
  roles: [
    {
      role: 'Unity Developer',
      duration: '1 year',
      // Add dates when you want, e.g. '2025 — Present'
      dates: '',
      summary: 'Unity game development, gameplay implementation and game UI integration.',
    },
    {
      role: 'Unity Animator / FX-VFX Animator',
      duration: '2.5 years',
      dates: '',
      summary: '2D & 3D animation, character and UI animation, and FX/VFX in Unity.',
    },
  ],
}
