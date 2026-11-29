// Prices of the services outside reimbursed care. They are the practice's, not a practitioner's.
// Strength and conditioning: the practice's price list "ATLAS Préparation Physique Tarifs" (Nov.
// 2026). Recovery: the practitioners' Doctolib pages (Nov. 2026), not in that list.
// Shown as plain information: the code of ethics forbids promoting them (R.4321-67), so no
// "au lieu de", no crossed-out price, no highlighted offer.

export interface Fee {
  label: string
  /** A short precision under the label. */
  detail?: string
  price: string
}

/** How long a full training session lasts: only part of it is supervised. */
export const trainingSessionNote =
  'Un entraînement complet dure environ 1 h 30 : 30, 45 ou 60 minutes sont encadrées, le reste se fait en autonomie selon le programme prévu.'

/** "À la carte": services bought one by one. */
export const trainingAlaCarte: Fee[] = [
  {
    label: 'Bilan, test de performance initial',
    detail: 'Plateforme de saut, tests de force musculaire et de mobilité.',
    price: '90 €',
  },
  { label: 'Re-test', detail: 'Les mêmes tests, pour mesurer la progression.', price: '60 €' },
  {
    label: 'Programme sans suivi',
    detail: 'Programme personnalisé sur 4 semaines, remis en une fois, sans ajustements.',
    price: '80 €',
  },
  {
    label: 'Suivi en ligne',
    detail: 'Programmation personnalisée, échanges réguliers et ajustements au fil du mois.',
    price: '120 € / mois',
  },
]

/** Supervised sessions, one person: one session or a card, by supervised length. */
export const sessionDurations = ['30 min', '45 min', '1 heure'] as const

export const supervisedSessions: { label: string; prices: [string, string, string] }[] = [
  { label: 'À l’unité', prices: ['45 €', '55 €', '70 €'] },
  { label: 'Carte de 5', prices: ['210 €', '260 €', '335 €'] },
  { label: 'Carte de 10', prices: ['400 €', '500 €', '650 €'] },
]

export const supervisedSessionsNote =
  'Les cartes ne comprennent ni bilan, ni programme, ni suivi en ligne, ni re-test.'

/** Small groups of 2 to 6, one supervised hour, prices per person. */
export const groupSessions: { size: string; single: string; card5: string; card10: string }[] = [
  { size: '2 sportifs', single: '40 €', card5: '190 €', card10: '360 €' },
  { size: '3 sportifs', single: '30 €', card5: '140 €', card10: '260 €' },
  { size: '4 sportifs', single: '25 €', card5: '115 €', card10: '210 €' },
  { size: '5 sportifs', single: '22 €', card5: '100 €', card10: '180 €' },
  { size: '6 sportifs', single: '20 €', card5: '90 €', card10: '160 €' },
]

export const groupSessionsNote =
  'Tarifs par personne, pour une séance encadrée d’une heure. Même groupe et même créneau pour toute la durée de la carte.'

/** Programmes that bundle the assessment, online follow-up and supervised sessions. */
export const trainingProgrammes: {
  name: string
  length: string
  includes: string[]
  price: string
  perMonth?: string
}[] = [
  {
    name: 'Autonomie',
    length: '1 mois',
    includes: [
      'Test initial et re-test',
      'Suivi en ligne pendant 1 mois',
      'Programme et ajustements, sans séance encadrée',
    ],
    price: '249 €',
  },
  {
    name: 'Accompagné',
    length: '1 mois',
    includes: [
      'Test initial et re-test',
      'Suivi en ligne pendant 1 mois',
      '4 séances encadrées de 30 min (40 € la séance)',
    ],
    price: '429 €',
  },
  {
    name: 'Performance',
    length: '3 mois',
    includes: [
      'Test initial et re-test',
      'Suivi en ligne à 110 € par mois',
      '12 séances encadrées de 30 min (35 € la séance)',
    ],
    price: '899 €',
    perMonth: '300 € / mois',
  },
  {
    name: 'Élite',
    length: '9 mois',
    includes: [
      'Test initial et 3 re-tests',
      'Suivi en ligne à 100 € par mois',
      '36 séances encadrées de 30 min (32 € la séance)',
    ],
    price: '2 299 €',
    perMonth: '255 € / mois',
  },
]

export const programmeOptions = [
  'Séance encadrée de 30 min en plus : 40 € (Accompagné), 35 € (Performance), 32 € (Élite).',
  'Séance encadrée de 45 min : + 10 € par séance ; d’une heure : + 25 € par séance.',
]

/** Recovery, outside a prescription. */
export const recoveryFees: Fee[] = [
  { label: 'Massage de récupération', detail: '20 minutes', price: '30 €' },
  { label: 'Récupération par compression et froid', price: '15 €' },
  { label: 'Massage bien-être', detail: '30 minutes', price: '45 €' },
  { label: 'Massage bien-être', detail: '1 heure', price: '80 €' },
]
