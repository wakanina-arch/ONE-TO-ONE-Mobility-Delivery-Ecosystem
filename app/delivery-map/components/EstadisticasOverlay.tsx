'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, TrendingUp, Package, Star, Activity, MapPin, Zap } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { getPanelSession } from '@/components/PanelAccessModal'

interface EstadisticasOverlayProps {
  onClose: () => void
  onBackToPanel: () => void
}

interface Stats {
  total_deliveries: number
  rating: number
  zone: string
  vehicle_type: string
  deliveries_today: number
  earnings_today: number
}

export function EstadisticasOverlay({ onClose, onBackToPanel }: EstadisticasOverlayProps) {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cargar = async () => {
      const session = getPanelSession('rider')
      if (!session?.id) return

      const supabase = createClient()
      
      const { data: rider } = await supabase
        .from('riders')
        .select('total_deliveries, rating, zone, vehicle_type')
        .eq('id', session.id)
        .maybeSingle()

      const hoy = new Date().toISOString().split('T')[0]
      const { data: orders } = await supabase
        .from('orders')
        .select('total')
        .eq('rider_id', session.id)
        .eq('status', 'delivered')
        .gte('created_at', `${hoy}T00:00:00`)

      const earnings = orders?.reduce((acc, o) => acc + (o.total || 0), 0) || 0
      const deliveriesToday = orders?.length || 0

      if (rider) {
        setStats({
          total_deliveries: rider.total_deliveries || 0,
          rating: rider.rating || 0,
          zone: rider.zone || 'Sin zona',
          vehicle_type: rider.vehicle_type || 'Sin vehículo',
          deliveries_today: deliveriesToday,
          earnings_today: earnings,
        })
      }
      setLoading(false)
    }
    cargar()
  }, [])

  return (
    <div className="flex h-full flex-col">
      {/* Header del overlay */}
      <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
        <button onClick={onBackToPanel} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Volver a Producción
        </button>
        <h2 className="ml-auto font-serif text-lg font-bold text-amber-400 drop-shadow-lg">Telemetría</h2>
      </div>

      {/* Contenido */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading ? (
          <p className="text-center text-sm text-white/50 py-8">Cargando telemetría...</p>
        ) : stats ? (
          <>
            {/* Bloque de Ganancias y Entregas de Hoy */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/20 bg-black/50 p-4 text-center shadow-lg">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20">
                  <TrendingUp className="h-5 w-5 text-emerald-400" />
                </div>
                <p className="text-2xl font-bold text-white">${stats.earnings_today.toFixed(2)}</p>
                <p className="text-[10px] uppercase tracking-wider text-white/50">Ganancias hoy</p>
              </div>

              <div className="rounded-2xl border border-white/20 bg-black/50 p-4 text-center shadow-lg">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20">
                  <Package className="h-5 w-5 text-blue-400" />
                </div>
                <p className="text-2xl font-bold text-white">{stats.deliveries_today}</p>
                <p className="text-[10px] uppercase tracking-wider text-white/50">Entregas hoy</p>
              </div>
            </div>

            {/* Bloque de Calificación */}
            <div className="rounded-2xl border border-white/20 bg-black/50 p-4 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                  <span className="font-serif text-base font-bold text-white">Calificación Global</span>
                </div>
                <span className="text-2xl font-bold text-amber-400">{stats.rating.toFixed(1)}</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div 
                  className="h-full rounded-full bg-amber-400" 
                  style={{ width: `${(stats.rating / 5) * 100}%` }}
                />
              </div>
            </div>

            {/* Bloque de Historial Total */}
            <div className="rounded-2xl border border-white/20 bg-black/50 p-4 shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5">
                  <Activity className="h-5 w-5 text-white/60" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{stats.total_deliveries} Entregas Totales</p>
                  <p className="text-xs text-white/50">En toda la alianza</p>
                </div>
              </div>
            </div>

            {/* Bloque de Zona y Vehículo */}
            <div className="rounded-2xl border border-white/20 bg-black/50 p-4 shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5">
                  <MapPin className="h-5 w-5 text-white/60" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{stats.zone}</p>
                  <p className="text-xs text-white/50">{stats.vehicle_type}</p>
                </div>
              </div>
            </div>

            {/* Mensaje motivacional (El Ritmo del Caos) */}
            <div className="mt-2 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-center">
              <Zap className="mx-auto h-6 w-6 text-amber-400 mb-2" />
              <p className="text-sm font-bold text-amber-400">Eres el nodo que conecta la ciudad.</p>
              <p className="mt-1 text-xs text-white/60">Cada entrega mantiene el equilibrio del sistema.</p>
            </div>
          </>
        ) : (
          <p className="text-center text-sm text-white/50">No se encontraron datos.</p>
        )}
      </div>
    </div>
  )
}