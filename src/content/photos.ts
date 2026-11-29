// The practice's photos and video loops, one entry per slot on the site. A slot without a file
// (null) is not drawn: the section around it lays itself out without a picture until the photo is
// delivered. To add one: export it into public/images/photos/ (AVIF and WebP at a few widths), and
// fill the entry here. The shot list and how the files were made are in docs/photo-shoot.md.

export interface Photo {
  /** The fallback file (the largest WebP). */
  src: string
  /** `srcset` for each format, widths in `w`. */
  avif?: string
  webp?: string
  width: number
  height: number
  /** What the photo shows, for screen readers. */
  alt: string
}

export interface VideoLoop {
  /** A short, silent H.264 loop. */
  src: string
  /** The frame shown before it plays, or instead of it when motion is reduced. */
  poster: string
  width: number
  height: number
  /** What the video shows, for screen readers. */
  label: string
}

const dir = '/images/photos'

/** The entry for a photo exported as `<name>-<width>.avif|webp`. */
function exported(name: string, widths: number[], ratio: number, alt: string): Photo {
  const set = (ext: string) => widths.map((w) => `${dir}/${name}-${w}.${ext} ${w}w`).join(', ')
  const width = widths[widths.length - 1]
  return {
    src: `${dir}/${name}-${width}.webp`,
    avif: set('avif'),
    webp: set('webp'),
    width,
    height: Math.round(width / ratio),
    alt,
  }
}

export const photos = {
  /** Home page, training-floor section: the sprint track and the load area, landscape 4:3. */
  trainingFloor: exported(
    'training-track',
    [640, 1080, 1600],
    4 / 3,
    'La piste de sprint du plateau technique, traversée par la lumière du soir.',
  ) as Photo | null,
  /** Practice page: the whole training floor seen from the entrance, wide 21:9. */
  trainingFloorWide: exported(
    'training-floor-wide',
    [800, 1440, 2160],
    2160 / 926,
    'Le plateau technique : la piste de sprint, les vélos et le tapis de course devant les fenêtres, la zone de soins au fond.',
  ) as Photo | null,
  /** Practical info page, "Venir au cabinet": the reception desk under the logo, wide 21:9. */
  reception: exported(
    'reception',
    [800, 1440, 2160],
    2880 / 1234,
    'L’accueil du cabinet : le logo Atlas Kiné Sport doré sur le mur bleu nuit, la banque d’accueil et une baie vitrée au soleil couchant.',
  ) as Photo | null,
  /** Strength training page: the guided-load machines on the walnut wall, portrait 4:5. */
  guidedMachines: exported(
    'guided-machines',
    [480, 900, 1350],
    4 / 5,
    'Les machines de musculation guidée, devant un mur en noyer et un mur bleu nuit.',
  ) as Photo | null,
  /** Strength training page: the free-weight corner, portrait 4:5. */
  freeWeights: exported(
    'free-weights',
    [480, 900, 1350],
    4 / 5,
    'Le coin des charges libres : un rack avec sa barre, un banc et un vélo, au soleil près de la baie vitrée.',
  ) as Photo | null,
}

export const videos = {
  /** Care page, passive treatment: a pan across a treatment room, portrait 9:16. */
  treatmentRoom: {
    src: `${dir}/treatment-room.mp4`,
    poster: `${dir}/treatment-room-poster.webp`,
    width: 480,
    height: 854,
    label:
      'Une salle de soins : table de massage bleue, paravent, grand miroir et baie vitrée sur un patio.',
  } as VideoLoop | null,
  /** Practice page, reception: walking from the waiting area to the reception desk, portrait 9:16. */
  receptionWalk: {
    src: `${dir}/reception-walk.mp4`,
    poster: `${dir}/reception-walk-poster.webp`,
    width: 480,
    height: 854,
    label:
      'L’entrée du cabinet : le coin d’attente avec ses fauteuils et un olivier, puis la banque d’accueil sous le logo Atlas.',
  } as VideoLoop | null,
}
