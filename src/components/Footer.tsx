import { Link } from 'react-router-dom'
import { ORG } from '../data/cfprid'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-slate-900">{ORG.shortName}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{ORG.fullName}</p>
          </div>
          <div>
            <p className="text-sm font-bold tracking-wide text-slate-900 uppercase">
              Merci
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Merci pour votre soutien à la promotion des droits humains, de la paix et
              de la participation des femmes et des jeunes filles en RDC.
            </p>
          </div>
          <div className="md:text-right">
            <Link to="/contact" className="nav-link inline-block w-auto text-sm">
              Nous contacter
            </Link>
          </div>
        </div>
        <p className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {ORG.shortName}. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}