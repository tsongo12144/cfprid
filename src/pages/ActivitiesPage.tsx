import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import {
  FullWidthSlider,
  PageContainer,
  PageTitle,
  SectionCard,
} from '../components/PageShell'
import { ACTIVITIES_COPY } from '../data/copy'
import { ACTIVITIES, ACTIVITY_DETAILS } from '../data/cfprid'
import { ACTIVITY_SLIDES } from '../data/slides'

export default function ActivitiesPage() {
  return (
    <>
      <FullWidthSlider slides={ACTIVITY_SLIDES} autoplayMs={7000} />

      <PageContainer>
        <PageTitle centered title="Nos activités" description={ACTIVITIES_COPY.lead} />

        <SectionCard>
          <div className="prose-block mx-auto max-w-4xl text-center">
            {ACTIVITIES_COPY.apercu.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p>{ACTIVITIES_COPY.liste.lead}</p>
          </div>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {ACTIVITIES.map((activity, index) => {
              const details = ACTIVITY_DETAILS[activity.id]
              return (
                <Reveal key={activity.id} delay={index * 70}>
                  <article className="border-b border-slate-200 pb-6">
                    <img
                      src={activity.image}
                      alt={activity.imageAlt}
                      className="aspect-16/10 w-full object-cover"
                      loading={index < 4 ? 'eager' : 'lazy'}
                    />
                    <div className="pt-4">
                      <h2 className="card-title">{activity.title}</h2>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {details.summary}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {details.paragraphs[0]}
                      </p>
                      <Link
                        to={`/activites/${activity.id}`}
                        className="btn-secondary mt-4 inline-flex"
                      >
                        Voir plus
                      </Link>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <div className="prose-block mx-auto mt-12 max-w-4xl border-t border-slate-200 pt-10 text-center">
            <p className="text-sm text-slate-600">{ACTIVITIES_COPY.liste.footer}</p>
            {ACTIVITIES_COPY.communautaire.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="font-bold tracking-wide text-slate-900 uppercase">
              Merci — {ACTIVITIES_COPY.communautaire.merci}
            </p>
          </div>
        </SectionCard>
      </PageContainer>
    </>
  )
}