// What the practice offers, as the practitioners described it (Nov. 2026): the treatments used in
// physiotherapy, the strength and conditioning services and recovery. Tools are named generically:
// the code of ethics forbids naming equipment brands.

export interface Treatment {
  title: string
  /** The tool used, shown in parentheses after the title. */
  tool?: string
  text: string
}

/** Active treatment: the patient does the work. The core of rehabilitation. */
export const activeTreatments: Treatment[] = [
  {
    title: 'Exercices d’activation',
    tool: 'électromyographie, EMG',
    text: 'Réveiller un muscle qui ne répond plus bien après une blessure ou une opération. Le capteur montre à l’écran, en direct, si le muscle se contracte.',
  },
  {
    title: 'Renforcement',
    tool: 'charges libres, charges guidées',
    text: 'Reconstruire la force, avec des charges dosées puis augmentées par paliers.',
  },
  {
    title: 'Contrôle moteur',
    text: 'Retrouver un geste précis et stable : posture, alignement, coordination.',
  },
  {
    title: 'Explosivité',
    tool: 'biofeedback de vitesse',
    text: 'Travailler la vitesse d’exécution : la vitesse de chaque répétition est mesurée et affichée.',
  },
  {
    title: 'Pliométrie et puissance',
    tool: 'plateforme de saut',
    text: 'Préparer le retour aux sauts, aux appuis et aux changements de direction. La plateforme mesure la hauteur et le temps de contact au sol.',
  },
]

/** Passive treatment: done to the patient, mostly in the acute phase. */
export const passiveTreatments: Treatment[] = [
  {
    title: 'Thérapie manuelle',
    tool: 'avec les mains',
    text: 'Adaptée à la phase aiguë et, selon la situation, pour amener vers le travail actif.',
  },
  {
    title: 'Compression et glaçage',
    tool: 'appareil de compression froide',
    text: 'En phase aiguë, après un traumatisme, quand il y a une inflammation ou un gonflement.',
  },
]

/** Strength and conditioning services, as the practice's price list sets them out. Prices are in
 * src/content/fees.ts (shown on /preparation-physique#tarifs). */
export const trainingServices = [
  {
    title: 'Bilan et re-test',
    text: 'Plateforme de saut, tests de force musculaire et de mobilité : votre point de départ, puis les mêmes tests pour mesurer la progression.',
  },
  {
    title: 'Séances encadrées',
    text: 'En individuel, 30, 45 ou 60 minutes encadrées sur un entraînement d’environ 1 h 30. À l’unité ou en carte de 5 ou 10 séances.',
  },
  {
    title: 'Programme et suivi en ligne',
    text: 'Un programme personnalisé de 4 semaines à suivre seul, ou un suivi en ligne au mois, avec échanges et ajustements.',
  },
  {
    title: 'Petit groupe',
    text: 'Une heure encadrée pour un groupe constitué de 2 à 6 sportifs, toujours le même, sur le même créneau.',
  },
  {
    title: 'Accompagnements',
    text: 'Bilan, suivi en ligne et séances encadrées réunis sur 1, 3 ou 9 mois, pour progresser sur la durée.',
  },
]

/** Recovery, outside reimbursed care. */
export const recoveryServices = [
  {
    title: 'Massage de récupération',
    text: 'Une séance courte après un effort, une compétition ou un bloc d’entraînement chargé.',
  },
  {
    title: 'Compression et froid',
    text: 'L’appareil de compression froide, en séance de récupération après l’effort.',
  },
]
