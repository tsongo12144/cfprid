import { Link, Navigate, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { PageContainer, PageTitle, SectionCard } from '../components/PageShell'
import { getActivityById } from '../data/cfprid'

export default function ActivityDetailPage() {
  const { activityId } = useParams()
  const activity = getActivityById(activityId)

  if (!activity) {
    return <Navigate to="/activites" replace />
  }

  return (
    <>
      <Reveal variant="load">
        <div className="w-full">
          <img
            src={activity.image}
            alt={activity.imageAlt}
            className="h-[50vh] w-full object-cover"
          />
        </div>
      </Reveal>

      <PageContainer>
        <Reveal variant="load" delay={80}>
          <Link to="/activites" className="nav-link mb-6 inline-block w-auto text-sm">
            ← Retour aux activités
          </Link>
        </Reveal>

        <PageTitle centered title={activity.title} description={activity.summary} />

        <SectionCard>
          <div className="prose-block mx-auto max-w-4xl">
            {activity.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              Cette activité s&apos;inscrit dans la mission de CFPRID / RDC asbl : former,
              informer et accompagner les femmes, les jeunes filles et les personnes vulnérables
              pour une paix durable et une participation effective aux instances décisionnelles.
            </p>
          </div>
        </SectionCard>
      </PageContainer>
    </>
  )
}