import type { CarouselSlide } from '../components/Carousel'
import {
  ACTIVITIES,
  DOMAINS,
  GENERAL_OBJECTIVE,
  HERO_SLIDES,
  MISSION,
  ORG,
  SPECIFIC_OBJECTIVES,
  VALUES,
  VISION,
} from './cfprid'
import { unsplash } from '../lib/images'

export const ABOUT_SLIDES: CarouselSlide[] = [
  HERO_SLIDES[0],
  {
    id: 'about-tagline',
    title: ORG.shortName,
    subtitle: ORG.tagline,
    image: unsplash('photo-1573496359142-b8d87734a21a'),
    imageAlt: 'Femmes engagées',
  },
  {
    id: 'about-values',
    title: 'Nos valeurs',
    subtitle: VALUES.join(' · '),
    image: unsplash('photo-1529070538774-1843cb3265df'),
    imageAlt: 'Valeurs CFPRID',
  },
]

export const ACTIVITY_SLIDES: CarouselSlide[] = ACTIVITIES.map((activity) => ({
  id: activity.id,
  image: activity.image,
  imageAlt: activity.imageAlt,
  title: activity.title,
  subtitle: 'Nos activités — CFPRID / RDC asbl',
}))

export const ENGAGEMENT_SLIDES: CarouselSlide[] = [
  {
    id: 'eng-general',
    title: 'Objectif général',
    subtitle: GENERAL_OBJECTIVE,
    image: unsplash('photo-1559027615-cd4628902d4a'),
    imageAlt: 'Objectif général',
  },
  {
    id: 'eng-vision',
    title: 'Vision',
    subtitle: VISION,
    image: unsplash('photo-1573497019940-1c28c88b4f1e'),
    imageAlt: 'Vision',
  },
  {
    id: 'eng-mission',
    title: 'Mission',
    subtitle: MISSION,
    image: unsplash('photo-1503676260728-1c00da094a0b'),
    imageAlt: 'Mission',
  },
  {
    id: 'eng-domains',
    title: "Domaines d'intervention",
    subtitle: DOMAINS[0],
    image: unsplash('photo-1542601906990-b46d7bbba0a0'),
    imageAlt: 'Domaines',
  },
]

export const CONTACT_SLIDES: CarouselSlide[] = [
  {
    id: 'merci',
    title: 'MERCI',
    subtitle:
      'Merci pour votre soutien à la promotion des droits humains, de la paix et de la participation des femmes et des jeunes filles en RDC.',
    image: unsplash('photo-1488521787991-ed7bbaae773c'),
    imageAlt: 'Merci',
  },
  {
    id: 'contact-collectif',
    title: 'Contactez-nous',
    subtitle: ORG.fullName,
    image: unsplash('photo-1529156069898-49953e39b3ac'),
    imageAlt: 'Contact',
  },
]

export const HOME_SLIDES: CarouselSlide[] = [...HERO_SLIDES]

/** Mixed highlights for home section 4 preview */
export const HOME_HIGHLIGHTS = [
  { label: 'Objectif général', text: GENERAL_OBJECTIVE },
  { label: 'Vision', text: VISION },
  ...SPECIFIC_OBJECTIVES.slice(0, 2).map((text) => ({
    label: 'Objectif spécifique',
    text,
  })),
] as const