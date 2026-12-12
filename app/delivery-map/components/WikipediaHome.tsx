'use client'

import { BookOpen, Shield, Map, Wrench, HelpCircle, ChevronRight, GraduationCap, AlertTriangle } from 'lucide-react'

interface WikipediaHomeProps {
  onSelectArticle: (articleId: string) => void
}

export const ARTICULOS_WIKI = [
  {
    id: 'seguridad',
    title: 'Protocolo de Seguridad en Ruta',
    category: 'Seguridad',
    icon: Shield,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    content: 'Mantén siempre el casco puesto. Respeta las señales de tránsito...'
  },
  {
    id: 'zonas',
    title: 'Guía de Zonas de Quito',
    category: 'Geografía',
    icon: Map,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    content: 'El norte es zona comercial, el centro histórico...'
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento Básico de la Nave',
    category: 'Mecánica',
    icon: Wrench,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    content: 'Revisa la presión de los neumáticos cada semana...'
  },
  {
    id: 'clima',
    title: 'Cómo leer el Clima',
    category: 'Operaciones',
    icon: HelpCircle,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    content: 'En tu mapa, el semáforo del clima te indica el riesgo...'
  },
  {
    id: 'alianza',
    title: '¿Qué es la Alianza ONE TO ONE?',
    category: 'Cultura',
    icon: GraduationCap,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    content: 'No somos solo una app de delivery...'
  },
  {
    id: 'crisis',
    title: 'Gestión de Crisis (El Caos)',
    category: 'Operaciones',
    icon: AlertTriangle,
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    content: 'Cuando el sistema colapsa, la comunicación es la clave...'
  }
]

export function WikipediaHome({ onSelectArticle }: WikipediaHomeProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2">
      {ARTICULOS_WIKI.map((art) => {
        const Icon = art.icon
        return (
          <button
            key={art.id}
            onClick={() => onSelectArticle(art.id)}
            className="group flex w-full items-center justify-between rounded-2xl border border-white/20 bg-black/50 p-4 text-left transition hover:border-amber-400/50 hover:bg-black/70"
          >
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${art.bg}`}>
                <Icon className={`h-5 w-5 ${art.color}`} />
              </div>
              <div>
                <p className="font-serif text-sm font-bold text-white group-hover:text-amber-400 transition">{art.title}</p>
                <p className="text-[10px] uppercase tracking-wider text-white/40">{art.category}</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-white/30 group-hover:text-amber-400 transition" />
          </button>
        )
      })}
    </div>
  )
}