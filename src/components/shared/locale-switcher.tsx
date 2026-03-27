'use client'

import { useState, useRef, useEffect } from 'react'
import { Globe } from 'lucide-react'

const locales = [
  { code: 'pt-br', label: 'Portugues', flag: '🇧🇷' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
] as const

export function LocaleSwitcher() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState<string>('pt-br')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stored = localStorage.getItem('locale')
    if (stored === 'en' || stored === 'pt-br') {
      setCurrent(stored)
    }
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function switchLocale(locale: string) {
    setCurrent(locale)
    localStorage.setItem('locale', locale)
    setOpen(false)
    window.location.reload()
  }

  const currentLocale = locales.find((l) => l.code === current) ?? locales[0]

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
        aria-label="Change language"
      >
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline">{currentLocale.flag}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-36 rounded-lg border border-white/10 bg-black/95 backdrop-blur-xl py-1 shadow-xl z-50">
          {locales.map((locale) => (
            <button
              key={locale.code}
              onClick={() => switchLocale(locale.code)}
              className={`flex w-full items-center gap-2 px-3 py-2 text-sm transition-colors ${
                current === locale.code
                  ? 'text-purple-400 bg-purple-500/10'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span>{locale.flag}</span>
              <span>{locale.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
