'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, RotateCcw, Trophy, Clock, Move, Shield, MapPin, Wrench, CloudRain, AlertTriangle, Bike, Utensils, Flame, Droplets, Mountain } from 'lucide-react'

interface JuegoMemoriaProps {
  onClose: () => void
}

type Nivel = 'facil' | 'normal' | 'dificil'

const CONFIG_NIVELES: Record<Nivel, { columnas: number, parejas: number, tiempo: number, nombre: string }> = {
  facil: { columnas: 3, parejas: 3, tiempo: 60, nombre: 'Fácil' },
  normal: { columnas: 4, parejas: 6, tiempo: 120, nombre: 'Normal' },
  dificil: { columnas: 4, parejas: 8, tiempo: 180, nombre: 'Difícil' },
}

const ICONOS_TEMATICOS = [
  { icon: Shield, color: 'text-emerald-400' },
  { icon: MapPin, color: 'text-blue-400' },
  { icon: Wrench, color: 'text-orange-400' },
  { icon: CloudRain, color: 'text-cyan-400' },
  { icon: AlertTriangle, color: 'text-red-400' },
  { icon: Bike, color: 'text-purple-400' },
  { icon: Utensils, color: 'text-amber-400' },
  { icon: Flame, color: 'text-red-500' },
  { icon: Droplets, color: 'text-blue-500' },
  { icon: Mountain, color: 'text-emerald-500' },
]

interface Carta {
  id: number
  iconoIndex: number
  volteada: boolean
  emparejada: boolean
}

