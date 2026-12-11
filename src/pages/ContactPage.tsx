import ContactForm from '../components/ContactForm'
import Reveal from '../components/Reveal'
import {
  FullWidthSlider,
  PageContainer,
  PageTitle,
  SectionCard,
} from '../components/PageShell'
import { CONTACT, ORG } from '../data/cfprid'
import { CONTACT_SLIDES } from '../data/slides'

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&hl=fr&z=15&output=embed`

export default function ContactPage() {
  return (
    <>
      <FullWidthSlider slides={CONTACT_SLIDES} autoplay={false} />

      <PageContainer>
        <PageTitle
          centered
          title="Contact"
          description="Échangez avec CFPRID / RDC asbl et rejoignez nos actions pour la paix et les droits humains."
        />

        <SectionCard>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <Reveal>
              <div>
                <p className="font-semibold text-slate-900">{ORG.shortName}</p>
                <p className="mt-3 leading-relaxed text-slate-700">{ORG.fullName}</p>
                <address className="mt-6 space-y-2 text-sm not-italic text-slate-700">
                  <p>{CONTACT.addressLine}</p>
                  <p>{CONTACT.region}</p>
                  <p>
                    <a className="nav-link inline-block w-auto" href={`mailto:${CONTACT.email}`}>
                      {CONTACT.email}
                    </a>
                  </p>
                  <p>
                    <a
                      className="nav-link inline-block w-auto"
                      href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                    >
                      {CONTACT.phone}
                    </a>
                  </p>
                </address>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <iframe
                title="Carte Google Maps — CFPRID / RDC asbl"
                className="map-embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={mapSrc}
              />
            </Reveal>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-10">
            <ContactForm />
          </div>

          <p className="mx-auto mt-10 max-w-3xl border-t border-slate-200 pt-10 text-center leading-relaxed text-slate-700">
            <span className="text-label block">Merci</span>
            <span className="mt-3 block">
              Merci pour votre intérêt et votre soutien à la promotion des droits humains, à la
              paix et à la participation des femmes, des jeunes filles et des personnes vulnérables
              dans les instances décisionnelles en RDC.
            </span>
          </p>
        </SectionCard>
      </PageContainer>
    </>
  )
}