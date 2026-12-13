'use client'

import { useState } from 'react'
import {
  ArrowLeft, Search, ChevronRight, Shield, Map, Wrench,
  HelpCircle, Zap, Gamepad2, ExternalLink,
} from 'lucide-react'

interface WikipediaOverlayProps {
  onClose: () => void
  onBackToPanel: () => void
}

const ARTICULOS = [
  {
    id: 'seguridad',
    title: 'Protocolos de Seguridad',
    category: 'Seguridad y prevención',
    icon: Shield,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    content: `• ANTES DE SALIR: casco certificado y abrochado; revisa luces, frenos, neumáticos y carga. No trabajes con fatiga ni bajo efectos de alcohol o drogas.
• EN RUTA: respeta señales y límites; mantén distancia, hazte visible y evita aceras, maniobras bruscas y puntos ciegos de vehículos grandes.
• DE NOCHE: prioriza vías iluminadas y conocidas; reduce velocidad en cruces y zonas de poca visibilidad.
• INCIDENTE: detente en lugar seguro, comparte ubicación y pide ayuda al Canal Ryder. Ante peligro inmediato, contacta emergencias.
• AMENAZA O ROBO: no te enfrentes ni arriesgues tu integridad por el pedido o el vehículo. Aléjate y reporta.`,
  },
  {
    id: 'zonas',
    title: 'Geografía Zonal de Quito',
    category: 'Geografía, geoturismo y logística',
    icon: Map,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    content: `• NORTE: La Carolina, Iñaquito y Jipijapa concentran oficinas, comercio y transporte; prevé congestión en accesos y avenidas principales.
• CENTRO HISTÓRICO: calles estrechas, pendientes, adoquín y áreas peatonales. Confirma accesos permitidos y respeta restricciones.
• SUR: Quitumbe y otros nodos combinan terminales, comercio y zonas residenciales. Planifica el último tramo y confirma el punto de entrega.
• VALLES: Cumbayá y Tumbaco tienen corredores de alta demanda; considera pendientes, lluvia, neblina y cambios de velocidad.
• ORIENTACIÓN: usa parques, mercados y estaciones como referencias. Verifica dirección, acceso y ubicación del cliente: el pin no siempre señala la entrada.`,
  },
  {
    id: 'mantenimiento',
    title: 'Ingeniería y Mantenimiento de la Nave',
    category: 'Mecánica y mantenimiento',
    icon: Wrench,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    content: `• INSPECCIÓN DIARIA: revisa presión y estado de neumáticos, frenos, luces, dirección, reflectantes y fijación de carga. Sigue las presiones del fabricante.
• FRENOS: comprueba tacto y respuesta. Ante pérdida de eficacia, fuga, vibración o ruido anormal, no salgas: solicita revisión.
• CADENA: si tu vehículo la utiliza, revisa tensión, desgaste y lubricación según el manual y las condiciones de uso. Evita contaminar discos y pastillas.
• ELÉCTRICA: inspecciona conectores y cableado. Usa cargador autorizado; evita golpes, calor extremo y humedad en conexiones. Sigue el manual de batería.
• AVERÍA: detente fuera del tráfico y solicita asistencia. No improvises reparaciones en frenos, dirección o sistema eléctrico.`,
  },
  {
    id: 'clima',
    title: 'Inteligencia Climatológica y Conducción',
    category: 'Climatología y operaciones',
    icon: HelpCircle,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    content: `• CONSULTA: revisa temperatura, lluvia, viento, visibilidad y alertas oficiales antes y durante la jornada. El tiempo puede variar entre sectores y por altitud.
• LLUVIA: reduce velocidad, aumenta distancia y frena con suavidad. Evita pintura vial, tapas metálicas, charcos y zonas inundadas.
• TORMENTA O GRANIZO: busca refugio firme, lejos de árboles, postes, cauces y pasos inferiores inundables. No te detengas bajo estructuras inestables.
• NEBLINA: usa luces adecuadas, baja velocidad y amplía distancia. Si no puedes ver y ser visto, detente fuera de la calzada.
• SOL Y ALTITUD: hidrátate y protege piel y ojos. Los cambios de temperatura pueden ser rápidos. El color del mapa es una alerta operativa, no un aviso oficial.`,
  },
  {
    id: 'alianza',
    title: 'Gestión de la Teoría del Caos',
    category: 'Cultura y economía social',
    icon: Zap,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    content: `• RED DE APOYO: Ryder, comercios y clientes forman una red interdependiente. La coordinación y la información fiable mejoran el servicio y reducen riesgos.
• COOPERACIÓN: comparte incidencias y rutas seguras; ayuda sin exponerte. Ante avería o accidente, prioriza la seguridad y activa asistencia.
• ECONOMÍA SOLIDARIA: el comercio local, el trato justo y la colaboración fortalecen el ecosistema. La transparencia en tarifas, tiempos y responsabilidades evita conflictos.
• DERECHOS: consulta contrato, condiciones, cobertura y vías de reclamación. Verifica qué prestaciones corresponden a tu vínculo; no las des por supuestas.
• CULTURA RYDER: respeto, corresponsabilidad, inclusión y cuidado del espacio público.`,
  },
]

