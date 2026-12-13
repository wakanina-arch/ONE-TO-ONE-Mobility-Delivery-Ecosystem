'use client'

import { ArrowLeft, User, BarChart3, BookOpen, ChevronRight, Map as MapIcon, MapPin, Package, MessageCircle, Zap } from 'lucide-react'

interface PanelRyderOverlayProps {
  onClose: () => void
  onNavigate: (href: string) => void
}

export function PanelRyderOverlay({ onClose, onNavigate }: PanelRyderOverlayProps) {
  const items = [
    { label: 'Sectores', description: 'Cambia de zona o revisa tu cola', icon: MapPin, href: '/sectores' },
    { label: 'Pendientes', description: 'Rescata servicios atascados', icon: Package, href: '/pendientes' },
    { label: 'Telemetría', description: 'Entregas, kilómetros, ganancias', icon: BarChart3, href: '/telemetria' },
    { label: 'Canal Ryder', description: 'Frecuencia de comunicación de la alianza', icon: Zap, href: '/canal' },
    { label: 'Wiki Ryder', description: 'Consulta offline mientras esperas', icon: BookOpen, href: '/delivery/wikipedia' },
  ]

  return (
    <div className="flex h-full flex-col">
      {/* Header del overlay */}
      <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al mapa
        </button>
        <h2 className="ml-auto font-serif text-lg font-bold text-amber-400 drop-shadow-lg">
          Centro de Producción
        </h2>
      </div>

      {/* Contenido */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.href)}
              className="group flex w-full items-center justify-between rounded-2xl border border-white/20 bg-black/50 p-4 text-left shadow-lg transition hover:border-amber-400/50 hover:bg-black/70"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
                  <Icon className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="font-serif text-sm font-bold text-white drop-shadow-md">{item.label}</p>
                  <p className="text-xs text-white/90 drop-shadow-sm">{item.description}</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-white/60 group-hover:text-amber-400 transition" />
            </button>
          )
        })}
      </div>
    </div>
  )
}