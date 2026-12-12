'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft, ExternalLink, BookOpen } from 'lucide-react'

export default function WikipediaPage() {
  const router = useRouter()

  return (
    <div className="flex h-screen flex-col bg-[#0b0d0e] text-white">
      {/* Header con botón de volver */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101112]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <button 
            onClick={() => router.push('/delivery')} 
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white/10 transition text-white/60 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <BookOpen className="h-5 w-5 text-amber-400" />
          <span className="font-serif text-lg font-bold text-white">Wikipedia</span>
          
          {/* Botón para abrir en una pestaña nueva (por si el iframe falla) */}
          <a 
            href="https://es.wikipedia.org/wiki/Wikipedia:Portada" 
            target="_blank" 
            rel="noopener noreferrer"
            className="ml-auto flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Abrir en pestaña
          </a>
        </div>
      </header>

      {/* Iframe con la Wikipedia real */}
      <main className="flex-1 bg-white">
        <iframe
          src="https://es.wikipedia.org/wiki/Wikipedia:Portada"
          className="h-full w-full border-0"
          title="Wikipedia en español"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          loading="lazy"
        />
      </main>
    </div>
  )
}