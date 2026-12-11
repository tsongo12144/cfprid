import {
  FullWidthSlider,
  PageContainer,
  PageTitle,
  SectionCard,
} from '../components/PageShell'
import {
  DOMAIN_IMAGES,
  GENERAL_OBJECTIVE,
  MISSION,
  SPECIFIC_OBJECTIVES,
  VISION,
} from '../data/cfprid'
import { ENGAGEMENT_SLIDES } from '../data/slides'

export default function EngagementsPage() {
  return (
    <>
      <FullWidthSlider slides={ENGAGEMENT_SLIDES} />

      <PageContainer>
        <PageTitle
          centered
          title="Nos engagements"
          description="Objectifs, vision, mission et domaines d'intervention de CFPRID / RDC asbl."
        />

        <SectionCard>
          <p className="text-label">Objectif général</p>
          <p className="mt-2 leading-relaxed text-slate-700">{GENERAL_OBJECTIVE}</p>
          <p className="text-label mt-8">Objectifs spécifiques</p>
          <ul className="mt-3 space-y-2">
            {SPECIFIC_OBJECTIVES.map((item) => (
              <li key={item} className="border-b border-slate-100 py-3 text-slate-700">
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-6 border-t border-slate-200 pt-10 lg:grid-cols-2">
            <div>
              <p className="text-label">Vision</p>
              <p className="mt-2 leading-relaxed text-slate-700">{VISION}</p>
            </div>
            <div>
              <p className="text-label">Mission</p>
              <p className="mt-2 leading-relaxed text-slate-700">{MISSION}</p>
            </div>
          </div>
          <p className="text-label mt-10 border-t border-slate-200 pt-10">
            Domaines d&apos;intervention
          </p>
          <ul className="mt-6 grid gap-8 lg:grid-cols-2">
            {DOMAIN_IMAGES.map((item) => (
              <li key={item.text} className="border-b border-slate-200 pb-6">
                <img
                  src={item.image}
                  alt={item.text}
                  className="aspect-video w-full object-cover"
                  loading="lazy"
                />
                <p className="pt-4 text-sm leading-relaxed text-slate-700">{item.text}</p>
              </li>
            ))}
          </ul>
        </SectionCard>
      </PageContainer>
    </>
  )
}