'use client'

import { useState } from 'react'
import { ArrowLeft, Search, BookOpen, ChevronRight, HelpCircle, Shield, Map, Wrench } from 'lucide-react'

interface WikipediaOverlayProps {
  onClose: () => void
  onBackToPanel: () => void
}

interface Article {
  id: string
  title: string
  category: string
  icon: React.ElementType
  content: string
}

const ARTICULOS: Article[] = [
  {
    id: 'seguridad',
    title: 'Protocolo de Seguridad en Ruta',
    category: 'Seguridad',
    icon: Shield,
    content: 'Mantén siempre el casco puesto. Respeta las señales de tránsito. En caso de lluvia intensa, reduce la velocidad y busca un lugar seguro para resguardarte. Si te sientes en peligro, activa la alerta SOS en tu perfil.'
  },
  {
    id: 'zonas',
    title: 'Guía de Zonas de Quito',
    category: 'Geografía',
    icon: Map,
    content: 'El norte es zona comercial, el centro histórico tiene calles estrechas y peatonales, el sur es residencial y los valles (Cumbayá, Tumbaco) tienen carreteras más rápidas pero con mayor tráfico en horas pico.'
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento Básico de la Nave',
    category: 'Mecánica',
    icon: Wrench,
    content: 'Revisa la presión de los neumáticos cada semana. Mantén la cadena lubricada. Verifica los frenos antes de cada jornada. Si escuchas un ruido extraño, repórtalo en el Hangar (Canal Ryder) para que un compañero te ayude.'
  },
  {
    id: 'clima',
    title: 'Cómo leer el Clima',
    category: 'Operaciones',
    icon: HelpCircle,
    content: 'En tu mapa, el semáforo del clima te indica el riesgo: Verde (Atención) es seguro, Ámbar (Precaución) significa posible lluvia, Rojo (Alerta) es lluvia intensa. Si es rojo, considera pausar tu jornada o usar equipo impermeable.'
  },
  {
    id: 'alianza',
    title: '¿Qué es la Alianza ONE TO ONE?',
    category: 'Cultura',
    icon: BookOpen,
    content: 'No somos solo una app de delivery. Somos una hermandad de Ryders con contrato y seguridad social. La app canaliza, no gestiona. Tu trabajo es el motor de la ciudad, y la Alianza te respalda.'
  }
]

export function WikipediaOverlay({ onClose, onBackToPanel }: WikipediaOverlayProps) {
  const [busqueda, setBusqueda] = useState('')
  const [articuloAbierto, setArticuloAbierto] = useState<Article | null>(null)

  const articulosFiltrados = ARTICULOS.filter(a => 
    a.title.toLowerCase().includes(busqueda.toLowerCase()) || 
    a.category.toLowerCase().includes(busqueda.toLowerCase())
  )

  if (articuloAbierto) {
    return (
      <div className="flex h-full flex-col">
        {/* Header del artículo */}
        <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
          <button onClick={() => setArticuloAbierto(null)} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" /> Volver a la Wiki
          </button>
          <h2 className="ml-auto font-serif text-lg font-bold text-amber-400 drop-shadow-lg">
            {articuloAbierto.category}
          </h2>
        </div>
        
        {/* Contenido del artículo */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/20">
              <articuloAbierto.icon className="h-7 w-7 text-amber-400" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-white">{articuloAbierto.title}</h1>
          </div>
          <p className="text-sm leading-relaxed text-white/80">
            {articuloAbierto.content}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header del overlay */}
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
            placeholder="Buscar artículos, guías, protocolos..."
            className="w-full rounded-xl border border-white/20 bg-black/40 py-2 pl-9 pr-3 text-sm text-white placeholder:text-white/30 focus:border-amber-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Lista de artículos */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {articulosFiltrados.length === 0 ? (
          <p className="text-center text-sm text-white/50 py-8">No se encontraron artículos.</p>
        ) : (
          articulosFiltrados.map((art) => {
            const Icon = art.icon
            return (
              <button
                key={art.id}
                onClick={() => setArticuloAbierto(art)}
                className="group flex w-full items-center justify-between rounded-2xl border border-white/20 bg-black/50 p-4 text-left transition hover:border-amber-400/50 hover:bg-black/70"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 group-hover:bg-amber-500/10">
                    <Icon className="h-5 w-5 text-white/60 group-hover:text-amber-400" />
                  </div>
                  <div>
                    <p className="font-serif text-sm font-bold text-white group-hover:text-amber-400 transition">{art.title}</p>
                    <p className="text-[10px] uppercase tracking-wider text-white/40">{art.category}</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-white/30 group-hover:text-amber-400 transition" />
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}