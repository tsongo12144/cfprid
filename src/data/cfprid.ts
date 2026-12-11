import { unsplash } from '../lib/images'

export const ORG = {
  shortName: 'CFPRID / RDC asbl',
  fullName:
    'Collectif de Femmes de Paix pour la Participation et la Représentation dans les Instances Décisionnelles en RDC',
  acronymNote: 'CFPRID / RDC asbl en sigle',
  tagline:
    'Collectif des femmes de paix pour la participation et la représentation dans les instances décisionnelles en R.D.C.',
} as const

export const ACTIVITIES = [
  {
    id: 'planning-familial',
    title: 'Sensibilisation sur le Planning Familial',
    image: unsplash('photo-1576091160399-112ba8d25d1d'),
    imageAlt: 'Santé et planning familial',
  },
  {
    id: 'depolarisation',
    title: 'Séance de Dépolarisation et Gestion du stress',
    image: unsplash('photo-1506126613408-eca07ce68773'),
    imageAlt: 'Gestion du stress et bien-être',
  },
  {
    id: 'microcredit',
    title: 'Formation en Métiers & Microcrédit Rotatif',
    image: unsplash('photo-1556761175-5973dc0f32e7'),
    imageAlt: 'Formation professionnelle et entrepreneuriat',
  },
  {
    id: 'communautaire',
    title: 'Le champ Communautaire',
    image: unsplash('photo-1529156069898-49953e39b3ac'),
    imageAlt: 'Travail communautaire',
  },
  {
    id: 'reboisement',
    title: "Sensibilisation sur le Reboisement et la Protection de l'environnement",
    image: unsplash('photo-1542601906990-b46d7bbba0a0'),
    imageAlt: 'Reboisement et environnement',
  },
  {
    id: 'psycho-social',
    title: "L'accompagnement psycho-social",
    image: unsplash('photo-1573497019940-1c28c88b4f1e'),
    imageAlt: 'Accompagnement psycho-social',
  },
  {
    id: 'avec',
    title: "AVEC (Association Villageoise d'Épargne et de Crédit)",
    image: unsplash('photo-1464226184884-fa280b87c399'),
    imageAlt: 'Épargne et crédit villageois',
  },
  {
    id: 'vulnerables',
    title: 'L’Encadrement des personnes vulnérables',
    image: unsplash('photo-1559027615-cd4628902d4a'),
    imageAlt: 'Soutien aux personnes vulnérables',
  },
] as const

export type Activity = (typeof ACTIVITIES)[number]

export const ACTIVITY_DETAILS: Record<
  Activity['id'],
  { summary: string; paragraphs: readonly string[] }
> = {
  'planning-familial': {
    summary:
      'Séances de sensibilisation sur le planning familial et l’accès aux services de santé reproductive.',
    paragraphs: [
      'CFPRID organise des causeries éducatives avec les femmes, les jeunes filles et les leaders communautaires pour promouvoir le planning familial et les droits en santé.',
      'Ces activités visent une meilleure information, la prévention des grossesses non désirées et l’autonomisation des femmes dans leurs choix.',
    ],
  },
  depolarisation: {
    summary:
      'Ateliers de dépolarisation et techniques de gestion du stress pour renforcer la cohésion sociale.',
    paragraphs: [
      'Dans un contexte parfois tendu, le collectif anime des séances pour apaiser les tensions, favoriser le dialogue et donner des outils concrets de gestion du stress.',
      'Ces rencontres soutiennent la paix au sein des familles et des communautés.',
    ],
  },
  microcredit: {
    summary:
      'Formation en métiers et appui au microcrédit rotatif pour l’autonomisation économique.',
    paragraphs: [
      'CFPRID forme les bénéficiaires à des métiers générateurs de revenus et accompagne la mise en place de mécanismes de microcrédit rotatif.',
      'L’objectif est de renforcer l’indépendance financière des femmes et des personnes vulnérables.',
    ],
  },
  communautaire: {
    summary:
      'Actions sur le champ communautaire pour renforcer la participation citoyenne.',
    paragraphs: [
      'Le collectif mobilise les communautés autour d’initiatives locales : sensibilisations, travaux collectifs et coordination avec les autorités locales.',
      'Ces actions nourrissent la cohésion sociale et la redevabilité.',
    ],
  },
  reboisement: {
    summary:
      'Campagnes de sensibilisation au reboisement et à la protection de l’environnement.',
    paragraphs: [
      'CFPRID conscientise sur la déforestation, la gestion des déchets et la plantation d’arbres.',
      'Des activités pratiques sont organisées avec les villages pour préserver l’environnement communautaire.',
    ],
  },
  'psycho-social': {
    summary:
      'Accompagnement psycho-social des personnes affectées par les violences ou les conflits.',
    paragraphs: [
      'Des séances d’écoute, d’orientation et de soutien sont proposées aux survivantes et aux familles.',
      'Le collectif travaille avec des relais communautaires pour assurer un suivi respectueux et confidentiel.',
    ],
  },
  avec: {
    summary:
      "Animation d’associations villageoises d’épargne et de crédit (AVEC) pour la résilience économique.",
    paragraphs: [
      'Les AVEC permettent aux membres d’épargner ensemble et d’accéder à de petits crédits pour leurs activités.',
      'CFPRID forme les gestionnaires et accompagne la gouvernance interne de ces groupements.',
    ],
  },
  vulnerables: {
    summary:
      'Encadrement et inclusion des personnes vulnérables, y compris en situation de handicap.',
    paragraphs: [
      'Le collectif identifie les besoins spécifiques, facilite l’accès aux services et lutte contre la stigmatisation.',
      'Des activités adaptées favorisent la participation et la dignité de chaque personne.',
    ],
  },
}

