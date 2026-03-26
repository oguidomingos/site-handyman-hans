import { Wrench } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-gray-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center">
        <a href="#" className="flex items-center gap-2 text-base font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
            <Wrench className="h-4 w-4 text-white" />
          </span>
          Handyman Hans
        </a>
        <p className="text-sm text-gray-500">
          Serving Raleigh, NC &amp; surrounding areas with dependable handyman services.
        </p>
        <div className="flex gap-6 text-xs text-gray-600">
          <a href="#services" className="transition-colors hover:text-gray-400">Services</a>
          <a href="#about" className="transition-colors hover:text-gray-400">About</a>
          <a href="#contact" className="transition-colors hover:text-gray-400">Contact</a>
        </div>
        <p className="text-xs text-gray-700">
          &copy; {year} Handyman Hans. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
