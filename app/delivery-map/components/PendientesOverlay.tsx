'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, MapPin, Clock, DollarSign, Package } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { Order } from '@/lib/delivery/delivery-models'

interface PendientesOverlayProps {
  onClose: () => void
  onBackToPanel: () => void
  onSelectOrder: (order: Order) => void
}

interface PendingOrderItem {
  id: string
  restaurant: string
  customer: string
  total: number
  status: string
  created_at: string
  merchant_id: string
  pickup_lat: number
  pickup_lng: number
  dropoff_lat: number
  dropoff_lng: number
}

export function PendientesOverlay({ onClose, onBackToPanel, onSelectOrder }: PendientesOverlayProps) {
  const [pendientes, setPendientes] = useState<PendingOrderItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cargarPendientes = async () => {
      const supabase = createClient()
      
      // Buscamos pedidos en 'preparing', 'ready' o 'picked_up' que no tengan Ryder asignado
            const { data, error } = await supabase
  .from('orders')
  .select(`
    id, status, total, delivery_address, delivery_lat, delivery_lng, created_at, merchant_id,
    merchants!inner ( name, sector, address, lat, lng )
  `)
  .in('status', ['preparing', 'ready', 'picked_up']) // <-- Los estados activos
  .is('rider_id', null)
  .order('created_at', { ascending: true })

      if (error) {
        console.error('Error cargando pendientes:', error)
        setLoading(false)
        return
      }
      console.log('🔍 Pendientes encontrados:', data)

      if (data) {
        const mapped: PendingOrderItem[] = data.map((o: any) => {
          const merchant = Array.isArray(o.merchants) ? o.merchants[0] : o.merchants
          return {
            id: o.id,
            restaurant: merchant?.name || 'Comercio',
            customer: o.delivery_address || 'Cliente',
            total: o.total || 0,
            status: o.status,
            created_at: o.created_at,
            merchant_id: o.merchant_id,
            pickup_lat: merchant?.lat || -0.1807,
            pickup_lng: merchant?.lng || -78.4803,
            dropoff_lat: o.delivery_lat || -0.18,
            dropoff_lng: o.delivery_lng || -78.48,
          }
        })
        setPendientes(mapped)
      }
      setLoading(false)
    }

    cargarPendientes()
  }, [])

  const handleSelect = (item: PendingOrderItem) => {
    // Mapeamos al tipo Order que espera el mapa
        const order: Order = {
      id: item.id,
      restaurant: item.restaurant,
      customer: item.customer,
      pickup: { name: item.restaurant, lat: item.pickup_lat, lng: item.pickup_lng },
      dropoff: { name: item.customer, lat: item.dropoff_lat, lng: item.dropoff_lng },
    }
    onSelectOrder(order)
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header del overlay */}
      <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
        <button onClick={onBackToPanel} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Volver a Producción
        </button>
        <h2 className="ml-auto font-serif text-lg font-bold text-amber-400 drop-shadow-lg">Pendientes</h2>
      </div>

      {/* Lista de pedidos */}
      <div className="flex-1 space-y-2 overflow-y-auto p-4">
        {loading ? (
          <p className="text-center text-sm text-white/50 py-8">Buscando servicios pendientes...</p>
        ) : pendientes.length === 0 ? (
          <div className="text-center py-10">
            <Package className="h-10 w-10 text-white/20 mx-auto mb-3" />
            <p className="text-sm text-white/50">No hay servicios pendientes en este momento.</p>
          </div>
        ) : (
          pendientes.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/20 bg-black/50 transition hover:border-amber-400/40 hover:bg-black/70"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <span className="font-mono font-bold text-white text-sm">
                  #{item.id.slice(-6).toUpperCase()}
                </span>
                <span className="text-sm font-bold text-emerald-400 flex items-center gap-1">
                  <DollarSign className="h-3.5 w-3.5" />
                  {item.total.toFixed(2)}
                </span>
              </div>
              <div className="p-4 space-y-2 text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-amber-400 shrink-0" />
                  <span className="truncate">Recoger en: <strong className="text-white">{item.restaurant}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-400 shrink-0" />
                  <span className="truncate">Entregar en: {item.customer}</span>
                </div>
              </div>
              <div className="p-4 pt-0">
                <button
                  onClick={() => handleSelect(item)}
                  className="w-full rounded-xl bg-amber-500 py-2.5 text-sm font-bold text-black transition hover:bg-amber-400"
                >
                  Rescatar Pedido
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}