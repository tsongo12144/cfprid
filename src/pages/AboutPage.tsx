import type { ReactNode } from 'react'
import MediaSection from '../components/MediaSection'
import {
  FullWidthSlider,
  PageContainer,
  PageTitle,
  SectionCard,
} from '../components/PageShell'
import { ABOUT_COPY } from '../data/copy'
import {
  ORG_CHART_LEVELS,
  ORG_CHART_OVERSIGHT,
  ORG_CHART_STAFF,
  ORG,
} from '../data/cfprid'
import { ABOUT_SLIDES } from '../data/slides'
import { unsplash } from '../lib/images'

function FlowNode({ sigle, label }: { sigle: string; label: string }) {
  return (
    <div className="border border-slate-200 px-3 py-2 text-center">
      <p className="font-bold text-slate-900">{sigle}</p>
      <p className="text-[0.65rem] leading-tight text-slate-600">{label}</p>
    </div>
  )
}

function Row({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={className}>{children}</div>
}

export default function AboutPage() {
  const allRoles = [...ORG_CHART_LEVELS, ...ORG_CHART_STAFF, ...ORG_CHART_OVERSIGHT]

  return (
    <>
      <FullWidthSlider slides={ABOUT_SLIDES} />

      <PageContainer>
        <PageTitle
          centered
          title="À propos"
          description="Identité du collectif, structure et valeurs de CFPRID / RDC asbl."
        />

        <SectionCard>
          <MediaSection
            image={unsplash('photo-1529070538774-1843cb3265df')}
            imageAlt="Collectif CFPRID"
            imagePosition="left"
          >
            <p className="text-center text-base leading-relaxed text-slate-600 lg:text-left">
              {ABOUT_COPY.identite.lead}
            </p>
            <p className="mt-4 font-semibold text-slate-900">{ORG.fullName}</p>
            <p className="mt-3 text-sm text-slate-500">({ORG.acronymNote})</p>
            <p className="mt-4 leading-relaxed text-slate-700">{ORG.tagline}</p>
            <div className="prose-block mt-5">
              {ABOUT_COPY.identite.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <p className="mt-4 border-l-2 border-amber-500 pl-4 text-sm leading-relaxed text-slate-600">
              {ABOUT_COPY.identite.closing}
            </p>
          </MediaSection>

          <div className="mt-10 border-t border-slate-200 pt-10">
            <p className="mx-auto mb-6 max-w-3xl text-center text-base leading-relaxed text-slate-600">
              {ABOUT_COPY.valeurs.intro}
            </p>
            <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
              {ABOUT_COPY.valeurs.details.map((item) => (
                <li
                  key={item.name}
                  className="border-l-2 border-amber-500 py-1 pl-4 text-left"
                >
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
              {ABOUT_COPY.valeurs.closing}
            </p>
          </div>
        </SectionCard>

        <SectionCard title="Structure & gouvernance">
          <div className="prose-block mx-auto mb-6 max-w-3xl text-center">
            <p className="text-slate-600">{ABOUT_COPY.organigramme.lead}</p>
            {ABOUT_COPY.organigramme.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="text-sm text-slate-600">{ABOUT_COPY.organigramme.closing}</p>
          </div>
          <p className="mb-4 text-center text-sm font-medium text-slate-600">
            A.G → C.A → C → D.A.F → [ C.P | C.F | C.L | S.P ], avec C.C, H et C.O
            aux niveaux de contrôle et de suivi.
          </p>
          <Row className="mx-auto grid max-w-4xl gap-2 sm:grid-cols-4">
            {ORG_CHART_LEVELS.map((level) => (
              <FlowNode key={level.sigle} sigle={level.sigle} label={level.label} />
            ))}
          </Row>
          <Row className="mx-auto mt-3 grid max-w-4xl gap-2 sm:grid-cols-4">
            {ORG_CHART_STAFF.map((role) => (
              <FlowNode key={role.sigle} sigle={role.sigle} label={role.label} />
            ))}
          </Row>
          <Row className="mx-auto mt-3 grid max-w-3xl gap-2 sm:grid-cols-3">
            {ORG_CHART_OVERSIGHT.map((role) => (
              <FlowNode key={role.sigle} sigle={role.sigle} label={role.label} />
            ))}
          </Row>

          <p className="mx-auto mt-10 mb-6 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
            {ABOUT_COPY.legende.lead} {ABOUT_COPY.legende.paragraph} {ABOUT_COPY.legende.extra}
          </p>
          <dl className="mx-auto grid max-w-4xl gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            {allRoles.map((item) => (
              <div key={item.sigle} className="grid grid-cols-[4rem_1fr] gap-2 text-left">
                <dt className="font-bold text-slate-900">{item.sigle}</dt>
                <dd className="text-slate-600">{item.label}</dd>
              </div>
            ))}
          </dl>
        </SectionCard>
      </PageContainer>
    </>
  )
}