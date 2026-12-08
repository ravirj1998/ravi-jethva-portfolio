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
  /** 'portrait' for phone-held (9:20) footage. Defaults to landscape (16:9). */
  orientation?: 'portrait' | 'landscape'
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
  photo: 'images/profile/ravi-jethva.jpg',
}

export const contact = {
  /** e.g. 'ravi@example.com' — leave '' until supplied */
  email: 'jethvaravirj@gmail.com',
  /** WhatsApp number with country code, digits only (91 = India). Used by the Contact Me button. */
  whatsapp: '917405610443',
  /** e.g. 'https://www.linkedin.com/in/your-handle' */
  linkedin: 'https://www.linkedin.com/in/ravi-jethva-b33908207',
  /** e.g. 'resume/Ravi-Jethva-Resume.pdf' (put the file in public/resume) */
  resume: 'resume/Ravi-Jethva-Resume.pdf',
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
    contributions: [
      'Match-3 candy and special candy animations and particles',
      'Booster animations and particles',
      'UI button and popup animations',
      'Building-area object animations and particles',
    ],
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
      ]).slice(0, 6), // show at most 6
    videos: [],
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
    contributions: [
      'Match-3 candy and special candy animations and particles',
      'Booster animations and particles',
      'UI button and popup animations',
      'Mansion decoration and renovation animations and particles',
      'Mystery mini-game animations and particles',
      'Map design for all mansion areas',
    ],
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
    videos: [],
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
    contributions: [
      'UI button and popup animations',
      'In-game event animations and UI animations',
      'Food animations and particles',
      'Customer animations and expressions using Spine',
    ],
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
    videos: [],
  },
  {
    id: 'mbit-music',
    number: '04',
    title: 'MBit Music Video Maker',
    genre: 'Video editor app · Android',
    publisher: 'MBit Music Inc.',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.fogg.photovideomaker',
    description:
      'An all-in-one app for creating music videos, video and photo statuses and reels, with a large library of templates, beat-synced particle effects, music, transitions and filters.',
    highlights: [
      'Video templates',
      'Beat-synced particle effects',
      'Transitions & filters',
      'Lyrical videos',
    ],
    contributions: [
      'Video template animations and particles',
      'Sticker animations',
    ],
    cover: playIcon('tUio_3lJPCWNfKNNPgaPiFQ1qlcpPqDS8gPZ4byFrau7PKoh3Ir6aH_jRe5Wz761LEzjw6s1uV7UWhsXnM7isQ'),
    rating: { stars: 4.2, downloads: '50M+', asOf: 'Dec 2026' },
    screenshots: playShots('MBit Music Video Maker', [
      'W0JD9oj0iXg1gMiYGfkyGFKOO_c0ce3dQfNX36IGixHKx7oVXoKam8vUjQJSJEyyVG1qkRF4FXlvGXtsWpDddw',
      'Y5EnPQFaUv037nSARY0fqNMyjVHnaJ9J_8nElqpYW93Zdv6l2OAuYZyZ8EuH7MicsMHtnsXz0hSQlgqpBjvdpQ',
      '-JWpDRl-0eonKQRmbRc77lKB-KwtKhRM9AqgcZPlB4huDp5BNfOSzIgRPQLuoo3M0kssEZgnMKLXbjwZ8Ohgmi8',
      '0TxTWw-_pgpNr9Io5c3yqw2_JiuEwO60zR89CYsLU_e8SVizVDXN9pTyCLv352EG-uKBqfhnVGDjY4Kb0wu4zwc',
      '6s-EFOahDSmNVbdDV8KPDV_EVBClvnJfOkVym8Cf3QBiXacRydEcu3a-uYdBqrCpri0K6byfycdgKtcShEAivw',
      'ffUo-oLuQ5HdrpWeK3s7RStXKgsqadQdVKfh5U4TXwp67r2nV73vb1-_TucY91YP1zSVfc5ODsXC85fcIaLKg-M',
    ]),
    videos: [],
  },
  {
    id: 'beely-lyrics',
    number: '05',
    title: 'Beely Lyrics Video & Slideshow',
    genre: 'Video editor app · Android',
    publisher: 'MBit Music Inc.',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.beely.Lyrics.videomaker.videoeditor',
    description:
      'A lyrical video status maker for black-screen lyric videos and photo slideshows with songs, built around a large in-app song library.',
    highlights: [
      'Lyrical video status',
      'Black-screen lyric videos',
      'Photo slideshows with music',
      'Song library',
    ],
    contributions: [
      'Photo slideshow animations',
      'Themed particle effects',
    ],
    cover: playIcon('tBzlJ_FbXsy0bIQsd9FP4NFTaKqe_eaY4BqpoGJTkWqMoXG70gtxRW0Z931JUa7n-XeEpnpqYRBjHJ5L6ym6rA'),
    rating: { stars: 4.4, downloads: '10M+', asOf: 'Dec 2026' },
    screenshots: playShots('Beely Lyrics Video & Slideshow', [
      'UVIEXl_PMUSrPevtPKcg2DE8bbd4N9ozsQvsjMKrrzdRuNzAulFQXz6_3fBSRsGJ78ex38WfIdmJOzXMfXeUuw',
      'EIsLEYEuxl7IWGGeq9EzXzuvBjDNoSHV6CbT0HfKfM7x_P3V2Jr1mfCSJwe71e4hHi1X-0ExOkCSSfISknM',
      'UcLADyyXO5tRnGWyxNGcPp2Dp1P3HD2dTSeYYtHMxcUENQrNDVUPx36Xm4Vzlvcmpin0EVja6LQfzIlPXvtOp5c',
      'IgZUHhsqXauC81glh7FG-FoMuQ3MEHnHDE56EOM6EL36qxRRLMhQk9lAeJCVg0oXX1bcc_c_LeqcDItMOJclfQ',
      'C0TqoRU-tjYo5FQgV1ux1dtOrQR2RSQQBrwUpZzTJvYaZLBpbd6RSk0cDkuaas0utfVBizrtS6DBV5FswGJIyxE',
      'G2vu44rHxTb1ZqTdjurq7e57YDoSEmb0wmVsMSLjp4RSLHgzqKYItDw2nJFXsWHDKrQ1E1uSvLJrBvDrDh1X',
    ]),
    videos: [],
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

// Companies, most recent first.
export const experience = [
  {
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
  },
  {
    company: 'Qtonz Infosoft PVT. LTD.',
    roles: [
      {
        role: 'Unity Animator / FX-VFX Animator',
        duration: '2 years',
        dates: 'Dec 2019 — May 2022',
        summary: '2D & 3D animation, character and UI animation, and FX/VFX in Unity.',
      },
    ],
  },
]

// From the resume, newest first.
export const education = [
  {
    degree: 'MCA',
    name: 'Master of Computer Applications',
    institution: 'Gujarat Technological University',
    year: 'March 2019',
    score: 'CGPA 8.09',
    note: '',
  },
  {
    degree: 'BCA',
    name: 'Bachelor of Computer Applications',
    institution: 'Saurashtra University',
    year: 'March 2018',
    score: '71.58%',
    note: '',
  },
]
