import { Link } from 'react-router-dom'
import MediaSection from '../components/MediaSection'
import {
  FullWidthSlider,
  PageContainer,
  SectionCard,
} from '../components/PageShell'
import { ABOUT_COPY, HOME_COPY, VALUE_BLURBS } from '../data/copy'
import { ORG, VALUES } from '../data/cfprid'
import { HOME_HIGHLIGHTS, HOME_SLIDES } from '../data/slides'
import { unsplash } from '../lib/images'

const HOME_IMAGES = {
  presentation: unsplash('photo-1529070538774-1843cb3265df'),
  qui: unsplash('photo-1573496359142-b8d87734a21a'),
  liens: unsplash('photo-1488521787991-ed7bbaae773c'),
} as const

export default function HomePage() {
  return (
    <>
      <FullWidthSlider slides={HOME_SLIDES} />

      <PageContainer>
        <SectionCard revealDelay={0}>
          <MediaSection
            image={HOME_IMAGES.presentation}
            imageAlt="Présentation CFPRID"
            imagePosition="left"
          >
            <p className="text-center text-base leading-relaxed text-slate-600 lg:text-left">
              {HOME_COPY.presentation.lead}
            </p>
            <p className="mt-4 text-lg font-semibold text-slate-900">{ORG.shortName}</p>
            <p className="mt-3 leading-relaxed text-slate-700">{ORG.fullName}</p>
            <p className="mt-2 text-sm text-slate-500">({ORG.acronymNote})</p>
            <div className="prose-block mt-5">
              {HOME_COPY.presentation.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </MediaSection>

          <div className="mt-10 border-t border-slate-200 pt-10">
            <MediaSection
              image={HOME_IMAGES.qui}
              imageAlt="Femmes pour la paix"
              imagePosition="right"
            >
              <p className="text-center text-base leading-relaxed text-slate-600 lg:text-left">
                {HOME_COPY.qui.lead}
              </p>
              <p className="mt-4 leading-relaxed text-slate-700">{ORG.tagline}</p>
              <div className="prose-block mt-4">
                {HOME_COPY.qui.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-600">{HOME_COPY.qui.valueNote}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {VALUES.map((value) => (
                  <li key={value} className="border-l-2 border-amber-500 pl-3 text-slate-700">
                    <span className="font-semibold text-slate-900">{value}</span>
                    <p className="mt-1 text-sm text-slate-600">
                      {VALUE_BLURBS[value] ??
                        ABOUT_COPY.valeurs.details.find((d) => d.name === value)?.text}
                    </p>
                  </li>
                ))}
              </ul>
            </MediaSection>
          </div>
        </SectionCard>

        <SectionCard revealDelay={120}>
          <MediaSection
            image={HOME_IMAGES.liens}
            imageAlt="Actions communautaires"
            imagePosition="left"
          >
            <p className="text-center text-base leading-relaxed text-slate-600 lg:text-left">
              {HOME_COPY.liens.lead}
            </p>
            <div className="prose-block mt-4">
              {HOME_COPY.liens.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link to="/activites" className="btn-primary">
                Nos activités
              </Link>
              <Link to="/engagements" className="btn-secondary">
                Nos engagements
              </Link>
              <Link to="/a-propos" className="btn-secondary">
                À propos
              </Link>
            </div>
          </MediaSection>

          <div className="mt-10 border-t border-slate-200 pt-10">
            <p className="mx-auto mb-6 max-w-3xl text-center text-base text-slate-600">
              {HOME_COPY.bref.lead}
            </p>
            <ul className="mx-auto grid max-w-4xl gap-4">
              {HOME_HIGHLIGHTS.map((item) => (
                <li
                  key={`${item.label}-${item.text.slice(0, 24)}`}
                  className="border-b border-slate-100 pb-4 text-center sm:text-left"
                >
                  <p className="text-label">{item.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-slate-600">
              {HOME_COPY.bref.footer}
            </p>
          </div>
        </SectionCard>
      </PageContainer>
    </>
  )
}