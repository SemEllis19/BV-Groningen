import { Link } from 'react-router-dom'
import { Trophy, ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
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
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-8">Privacybeleid</h1>
        <div className="space-y-6 text-muted leading-relaxed">
          <p>BV Groningen hecht grote waarde aan de bescherming van jouw persoonsgegevens. In dit privacybeleid leggen we uit welke gegevens we verzamelen, waarom, en hoe we deze beschermen.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-2">Welke gegevens verzamelen wij</h2>
          <p>Wanneer je ons aanmeldformulier invult, verzamelen we je naam, e-mailadres, telefoonnummer, postcode en de inhoud van je bericht, inclusief eventueel bijgevoegde bestanden.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-2">Waarom wij deze gegevens verzamelen</h2>
          <p>We gebruiken je gegevens uitsluitend om contact met je op te nemen over je aanmelding of proeftraining. We delen jouw gegevens niet met derden voor marketingdoeleinden.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-2">Bewaartermijn</h2>
          <p>We bewaren je gegevens niet langer dan noodzakelijk is voor het doel waarvoor ze zijn verzameld, tenzij we wettelijk verplicht zijn ze langer te bewaren.</p>
          <h2 className="font-display font-bold text-xl text-ink mt-8 mb-2">Jouw rechten</h2>
          <p>Je hebt het recht om je gegevens in te zien, te corrigeren of te laten verwijderen. Neem hiervoor contact met ons op via info@bvgroningen.nl.</p>
        </div>
      </div>
    </div>
  )
}
