import { Paintbrush, Fence, Droplets, Hammer, Zap, WashingMachine } from 'lucide-react'

const services = [
  {
    icon: Paintbrush,
    title: 'Painting',
    desc: 'Interior & exterior painting with clean edges and lasting finishes for every room or surface.',
  },
  {
    icon: Fence,
    title: 'Porch & Decks',
    desc: 'Deck building, porch repair, staining, and sealing — built solid for years of outdoor enjoyment.',
  },
  {
    icon: Droplets,
    title: 'Pressure Washing',
    desc: 'Driveways, siding, decks, and walkways restored to like-new condition with professional-grade equipment.',
  },
  {
    icon: Hammer,
    title: 'Carpentry & Trim',
    desc: 'Custom trim, baseboard installation, shelving, door hanging, and fine woodworking throughout your home.',
  },
  {
    icon: Zap,
    title: 'Electrical & Plumbing',
    desc: 'Fixture installs, outlet swaps, faucet replacements, water heaters, and everyday repairs done right.',
  },
  {
    icon: WashingMachine,
    title: 'Appliance Repair',
    desc: 'Washer, dryer, HVAC service, dryer duct cleaning, and water heater maintenance to keep things running.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative bg-gray-950 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">What We Do</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Full-Service Handyman Solutions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            One phone call, one trusted professional — covering the wide range of repairs and improvements your home needs.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] p-7 transition-all hover:border-brand-600/30 hover:bg-brand-600/5"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/10 text-brand-400 transition-colors group-hover:bg-brand-600/20">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