export function getActivityById(id: string | undefined) {
  if (!id) return undefined
  const activity = ACTIVITIES.find((item) => item.id === id)
  if (!activity) return undefined
  const details = ACTIVITY_DETAILS[activity.id]
  return { ...activity, ...details }
}

export const CONTACT = {
  addressLine: 'Commune de Gombe, Kinshasa',
  region: 'République Démocratique du Congo',
  email: 'contact@cfprid-rdc.org',
  phone: '+243 000 000 000',
  mapQuery: 'Gombe, Kinshasa, République Démocratique du Congo',
} as const

export const GENERAL_OBJECTIVE =
  'Contribuer à la promotion des Droits Humains en général et en particulier de la femme et la jeune fille.'

export const SPECIFIC_OBJECTIVES = [
  'Lutter contre les violences faites à la femme et la jeune fille,',
  'Promouvoir le Leadership Féminin et la bonne gouvernance.',
  'Contribuer à la recherche de la paix, la bonne gouvernance et la cohésion sociale.',
  'Conscientiser la communauté sur la protection de l’environnement.',
  'Accompagner la femme et la jeune fille dans le processus électoral.',
  'Encadrement des personnes en situation de handicap.',
] as const

export const VISION =
  'La vision de CFPRID est de voir la Femme, la jeune fille et la Personne Vulnérable participer à la gestion du pays à tous les niveaux.'

export const MISSION =
  "Former et informer les concernés sur le bon fonctionnement et le maintien de l'équilibre institutionnel."

export const VALUES = [
  'La dignité',
  "L'équité",
  "L'égalité",
  'La redevabilité',
] as const

export const DOMAINS = [
  'La promotion, la protection et participation de la femme et de la jeune fille dans les instances décisionnelles.',
  "L'éducation citoyenne à la paix et à la bonne gouvernance.",
  "L'appui aux initiatives (actions) communautaires en vue de renforcer la cohésion sociale.",
  "L'autonomisation de la femme, la jeune fille et des personnes vulnérables.",
  "La protection et la promotion de l'environnement.",
  'La participation politique de la femme et de la jeune fille.',
] as const

export const ORG_CHART_LEVELS = [
  { sigle: 'A.G', label: 'Assemblée Générale' },
  { sigle: 'C.A', label: "Conseil d'Administration" },
  { sigle: 'C', label: 'Coordination' },
  { sigle: 'D.A.F', label: 'Directeur Administratif et Financier' },
] as const

export const ORG_CHART_STAFF = [
  { sigle: 'C.P', label: 'Chargé des Programmes' },
  { sigle: 'C.F', label: 'Chargé de Finance' },
  { sigle: 'C.L', label: 'Chargé de la Logistique' },
  { sigle: 'S.P', label: 'Secrétaire Permanent' },
] as const

export const ORG_CHART_OVERSIGHT = [
  { sigle: 'H', label: 'Huissier' },
  { sigle: 'C.O', label: 'Commission de Contrôle' },
  { sigle: 'C.C', label: 'Cellule de Contrôle (suivi)' },
] as const

export const HERO_SLIDES = [
  {
    id: 'peace',
    title: 'CFPRID / RDC asbl',
    subtitle: ORG.fullName,
    image: unsplash('photo-1529070538774-1843cb3265df'),
    imageAlt: 'Femmes engagées pour la paix',
  },
  {
    id: 'rights',
    title: 'Droits humains & leadership féminin',
    subtitle: GENERAL_OBJECTIVE,
    image: unsplash('photo-1573496359142-b8d87734a21a'),
    imageAlt: 'Leadership féminin',
  },
  {
    id: 'community',
    title: 'Cohésion sociale & actions communautaires',
    subtitle:
      'Former, informer et accompagner les femmes, les jeunes filles et les personnes vulnérables.',
    image: unsplash('photo-1488521787991-ed7bbaae773c'),
    imageAlt: 'Actions communautaires',
  },
  {
    id: 'environment',
    title: 'Paix, gouvernance & environnement',
    subtitle:
      'Promouvoir la paix, la bonne gouvernance et la protection de l’environnement en RDC.',
    image: unsplash('photo-1441974231531-c6227db76b6e'),
    imageAlt: 'Forêt et environnement',
  },
] as const

export const DOMAIN_IMAGES = DOMAINS.map((text, index) => {
  const ids = [
    'photo-1573497019940-1c28c88b4f1e',
    'photo-1503676260728-1c00da094a0b',
    'photo-1529156069898-49953e39b3ac',
    'photo-1556761175-5973dc0f32e7',
    'photo-1542601906990-b46d7bbba0a0',
    'photo-1529107386315-e1a2ed48a620',
  ]
  return { text, image: unsplash(ids[index] ?? ids[0]) }
})