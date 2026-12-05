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
  /**
   * 'portrait' for phone screenshots, 'landscape' for 16:9,
   * 'auto' to detect from the image itself once it loads.
   */
  orientation: 'portrait' | 'landscape' | 'auto'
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
  /** Google Play store page */
  playStoreUrl: string
  /** Optional App Store page — not shown on the site, kept for reference */
  appStoreUrl?: string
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
  /**
   * Google Play rating, copied by hand from the store page.
   * Update the numbers (and asOf) whenever you like; delete to hide.
   */
  rating?: { stars: number; downloads: string; asOf: string }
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

/**
 * Google Play screenshots, loaded straight from Google's image server.
 * To use your own files instead, put them in public/images/<game>/ and
 * replace these with shot()-style entries pointing at the local path.
 */
const PLAY = 'https://play-lh.googleusercontent.com/'
const playShots = (game: string, ids: string[]): Screenshot[] =>
  ids.map((id, i) => ({
    src: `${PLAY}${id}=w1080`,
    caption: `${game} — Google Play screenshot ${i + 1}`,
    orientation: 'auto',
    suggestedPath: '',
  }))
const playIcon = (id: string) => `${PLAY}${id}=s512`

// Kept for local screenshots: shot('christmas-blast', 1, 'Match gameplay')
export const shot = (folder: string, n: number, caption: string): Screenshot => ({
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
    genre: 'Casual puzzle · Android',
    publisher: 'GAMEANNIE LLP',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.gameannie.christmasblast',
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
    cover: playIcon('DYrFtOODWA1815J38N1qSe4OmpfJ3YedJDqiZogbtjCepOOUbuP60t2MTQy_905voPeVleMGihVED1G-HWcG7g'),
    rating: { stars: 4.4, downloads: '100K+', asOf: 'Dec 2026' },
    screenshots: playShots('Christmas Blast', [
        '-WOAwCly41-DKiJwGWM16M4-57r3XZYapGsMtYPlsw6Qk2zgJ53BMIENk7JoUtHhERmHt5Hr4gJr6IsnpfdteA',
        '-GrzQ-wxJOuQkeRYc0ZHT_zZ7tSx8H-I4FskzB-Xx3ppNW4L0MNbJpg7df8lNpNaedob-QbSZThhSzgPslb4',
        '4_6rMG3h8r2AF6lSPpVIwLAlJpSJQGj7fEwWmOaDGgpHRKmMgFwW3UdObQtRR3Rk2VxqbBKMpfWRZ7-EnA4l',
        'zCyp_N7fG8cBVxd5PozkjtrD0ME9Ns5-neohGVxQaC8_MMBePaqjj3ym8OoNL57pbnQA3qPQa1w1Qffmu8gZPA',
        'Ea1AW14H-B0358-qQci9Vxs_cdEdVwZZOhQ6JbNGkYZR7Cr0cyQk9UAGkMUZBghDx4CkPUmm-DgrZFAJsM-HkA',
        'dWT7NZKCuKK0V3GZRpcsStPoK1_HeGmsJ2pEVwy64WefzVzJRNvt4b8MFbtXUB7Vvdb4MH15SOrERm72cuZSPA',
        'yUjGBWII1rg25b-r7eJevJzSipu96S4ZdzIM9We827vrPS5kor054CCCFHEBzh-Rz3FLdBhuw3sLz4xRKa3I4g',
        '6MZ8ujx5iixDTq8-bDXNBWtbp9Z6pnhN_A9Vqo3csGIJpb0Aq29Pw5BMyKysx2tlcPmJXTgTzi_sOaqQhf3zMg',
        'SIf-heQLTMJoKW0qZFNVH2C3ihe_ksIAXVjiqawyBt-N9xKqRHincV_tGIREIfuYNdjqOXl27FTpQMjU87sS',
        'pjXl-Avmom8oh3u6d4i8ROJACZDbvzGwoxCOItnf3homS35SDO5LDYiXnziB5CBV9NHQ3kiBfU8nUSgTlzy-',
      ]),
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
    genre: 'Match-3 · Home design · Android',
    publisher: 'GAMEANNIE LLP',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.mansionmystery.manor.match3.design.puzzle.matters',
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
    cover: playIcon('3ggSSW7QawV86SwLG5Tmxz306krMLDv2jusx6osv3OZrz62qf7cOg3SfPlSjQbiitok9aPwzdUpmLW_Q4VU9Dg'),
    rating: { stars: 3.5, downloads: '500K+', asOf: 'Dec 2026' },
    screenshots: playShots('Mansion Mystery', [
        '8vwaE1n2j-hvbWCImxd5MBzVQPE--M6_lQdnyj4NnqQaGOSfNeQPW2NGyvnPJEFsvlhPLbJJeNhec3jDVSduqQ',
        'zfedmlhlHLyI4yQfJTAQVTs3nVYqXHdRHPOSfMifn9KqBkRkvtOqxr7ktRY2zzv_GvlyleACObvYHi7x_m9RXQ',
        'eG0tCOJEEZ35e41wVtpcYcjxhW064f1L0vyXKiR3H5jdNdsG7G8kjQbTdZ8awIdzm5dR_jCrwm5XMq7MEp41',
        'vaz88bUmj38tYNQ5z90Pygqngso-I5CG2uNaBuE_S4zDlgqB6mzvHazZtdZhMuN6m5jMdOQY1SQcvicr_VYJ1g',
        'NILtKD2ulsW5tfRsz3_vCA_Mon3knOlXI5SBBFCE0GKgGRarxjcZx_T3bO098RfyaR4jfg2I3UXwigkARi99',
        '-BNVJctvXb0BI1AVoA7V-DOJP8QR3h4GRsBDco2q5GkypZSk0MJYCaKmIQzrLnf3I4GRXrSCLnyY2CsTGXQuEQ0',
        'If3zNR0alsCFvsPdtZRIdz8vU29fWjY2UhZXIj0RYnjzTSBiZ-4oCxkvLi0OLVdl_h0hT2tIsvy-U87etARWH98',
        'T8IhKwbqbp8oESMSXbSlxuKi0hae3SArQU1O6rc0qtxWfikXvgvwwwbIlY5l3CHfkbcsUneSYvQFiMEq9mEcjQ',
      ]),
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
    genre: 'Cooking simulation · Android',
    publisher: 'GAMEANNIE LLP',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.gameannie.americancookingstar.chef.cooking.games',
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
    cover: playIcon('3ujfl0qXz7rfH6fiAp1dD-ONS9-fllGV1XG3Z3C3h30z0SJIEgbKOTMvKOPPS_4h2g4ELgY0Mk8D_-fDSxZJ'),
    rating: { stars: 3.7, downloads: '500K+', asOf: 'Dec 2026' },
    screenshots: playShots('American Cooking Star', [
        'DJiJD6oFHMmlC7WYxqHTWOQ3f0TK-bQ5Wc9gZtfTF0jCpUq_GaUGifnSm5RYkFdEz5nHohwgyo2GHQ8Ge6z-',
        'wN3cdtoLIhMC5RH0ERtOWKlCffNUTDEayoaEbaw-mbOYxf2GFeYlEdaV2aHqcSScZW8fxbwyMZJsSkCRaUtK60g',
        'ZXj1Mnoq09UZehyItSt1Pm-iWXhiWrYnZpwtJfYOi0UXeK--X4yr5fSB7KuieTLZtzI03In4Wy_B-uOO9-CY6g',
        'CiQmdG_dKaieeA0CGCeC2aJsnaO4FdBPA5dNev37-HNEAm5ySjJli5jUJ9Vb7ily-hcBNazyGmj8NgDvW-gtpg',
        'PyBVgBgbea7c9XCD1LkZyyqSGpXtkViJr_mjiNtlp4zsVYpO5bBCg-CcOsQ1mY5ZmNmQ0r4okCXEnUvX1myqi5U',
        'IPkn4e2w64PWLcCof_DKtA5WPNtqNgJuchozxQwhaRNZ6bdYXq9w0GihXMoA0_DbK1Ce_eJmprekUhMe6QMdMw',
      ]),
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
