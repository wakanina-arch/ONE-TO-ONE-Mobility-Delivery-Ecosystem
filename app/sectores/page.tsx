'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { SECTORS, type Sector } from '@/lib/delivery/sectors-data'
import {
  getAllZonesWeatherWithRain,
  type WeatherState,          // ← AÑADIR
  type WeatherStateWithRain,
  type WeatherZone,
} from '@/lib/delivery/weather-service'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  ArrowLeft,
  MapPin,
  Users,
  Sun,
  Moon,
  Cloud,
  CloudSun,         // ← NUEVO
  CloudRain,
  CloudRainWind,    // ← NUEVO
  CloudFog,
  Sunset,
  Sunrise,
  Thermometer,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SectorConRyders extends Sector {
  realActiveRiders: number
  ryderNumbers: string[]
}
import dynamic from 'next/dynamic'

const DynamicMap = dynamic(() => import('@/app/delivery-map/components/live-map'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0b0d0e]" />
})

// Icono Lucide según condición
function WeatherIcon({ condition }: { condition: WeatherState['condition'] }) {
  const cls = 'h-3.5 w-3.5 text-primary'
  switch (condition) {
    case 'clear-day':   return <Sun className={cls} />
    case 'clear-night': return <Moon className={cls} />
    case 'cloudy':      return <Cloud className={cls} />
    case 'rain':        return <CloudRain className={cls} />
    case 'fog':         return <CloudFog className={cls} />
    case 'sunset':      return <Sunset className={cls} />
    case 'dawn':        return <Sunrise className={cls} />
    default:            return <Sun className={cls} />
  }
}
 // Icono según probabilidad de lluvia
function RainIcon({ probability }: { probability: number }) {
  const cls = 'h-3 w-3 text-primary'

  if (probability === 0) return <Sun className={cls} />
  if (probability <= 20) return <CloudSun className={cls} />
  if (probability <= 50) return <Cloud className={cls} />
  if (probability <= 80) return <CloudRain className={cls} />
  return <CloudRainWind className={cls} />
}

export default function SectoresPage() {
  const router = useRouter()
  const [sectores, setSectores] = useState<SectorConRyders[]>([])
  const [weatherByZone, setWeatherByZone] = useState<Record<WeatherZone, WeatherStateWithRain> | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cargar = async () => {
      setLoading(true)
      const supabase = createClient()

      // 1. Traer Ryders activos
      const { data: ridersData, error } = await supabase
        .from('riders')
        .select('zone, username')
        .eq('active', true)

      if (error) {
        console.error('Error cargando riders:', error)
      }

      // 2. Agrupar por zona
      const rydersByZone: Record<string, string[]> = {}
      for (const r of ridersData || []) {
        if (r.zone && r.username) {
          if (!rydersByZone[r.zone]) rydersByZone[r.zone] = []
          const match = r.username.match(/\d+/)
          const num = match ? match[0] : r.username
          rydersByZone[r.zone].push(num)
        }
      }

      // 3. Combinar con SECTORS
      const sectoresConRyders: SectorConRyders[] = SECTORS.map((s) => {
        const nums = rydersByZone[s.name] || []
        return {
          ...s,
          realActiveRiders: nums.length,
          ryderNumbers: nums.sort((a, b) => a.localeCompare(b)),
        }
      })

      setSectores(sectoresConRyders)

      // 4. Cargar clima de las 4 zonas en paralelo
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

  const toggleExpand = (sectorId: string) => {
    setExpandedId((prev) => (prev === sectorId ? null : sectorId))
  }

  const totalRyders = sectores.reduce((acc, s) => acc + s.realActiveRiders, 0)

  // Etiqueta de región
  const regionLabel: Record<WeatherZone, string> = {
    norte: 'Norte',
    centro: 'Centro',
    sur: 'Sur',
    valles: 'Valles',
  }

      return (
    <div className="relative min-h-screen bg-[#0b0d0e]">
      {/* Fondo: el mapa real */}
      <div className="absolute inset-0 z-0">
        <DynamicMap
          sectorId="1" // Puedes pasar el sector que quieras, o el del Ryder
          activeOrder={null}
          showOnlyTask={false}
        />
      </div>
      
      {/* Overlay de cristal con la ventana de Sectores */}
      <div className="relative z-10 flex h-[calc(100vh-4rem)] flex-col items-center justify-center p-4 pt-16">
  <div className="mt-16 flex h-[70vh] w-full max-w-md flex-col overflow-hidden rounded-3xl bg-black/60 shadow-2xl backdrop-blur-2xl">
          
          {/* Header del overlay */}
          <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
            <Button
  variant="ghost"
  size="icon"
  onClick={() => {
    sessionStorage.setItem('abrirOverlayAlVolver', 'true')
    router.back()
  }}
  className="h-8 w-8 text-white/60 hover:bg-white/10 hover:text-white"
>
  <ArrowLeft className="h-4 w-4" />
</Button>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-400" />
              <span className="text-sm font-bold text-white">Sectores de Quito</span>
            </div>
            <div className="ml-auto flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1">
              <Users className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-sm font-bold text-amber-400">{totalRyders}</span>
            </div>
          </div>

          {/* Lista de sectores (scrollable) */}
          <div className="flex-1 space-y-2 overflow-y-auto p-4">
            {loading ? (
              <div className="py-12 text-center">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
                <p className="mt-2 text-sm text-white/50">Cargando sectores...</p>
              </div>
            ) : (
              sectores.map((sector) => {
                const isExpanded = expandedId === sector.id
                const hasRyders = sector.realActiveRiders > 0
                const sectorIcon = sector.type === 'metro' ? '🚇' : '🏔'
                const sectorWeather = weatherByZone?.[sector.region]

                return (
                  <div
                    key={sector.id}
                    onClick={() => toggleExpand(sector.id)}
                    className={`cursor-pointer overflow-hidden rounded-2xl border transition-all ${
  isExpanded
    ? 'border-amber-400/40 bg-black/50'
    : 'border-white/20 bg-black/50 hover:border-amber-400/50 hover:bg-black/70'
}`}
                  >
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-lg">
                          {sectorIcon}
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
                                <RainIcon probability={sectorWeather.rainProbability} />
                                {sectorWeather.rainProbability}%
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 ${
                        hasRyders ? 'bg-amber-500/10' : 'bg-white/5'
                      }`}>
                        <Users className={`h-3.5 w-3.5 ${hasRyders ? 'text-amber-400' : 'text-white/40'}`} />
                        <span className={`text-sm font-bold ${hasRyders ? 'text-amber-400' : 'text-white/40'}`}>
                          {sector.realActiveRiders}
                        </span>
                      </div>
                    </div>
                    {isExpanded && (
                      <div className="border-t border-white/10 bg-black/20 px-4 py-3">
                        {hasRyders ? (
                          <div className="space-y-1.5">
                            {sector.ryderNumbers.map((num) => (
                              <div key={num} className="flex items-center gap-3 pl-2">
                                <span className="text-xs text-white/30">#</span>
                                <span className="font-mono text-sm font-medium text-white/80">{num}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="py-2 text-center text-xs text-white/40">Sin Ryders asignados</p>
                        )}
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}