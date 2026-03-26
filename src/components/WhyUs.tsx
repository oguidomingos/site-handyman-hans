import { Layers, Star, ShieldCheck, DollarSign } from 'lucide-react'

const reasons = [
  {
    icon: Layers,
    title: 'Wide Range of Skills',
    desc: 'From painting and carpentry to plumbing and electrical — one handyman handles it all.',
  },
  {
    icon: Star,
    title: '75 Nextdoor Faves',
    desc: 'Trusted and recommended by dozens of neighbors right here in Raleigh.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest & Dependable',
    desc: 'Shows up on time, communicates clearly, and finishes the job right the first time.',
  },
  {
    icon: DollarSign,
    title: 'Fair Pricing',
    desc: 'Transparent quotes with no hidden fees — quality work at a price that makes sense.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="relative bg-gray-900/40 py-24 lg:py-32">
      {/* Subtle top border glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-600/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">Why Homeowners Choose Hans</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Reliable Work You Can Count On
          </h2>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(r => (
            <div key={r.title} className="text-center">
              <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-400">
                <r.icon className="h-7 w-7" />
              </span>
              <h3 className="text-base font-bold text-white">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
