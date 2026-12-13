'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, Users, Thermometer, ChevronDown } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { SECTORS, type Sector } from '@/lib/delivery/sectors-data'
import { getAllZonesWeatherWithRain, type WeatherStateWithRain, type WeatherZone } from '@/lib/delivery/weather-service'

interface SectoresOverlayProps {
  onClose: () => void
  onBackToPanel: () => void
}

interface SectorConRyders extends Sector {
  realActiveRiders: number
  ryderNumbers: string[]
}

export function SectoresOverlay({ onClose, onBackToPanel }: SectoresOverlayProps) {
  const [sectores, setSectores] = useState<SectorConRyders[]>([])
  const [weatherByZone, setWeatherByZone] = useState<Record<WeatherZone, WeatherStateWithRain> | null>(null)
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    const cargar = async () => {
      setLoading(true)
      const supabase = createClient()

      const { data: ridersData } = await supabase
        .from('riders')
        .select('zone, username')
        .eq('active', true)

      const rydersByZone: Record<string, string[]> = {}
      for (const r of ridersData || []) {
        if (r.zone && r.username) {
          if (!rydersByZone[r.zone]) rydersByZone[r.zone] = []
          const match = r.username.match(/\d+/)
          rydersByZone[r.zone].push(match ? match[0] : r.username)
        }
      }

      const sectoresConRyders = SECTORS.map((s) => ({
        ...s,
        realActiveRiders: (rydersByZone[s.name] || []).length,
        ryderNumbers: (rydersByZone[s.name] || []).sort((a, b) => a.localeCompare(b)),
      }))

      setSectores(sectoresConRyders)

      try {
        const weather = await getAllZonesWeatherWithRain()
        setWeatherByZone(weather)
      } catch (e) {
        console.error('Error cargando clima:', e)
      }

      setLoading(false)
    }
    cargar()
  }, [])

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header del overlay */}
      <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
        <button onClick={onBackToPanel} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Volver a Producción
        </button>
        <h2 className="ml-auto font-serif text-lg font-bold text-amber-400 drop-shadow-lg">Sectores</h2>
      </div>

      {/* Lista de sectores */}
      <div className="flex-1 space-y-2 overflow-y-auto p-4">
        {loading ? (
          <p className="text-center text-sm text-white/50 py-8">Cargando...</p>
        ) : (
          sectores.map((sector) => {
            const hasRyders = sector.realActiveRiders > 0
            const sectorWeather = weatherByZone?.[sector.region]
            const isExpanded = expandedId === sector.id

            return (
              <div
                key={sector.id}
                className={`overflow-hidden rounded-2xl border transition-all ${
                  isExpanded ? 'border-amber-400/40 bg-black/60' : 'border-white/20 bg-black/50'
                }`}
              >
                <button
                  onClick={() => toggleExpand(sector.id)}
                  className="flex w-full items-center justify-between p-4 text-left"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-lg">
                      {sector.type === 'metro' ? '🚇' : '🏔'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-serif text-sm font-bold text-white">
                        {sector.name}
                      </h3>
                      {sectorWeather && (
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-white/50">
                          <span className="flex items-center gap-1">
                            <Thermometer className="h-3 w-3 text-amber-400" />
                            {sectorWeather.temperature}°C
                          </span>
                          <span className="text-white/20">|</span>
                          <span className="flex items-center gap-1">
                            {sectorWeather.rainProbability}% lluvia
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                      hasRyders ? 'bg-amber-500/10' : 'bg-white/5'
                    }`}>
                      <Users className={`h-3.5 w-3.5 ${hasRyders ? 'text-amber-400' : 'text-white/40'}`} />
                      <span className={`text-sm font-bold ${hasRyders ? 'text-amber-400' : 'text-white/40'}`}>
                        {sector.realActiveRiders}
                      </span>
                    </div>
                    <ChevronDown className={`h-4 w-4 text-white/50 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {/* Lista desplegable de Ryders */}
                {isExpanded && (
                  <div className="border-t border-white/10 bg-black/20 px-4 py-3">
                    {hasRyders ? (
                      <div className="flex flex-wrap gap-2">
                        {sector.ryderNumbers.map((num) => (
                          <span key={num} className="rounded-lg bg-white/10 px-2.5 py-1 font-mono text-xs font-medium text-white/80">
                            #{num}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-xs text-white/40 py-2">Sin Ryders asignados</p>
                    )}
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}