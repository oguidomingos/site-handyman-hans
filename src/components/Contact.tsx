import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const info = [
  { icon: Phone, label: 'Phone', value: '(919) 632-4852', href: 'tel:+19196324852' },
  { icon: Mail, label: 'Email', value: 'Handymanhans19@gmail.com', href: 'mailto:Handymanhans19@gmail.com' },
  { icon: MapPin, label: 'Service Area', value: 'Raleigh, NC & Surrounding Areas', href: undefined },
  { icon: Clock, label: 'Availability', value: 'Mon – Sat · 7 AM – 6 PM', href: undefined },
]

export default function Contact() {
  return (
    <section id="contact" className="relative bg-gray-900/40 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-600/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">Get in Touch</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Contact Handyman Hans
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Have a project in mind? Reach out today for a free, no-obligation estimate.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-5 sm:grid-cols-2">
          {info.map(i => {
            const Inner = (
              <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:border-brand-600/30 hover:bg-brand-600/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-400">
                  <i.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{i.label}</p>
                  <p className="mt-1 text-sm font-medium text-white">{i.value}</p>
                </div>
              </div>
            )
            return i.href ? (
              <a key={i.label} href={i.href} className="block">
                {Inner}
              </a>
            ) : (
              <div key={i.label}>{Inner}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
