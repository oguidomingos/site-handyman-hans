import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative bg-gray-950 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center">
        {/* Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/8 blur-[100px]" />

        <div className="relative rounded-3xl border border-white/5 bg-white/[0.02] px-8 py-16 sm:px-14 lg:py-20">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to Get It Done?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Whether it's one small fix or a full to-do list, Hans is ready to help.
            Call today for a free estimate — no pressure, no obligation.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:+19196324852"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-500 hover:shadow-brand-500/30"
            >
              <Phone className="h-4 w-4" />
              Call (919) 632-4852
            </a>
            <a
              href="mailto:Handymanhans19@gmail.com"
              className="group inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-semibold text-gray-300 transition-all hover:border-white/20 hover:text-white"
            >
              Email Hans
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