export function JuegoMemoria({ onClose }: JuegoMemoriaProps) {
  const [nivel, setNivel] = useState<Nivel>('normal')
  const [cartas, setCartas] = useState<Carta[]>([])
  const [seleccionadas, setSeleccionadas] = useState<number[]>([])
  const [movimientos, setMovimientos] = useState(0)
  const [tiempoRestante, setTiempoRestante] = useState(0)
  const [jugando, setJugando] = useState(false)
  const [ganado, setGanado] = useState(false)
  const [perdido, setPerdido] = useState(false)

  const config = CONFIG_NIVELES[nivel]

  // Iniciar juego
  const iniciarJuego = () => {
    const parejasSeleccionadas = ICONOS_TEMATICOS.slice(0, config.parejas)
    const pares = [...parejasSeleccionadas, ...parejasSeleccionadas].map((item, index) => ({
      id: index,
      iconoIndex: ICONOS_TEMATICOS.indexOf(item),
      volteada: false,
      emparejada: false,
    }))
    const barajadas = pares.sort(() => Math.random() - 0.5)
    
    setCartas(barajadas)
    setSeleccionadas([])
    setMovimientos(0)
    setTiempoRestante(config.tiempo)
    setJugando(true)
    setGanado(false)
    setPerdido(false)
  }

  // Temporizador
  useEffect(() => {
    if (!jugando || ganado || perdido) return

    const interval = setInterval(() => {
      setTiempoRestante((prev) => {
        if (prev <= 1) {
          setPerdido(true)
          setJugando(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [jugando, ganado, perdido])

  // Verificar victoria
  useEffect(() => {
    if (cartas.length > 0 && cartas.every(c => c.emparejada)) {
      setGanado(true)
      setJugando(false)
    }
  }, [cartas])

  const voltearCarta = (id: number) => {
    if (seleccionadas.length === 2 || !jugando) return

    const nuevasCartas = cartas.map(c => 
      c.id === id ? { ...c, volteada: true } : c
    )
    setCartas(nuevasCartas)

    const nuevasSeleccionadas = [...seleccionadas, id]
    setSeleccionadas(nuevasSeleccionadas)

    if (nuevasSeleccionadas.length === 2) {
      setMovimientos(m => m + 1)
      const [id1, id2] = nuevasSeleccionadas
      const carta1 = nuevasCartas.find(c => c.id === id1)!
      const carta2 = nuevasCartas.find(c => c.id === id2)!

      if (carta1.iconoIndex === carta2.iconoIndex) {
        setTimeout(() => {
          setCartas(prev => prev.map(c => 
            c.id === id1 || c.id === id2 ? { ...c, emparejada: true } : c
          ))
          setSeleccionadas([])
        }, 500)
      } else {
        setTimeout(() => {
          setCartas(prev => prev.map(c => 
            c.id === id1 || c.id === id2 ? { ...c, volteada: false } : c
          ))
          setSeleccionadas([])
        }, 800)
      }
    }
  }

  const formatearTiempo = (segundos: number) => {
    const min = Math.floor(segundos / 60)
    const seg = segundos % 60
    return `${min}:${seg.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex h-full flex-col bg-[#0b0d0e]">
      {/* Header del juego */}
      <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
        <button onClick={onClose} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Volver a la Wiki
        </button>
        <div className="ml-auto flex items-center gap-4">
          <span className="flex items-center gap-1 text-xs text-white/60">
            <Move className="h-3.5 w-3.5" /> {movimientos}
          </span>
          <span className={`flex items-center gap-1 text-xs font-bold ${tiempoRestante < 30 ? 'text-red-400' : 'text-emerald-400'}`}>
            <Clock className="h-3.5 w-3.5" /> {formatearTiempo(tiempoRestante)}
          </span>
        </div>
      </div>

      {/* Selector de nivel */}
      {!jugando && !ganado && !perdido && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-6">
          <div className="text-center">
            <h2 className="font-serif text-2xl font-bold text-white mb-2">Desafío Ryder</h2>
            <p className="text-sm text-white/60">Encuentra las parejas de iconos. Elige tu nivel.</p>
          </div>
          <div className="flex gap-3">
            {(Object.keys(CONFIG_NIVELES) as Nivel[]).map((n) => (
              <button
                key={n}
                onClick={() => setNivel(n)}
                className={`rounded-xl border px-4 py-3 text-sm font-bold transition ${
                  nivel === n
                    ? 'border-amber-400 bg-amber-500/20 text-amber-400'
                    : 'border-white/20 bg-black/40 text-white/60 hover:border-white/40'
                }`}
              >
                {CONFIG_NIVELES[n].nombre}
              </button>
            ))}
          </div>
          <button
            onClick={iniciarJuego}
            className="rounded-xl bg-amber-500 px-8 py-3 font-bold text-black transition hover:bg-amber-400"
          >
            Comenzar
          </button>
        </div>
      )}

      {/* Tablero de juego */}
      {jugando && (
        <div className="flex-1 overflow-y-auto p-4">
          <div className={`grid gap-2 mx-auto max-w-sm`} style={{ gridTemplateColumns: `repeat(${config.columnas}, 1fr)` }}>
            {cartas.map((carta) => {
              const iconData = ICONOS_TEMATICOS[carta.iconoIndex]
              const Icon = iconData.icon
              return (
                <button
                  key={carta.id}
                  onClick={() => !carta.volteada && !carta.emparejada && voltearCarta(carta.id)}
                  className={`flex aspect-square items-center justify-center rounded-xl text-3xl transition-all duration-300 ${
                    carta.volteada || carta.emparejada
                      ? 'bg-amber-500/20 border border-amber-400/50'
                      : 'bg-black/50 border border-white/20 hover:bg-black/70'
                  } ${carta.emparejada ? 'opacity-40' : ''}`}
                >
                  {carta.volteada || carta.emparejada ? (
                    <Icon className={`h-8 w-8 ${iconData.color}`} />
                  ) : (
                    <span className="text-white/30 text-xl">?</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Victoria o Derrota */}
      {(ganado || perdido) && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-4">
          {ganado ? (
            <>
              <Trophy className="h-16 w-16 text-amber-400" />
              <h2 className="font-serif text-2xl font-bold text-white">¡Felicidades!</h2>
              <p className="text-sm text-white/60">Completado en {movimientos} movimientos y {formatearTiempo(config.tiempo - tiempoRestante)}.</p>
            </>
          ) : (
            <>
              <Clock className="h-16 w-16 text-red-400" />
              <h2 className="font-serif text-2xl font-bold text-white">¡Se acabó el tiempo!</h2>
              <p className="text-sm text-white/60">Inténtalo de nuevo. La práctica hace al maestro.</p>
            </>
          )}
          <button 
            onClick={iniciarJuego}
            className="flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-bold text-black transition hover:bg-amber-400"
          >
            <RotateCcw className="h-4 w-4" /> Jugar de nuevo
          </button>
          <button 
            onClick={() => { setJugando(false); setGanado(false); setPerdido(false); }}
            className="text-sm text-white/50 hover:text-white transition"
          >
            Cambiar de nivel
          </button>
        </div>
      )}
    </div>
  )
}