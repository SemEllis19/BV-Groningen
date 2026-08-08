import { Link } from 'react-router-dom'
import { Trophy, ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-ink font-body">
      <div className="max-w-3xl mx-auto px-6 sm:px-10 py-20">
        <Link to="/" className="inline-flex items-center gap-2 text-primary-dark font-medium mb-10 lift-on-hover">
          <ArrowLeft className="h-4 w-4" /> Terug naar BV Groningen
        </Link>
        <div className="flex items-center gap-2 mb-8">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-deep">
            <Trophy className="h-5 w-5 text-primary" strokeWidth={2.4} />
          </span>
          <span className="font-display font-bold text-lg">BV Groningen</span>
        </div>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-8">Algemene voorwaarden</h1>
        <div className="space-y-6 text-muted leading-relaxed">
          <p>Deze algemene voorwaarden zijn van toepassing op het lidmaatschap, trainingen en evenementen van BV Groningen.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-2">Lidmaatschap</h2>
          <p>Een lidmaatschap gaat in na aanmelding en bevestiging door de club. Opzeggen kan schriftelijk, met inachtneming van de geldende opzegtermijn.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-2">Proeftrainingen</h2>
          <p>Een gratis proeftraining is vrijblijvend en verplicht niet tot lidmaatschap. Deelname is op eigen risico.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-2">Gedragscode</h2>
          <p>Alle leden, coaches en vrijwilligers houden zich aan de gedragscode van de club en handelen met respect naar medespelers, tegenstanders en officials.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-2">Aansprakelijkheid</h2>
          <p>BV Groningen is niet aansprakelijk voor blessures of schade opgelopen tijdens trainingen, wedstrijden of clubactiviteiten, behoudens grove nalatigheid van de club.</p>
        </div>
      </div>
    </div>
  )
}
