'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, Send, MessageCircle, Heart, Wrench, Ambulance, CloudRain, ShieldAlert, Ghost, Handshake, CloudLightning, AlertTriangle, MapPin, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { getPanelSession } from '@/components/PanelAccessModal'

interface CanalRyderOverlayProps {
  onClose: () => void
  onBackToPanel: () => void
}

interface Post {
  id: string
  content: string
  created_at: string
  type: string
  lat: number | null
  lng: number | null
  riders: {
    username: string
    avatar: string | null
  }
}

const ATAJOS = [
  { id: 'averia', icon: Wrench, label: 'Avería', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', text: 'Mi nave ha sufrido una avería. Solicito auxilio mecánico.' },
  { id: 'accidente', icon: Ambulance, label: 'Accidente', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'He sufrido un accidente. Solicito auxilio médico urgente.' },
  { id: 'delincuencia', icon: ShieldAlert, label: 'Policía', color: 'text-red-600', bg: 'bg-red-600/10', border: 'border-red-600/20', text: 'Zona peligrosa detectada. Solicito auxilio policial.' },
  { id: 'tormenta', icon: CloudRain, label: 'Tormenta', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'Imposible continuar el servicio por condiciones climáticas extremas. Suspendiendo jornada.' },
  { id: 'trafico', icon: AlertTriangle, label: 'Tráfico', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', text: 'Retraso en el servicio por bloqueo o cierre de vías.' },
  { id: 'aviso', icon: CloudLightning, label: 'Aviso', color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', text: 'Aviso de ruta: Granizo o lluvia intensa en la zona. Tomen precauciones.' },
  { id: 'apoyo', icon: Handshake, label: 'Apoyo', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'Necesito apoyo para entregar este pedido. Alguien disponible para rescatar?' },
  { id: 'fantasma', icon: Ghost, label: 'Sin Señal', color: 'text-gray-400', bg: 'bg-gray-500/10', border: 'border-gray-500/20', text: 'Me he quedado sin batería o señal. Pausa justificada.' },
]

export function CanalRyderOverlay({ onClose, onBackToPanel }: CanalRyderOverlayProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [newPost, setNewPost] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  
  const [atajoSeleccionado, setAtajoSeleccionado] = useState<typeof ATAJOS[0] | null>(null)
  const [mensajeAtajo, setMensajeAtajo] = useState('')

  useEffect(() => {
    cargarPosts()
  }, [])

  const cargarPosts = async () => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('rider_posts')
      .select(`
        id, content, created_at, type, lat, lng,
        riders ( username, avatar )
      `)
      .order('created_at', { ascending: false })
      .limit(50)

    if (!error && data) {
      setPosts(data as any)
    }
    setLoading(false)
  }

  const handlePost = async (content: string, type: string, lat?: number, lng?: number) => {
    if (!content.trim()) return
    setSending(true)
    const session = getPanelSession('rider')
    if (!session?.id) return

    const supabase = createClient()
    
    let finalLat = lat || null
    let finalLng = lng || null

    if (['averia', 'accidente', 'delincuencia'].includes(type) && navigator.geolocation) {
      try {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 })
        })
        finalLat = pos.coords.latitude
        finalLng = pos.coords.longitude
      } catch (e) {
        console.log('No se pudo obtener la ubicación')
      }
    }

    const { error } = await supabase
      .from('rider_posts')
      .insert({
        rider_id: session.id,
        content: content.trim(),
        type: type,
        lat: finalLat,
        lng: finalLng
      })

    if (!error) {
      setNewPost('')
      setAtajoSeleccionado(null)
      await cargarPosts()
    } else {
      alert('Error al publicar: ' + error.message)
    }
    setSending(false)
  }

  const abrirAtajo = (atajo: typeof ATAJOS[0]) => {
    setAtajoSeleccionado(atajo)
    setMensajeAtajo(atajo.text)
  }

  const getPostStyle = (type: string) => {
    const style = ATAJOS.find(a => a.id === type)
    if (!style) return { border: 'border-white/20', bg: 'bg-black/50', icon: MessageCircle, color: 'text-white/60' }
    return { border: style.border, bg: style.bg.replace('/10', '/20'), icon: style.icon, color: style.color }
  }

  return (
    <div className="flex h-full flex-col bg-[#0b0d0e]">
      {/* Header */}
      <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
        <button onClick={onBackToPanel} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Volver a Producción
        </button>
        <h2 className="ml-auto font-serif text-lg font-bold text-amber-400 drop-shadow-lg">Canal Ryder</h2>
      </div>

      {/* Cabecera Poética */}
      <div className="shrink-0 border-b border-white/10 bg-gradient-to-r from-amber-500/10 to-transparent p-4">
        <p className="font-serif text-xs italic leading-relaxed text-amber-200/80">
          "En un sistema caótico, el orden emerge de la comunicación entre los nodos. 
          Tu mensaje es una variable que altera la trayectoria de la Alianza."
        </p>
      </div>

      {/* INPUT DE TEXTO LIBRE */}
      <div className="shrink-0 border-b border-white/10 bg-black/20 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Transmite una variable al sistema..."
            className="flex-1 rounded-xl border border-white/20 bg-black/60 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-amber-400 focus:outline-none"
            onKeyDown={(e) => e.key === 'Enter' && handlePost(newPost, 'general')}
          />
          <button
            onClick={() => handlePost(newPost, 'general')}
            disabled={sending || !newPost.trim()}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-black transition hover:bg-amber-400 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Feed */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {loading ? (
          <p className="text-center text-sm text-white/50 py-8">Sincronizando frecuencias...</p>
        ) : posts.length === 0 ? (
          <div className="text-center py-10">
            <MessageCircle className="h-10 w-10 text-white/20 mx-auto mb-3" />
            <p className="text-sm text-white/50">El espectro está en silencio. Sé el primer atractor.</p>
          </div>
        ) : (
          posts.map((post) => {
            const style = getPostStyle(post.type)
            const Icon = style.icon
            return (
              <div key={post.id} className={`rounded-2xl border ${style.border} bg-black/50 p-4 shadow-lg relative overflow-hidden`}>
                {post.type !== 'general' && (
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${style.color.replace('text-', 'bg-')}`} />
                )}
                <div className="flex items-center gap-2 mb-2">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full ${style.bg} ${style.color} text-xs font-bold`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{post.riders?.username || 'Ryder'}</p>
                    <p className="text-[10px] text-white/40 font-mono">
                      {new Date(post.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      {post.type !== 'general' && ` · ${ATAJOS.find(a => a.id === post.type)?.label}`}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-white/90">{post.content}</p>
                
                {post.lat && post.lng && (
                  <a 
                    href={`https://www.google.com/maps?q=${post.lat},${post.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-2 inline-flex items-center gap-1 rounded-md ${style.bg} px-2 py-1 text-[10px] font-bold ${style.color} hover:underline`}
                  >
                    <MapPin className="h-3 w-3" /> Ver ubicación en mapa
                  </a>
                )}

                <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-2">
                  <button className="flex items-center gap-1 text-xs text-white/50 hover:text-amber-400 transition">
                    <Heart className="h-3.5 w-3.5" /> Resonar
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* PIE: ATAJOS EN CUADRÍCULA */}
      <div className="shrink-0 border-t border-white/10 bg-black/40 p-4">
        <div className="mb-3 flex items-center gap-2">
          <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-amber-400/80">
            Atajos
          </h3>
          <div className="h-px flex-1 bg-amber-400/20" />
        </div>

        <div className="grid grid-cols-4 gap-y-4 gap-x-2">
          {ATAJOS.map((atajo) => {
            const Icon = atajo.icon
            return (
              <button
                key={atajo.id}
                onClick={() => abrirAtajo(atajo)}
                className="group flex flex-col items-center gap-1.5 transition hover:scale-105 active:scale-95"
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${atajo.border} ${atajo.bg} ${atajo.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className={`text-[9px] font-medium ${atajo.color} text-center leading-tight`}>
                  {atajo.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* MODAL DE ATAJO */}
      {atajoSeleccionado && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-white/20 bg-[#101112] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <atajoSeleccionado.icon className={`h-5 w-5 ${atajoSeleccionado.color}`} />
                <h3 className={`font-serif text-lg font-bold ${atajoSeleccionado.color}`}>
                  {atajoSeleccionado.label}
                </h3>
              </div>
              <button onClick={() => setAtajoSeleccionado(null)} className="text-white/50 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <p className="text-xs text-white/60 mb-3">
              Puedes editar el mensaje antes de enviarlo a la red.
            </p>
            <textarea
              value={mensajeAtajo}
              onChange={(e) => setMensajeAtajo(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-white/20 bg-black/40 p-3 text-sm text-white placeholder:text-white/30 focus:border-amber-400 focus:outline-none resize-none"
            />
            
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => setAtajoSeleccionado(null)}
                className="flex-1 rounded-xl bg-white/10 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Cancelar
              </button>
              <button
                onClick={() => handlePost(mensajeAtajo, atajoSeleccionado.id)}
                disabled={sending}
                className={`flex-1 rounded-xl py-2.5 text-sm font-bold text-black transition disabled:opacity-50 ${atajoSeleccionado.color.replace('text-', 'bg-')}`}
              >
                {sending ? 'Enviando...' : 'Enviar Alerta'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}