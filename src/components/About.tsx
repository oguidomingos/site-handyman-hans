import { Wrench, MapPin, Phone } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="relative bg-gray-950 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left visual */}
          <div className="relative flex items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-brand-600/10 blur-[80px]" />
            <div className="relative flex h-72 w-72 items-center justify-center rounded-3xl border border-white/5 bg-white/[0.02] sm:h-80 sm:w-80">
              <Wrench className="h-28 w-28 text-brand-500/40" strokeWidth={1} />
              <div className="absolute -right-3 -top-3 rounded-xl border border-white/10 bg-gray-900 px-4 py-2 text-sm font-semibold text-brand-300 shadow-lg">
                75 Faves
              </div>
              <div className="absolute -bottom-3 -left-3 flex items-center gap-1.5 rounded-xl border border-white/10 bg-gray-900 px-4 py-2 text-sm text-gray-400 shadow-lg">
                <MapPin className="h-3.5 w-3.5 text-brand-400" />
                Raleigh, NC
              </div>
            </div>
          </div>

          {/* Right copy */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">About Hans</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Meet Your Neighborhood Handyman
            </h2>
            <div className="mt-6 space-y-4 text-gray-400 leading-relaxed">
              <p>
                Hans Lang has been serving homeowners across the Raleigh, NC area with dependable, high-quality handyman services. What started as helping neighbors with small repairs grew into a full-service operation built on trust, skill, and word-of-mouth referrals.
              </p>
              <p>
                With expertise spanning painting, carpentry, electrical, plumbing, pressure washing, appliance repair, and more, Hans brings a rare breadth of skill to every job. No need to call three different contractors — one call to Hans covers it.
              </p>
              <p>
                With 75 Faves on Nextdoor and a growing list of satisfied customers, Hans's reputation speaks for itself: honest work, fair prices, and a handyman you can actually rely on.
              </p>
            </div>
            <a
              href="tel:+19196324852"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
            >
              <Phone className="h-4 w-4" />
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