const JUEGO_DEL_DIA = {
  title: 'Juego Wiki del Día: ¿Qué fue primero?',
  description: 'Pon a prueba tu conocimiento del mundo.',
  url: 'https://thewikigame.yfranco.com/es',
}

export function WikipediaOverlay({ onClose, onBackToPanel }: WikipediaOverlayProps) {
  const [busqueda, setBusqueda] = useState('')
  const [articuloAbierto, setArticuloAbierto] = useState<(typeof ARTICULOS)[number] | null>(null)
  const [mostrarJuego, setMostrarJuego] = useState(false)

  const articulosFiltrados = ARTICULOS.filter((articulo) =>
    articulo.title.toLowerCase().includes(busqueda.toLowerCase()) ||
    articulo.category.toLowerCase().includes(busqueda.toLowerCase()) ||
    articulo.content.toLowerCase().includes(busqueda.toLowerCase())
  )

  if (mostrarJuego) {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
          <button onClick={() => setMostrarJuego(false)} className="flex items-center gap-2 text-sm text-white/80 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Volver al conocimiento
          </button>
          <span className="ml-auto flex items-center gap-2 text-sm font-semibold text-purple-300">
            <Gamepad2 className="h-4 w-4" /> Juego Ryder
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">
          <iframe
            src={JUEGO_DEL_DIA.url}
            title="Juego Wiki del Día"
            className="min-h-0 w-full flex-1 border-0 bg-white"
            allow="fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/10 bg-black/30 px-3 py-2">
            <p className="text-xs text-white/60">Si el juego no carga aquí, ábrelo en una pestaña aparte.</p>
            <a href={JUEGO_DEL_DIA.url} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-purple-400/30 px-2.5 py-1.5 text-xs font-medium text-purple-200 transition hover:bg-purple-400/10">
              Abrir aparte <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    )
  }

  if (articuloAbierto) {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
          <button onClick={() => setArticuloAbierto(null)} className="flex items-center gap-2 text-sm text-white/80 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Volver al conocimiento
          </button>
          <h2 className="ml-auto text-right font-serif text-sm font-bold text-amber-400 drop-shadow-lg">{articuloAbierto.category}</h2>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
          <div className="mb-4 flex items-center gap-4">
            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${articuloAbierto.bg}`}>
              <articuloAbierto.icon className={`h-7 w-7 ${articuloAbierto.color}`} />
            </div>
            <h1 className="font-serif text-xl font-bold text-white">{articuloAbierto.title}</h1>
          </div>
          <p className="whitespace-pre-line text-sm leading-relaxed text-white/80">{articuloAbierto.content}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
        <button onClick={onBackToPanel} className="flex items-center gap-2 text-sm text-white/80 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Volver a Producción
        </button>
        <h2 className="ml-auto text-right font-serif text-base font-bold text-amber-400 drop-shadow-lg">Wiki Ryder</h2>
      </div>

      <div className="shrink-0 border-b border-white/10 bg-black/20 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Busca un protocolo, zona o duda..."
            className="w-full rounded-xl border border-white/20 bg-black/40 py-2 pl-9 pr-3 text-sm text-white placeholder:text-white/30 focus:border-amber-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-4">
        <div className="mb-2 flex items-center gap-2">
          <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-amber-400/80">Conocimiento</h3>
          <div className="h-px flex-1 bg-amber-400/20" />
        </div>

        {articulosFiltrados.length === 0 ? (
          <p className="py-8 text-center text-sm text-white/50">No se encontraron artículos.</p>
        ) : (
          articulosFiltrados.map((articulo) => {
            const Icon = articulo.icon
            return (
              <button key={articulo.id} onClick={() => setArticuloAbierto(articulo)} className="group flex w-full items-center justify-between rounded-2xl border border-white/20 bg-black/50 p-4 text-left transition hover:border-amber-400/50 hover:bg-black/70">
                <div className="flex min-w-0 items-center gap-3">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${articulo.bg}`}>
                    <Icon className={`h-5 w-5 ${articulo.color}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white transition group-hover:text-amber-400">{articulo.title}</p>
                    <p className="text-[10px] uppercase tracking-wider text-white/40">{articulo.category}</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-white/30 transition group-hover:text-amber-400" />
              </button>
            )
          })
        )}

        <div className="mb-2 mt-6 flex items-center gap-2">
          <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-purple-400/80">Entrena tu mente</h3>
          <div className="h-px flex-1 bg-purple-400/20" />
        </div>

        <button type="button" onClick={() => setMostrarJuego(true)} className="group flex w-full items-center justify-between rounded-2xl border border-white/20 bg-black/50 p-4 text-left transition hover:border-purple-400/50 hover:bg-black/70">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10">
              <Gamepad2 className="h-5 w-5 text-purple-400" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white transition group-hover:text-purple-400">{JUEGO_DEL_DIA.title}</p>
              <p className="text-[10px] uppercase tracking-wider text-white/40">{JUEGO_DEL_DIA.description}</p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-white/30 transition group-hover:text-purple-400" />
        </button>

        <p className="px-1 pb-2 pt-2 text-center text-[10px] leading-relaxed text-white/35">
          Utiliza el juego únicamente cuando estés detenido y disponible para hacerlo con seguridad.
        </p>
      </div>
    </div>
  )
}
