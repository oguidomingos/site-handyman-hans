import { Phone, ArrowRight, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-gray-950 pt-20">
      {/* Background grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Gradient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5 text-center">
        {/* Badge */}
        <div className="animate-fade-in mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-brand-600/30 bg-brand-600/10 px-4 py-1.5 text-sm text-brand-300">
          <Star className="h-3.5 w-3.5 fill-brand-400 text-brand-400" />
          75 Nextdoor Faves&nbsp;&middot;&nbsp;Raleigh, NC
        </div>

        <h1 className="animate-fade-in-up mx-auto max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Raleigh's Go-To{' '}
          <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
            Handyman
          </span>
        </h1>

        <p className="animate-fade-in-up-delay mx-auto mt-5 max-w-xl text-lg leading-relaxed text-gray-400">
          From painting and carpentry to plumbing and electrical — one reliable call covers it all. Honest work, fair pricing, no runaround.
        </p>

        <div className="animate-fade-in-up-delay mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="tel:+19196324852"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-500 hover:shadow-brand-500/30"
          >
            <Phone className="h-4 w-4" />
            Call (919) 632-4852
          </a>
          <a
            href="#services"
            className="group inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-semibold text-gray-300 transition-all hover:border-white/20 hover:text-white"
          >
            View Services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Trust strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-widest text-gray-500">
          <span>Painting</span>
          <span className="hidden sm:inline text-gray-700">|</span>
          <span>Carpentry</span>
          <span className="hidden sm:inline text-gray-700">|</span>
          <span>Plumbing</span>
          <span className="hidden sm:inline text-gray-700">|</span>
          <span>Electrical</span>
          <span className="hidden sm:inline text-gray-700">|</span>
          <span>Pressure Washing</span>
        </div>
      </div>
    </section>
  )
}
