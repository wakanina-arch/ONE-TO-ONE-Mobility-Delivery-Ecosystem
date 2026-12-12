'use client'

import { useState } from 'react'
import { ArrowLeft, Search, BookOpen } from 'lucide-react'
import { WikipediaHome, ARTICULOS_WIKI } from './WikipediaHome'

interface WikipediaOverlayProps {
  onClose: () => void
  onBackToPanel: () => void
}

export function WikipediaOverlay({ onClose, onBackToPanel }: WikipediaOverlayProps) {
  const [busqueda, setBusqueda] = useState('')
  const [articuloAbierto, setArticuloAbierto] = useState<string | null>(null)

  // Filtramos los artículos según la búsqueda
  const articulosFiltrados = ARTICULOS_WIKI.filter(a => 
    a.title.toLowerCase().includes(busqueda.toLowerCase()) || 
    a.category.toLowerCase().includes(busqueda.toLowerCase())
  )

  if (articuloAbierto) {
    const art = ARTICULOS_WIKI.find(a => a.id === articuloAbierto)!
    return (
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
          <button onClick={() => setArticuloAbierto(null)} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" /> Volver a la Wiki
          </button>
          <h2 className="ml-auto font-serif text-lg font-bold text-amber-400 drop-shadow-lg">
            {art.category}
          </h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${art.bg}`}>
              <art.icon className={`h-7 w-7 ${art.color}`} />
            </div>
            <h1 className="font-serif text-2xl font-bold text-white">{art.title}</h1>
          </div>
          <p className="text-sm leading-relaxed text-white/80">
            {art.content}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
        <button onClick={onBackToPanel} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Volver al Panel
        </button>
        <h2 className="ml-auto font-serif text-lg font-bold text-amber-400 drop-shadow-lg">Wiki de la Alianza</h2>
      </div>

      {/* Buscador */}
      <div className="shrink-0 border-b border-white/10 p-4 bg-black/20">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar artículos..."
            className="w-full rounded-xl border border-white/20 bg-black/40 py-2 pl-9 pr-3 text-sm text-white placeholder:text-white/30 focus:border-amber-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Índice de artículos (Home) */}
      <WikipediaHome onSelectArticle={(id) => setArticuloAbierto(id)} />
    </div>
  )
}