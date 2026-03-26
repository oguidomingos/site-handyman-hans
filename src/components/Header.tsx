import { Wrench, Phone, Menu, X } from 'lucide-react'
import { useState } from 'react'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-gray-950/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
            <Wrench className="h-5 w-5 text-white" />
          </span>
          Handyman Hans
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm text-gray-400 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="tel:+19196324852"
          className="hidden items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-500 md:inline-flex"
        >
          <Phone className="h-4 w-4" />
          (919) 632-4852
        </a>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="text-gray-400 md:hidden" aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-white/5 bg-gray-950/95 px-5 pb-5 pt-3 md:hidden">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-gray-300 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+19196324852"
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            (919) 632-4852
          </a>
        </nav>
      )}
    </header>
  )
}
