import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Michelle T.',
    location: 'North Raleigh',
    text: "Hans repaired our deck and repainted the entire back porch. He was on time, professional, and the finished work looks incredible. We've already booked him for our next project.",
  },
  {
    name: 'David K.',
    location: 'Cary, NC',
    text: "Needed a handful of things done — new light fixtures, a leaky faucet, and some trim work. Hans handled it all in one visit. Fair price, no fuss, and everything works perfectly.",
  },
  {
    name: 'Sarah M.',
    location: 'Wake Forest',
    text: "I found Hans on Nextdoor and I'm so glad I did. He pressure washed our driveway and cleaned out the dryer vent. Honest, reliable, and does excellent work. Highly recommended!",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-gray-900/40 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-600/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">Testimonials</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            What Homeowners Say
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map(r => (
            <div
              key={r.name}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-7"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-400 text-brand-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-gray-300">"{r.text}"</p>
              <div className="mt-5 border-t border-white/5 pt-4">
                <p className="text-sm font-semibold text-white">{r.name}</p>
                <p className="text-xs text-gray-500">{r.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
