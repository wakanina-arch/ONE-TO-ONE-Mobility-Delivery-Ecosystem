'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronDown, Shield, Activity, Heart, User } from 'lucide-react'

interface RiderProfilePanelProps {
  onClose: () => void
}

export function RyderProfilePanel({ onClose }: RiderProfilePanelProps) {
  const [expandido, setExpandido] = useState({
    personal: true,
    salud: false,
    seguridad: false,
  })

  const toggleExpandido = (seccion: keyof typeof expandido) => {
    setExpandido((prev) => ({ ...prev, [seccion]: !prev[seccion] }))
  }

  return (
    <div className="flex h-full flex-col bg-[#0b0d0e] text-white">
      {/* Header del panel (solo la flecha para volver al mapa) */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" /> Volver al mapa
        </button>
        <h2 className="ml-auto font-serif text-lg font-bold text-amber-400">Área Personal</h2>
      </div>

      {/* Contenido scrollable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Sección: Datos Personales */}
        <div className="rounded-2xl border border-white/10 bg-[#101112]">
          <button
            onClick={() => toggleExpandido('personal')}
            className="flex w-full items-center justify-between p-4"
          >
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-amber-400" />
              <h3 className="font-serif text-base font-semibold">Datos Personales</h3>
            </div>
            <ChevronDown className={`h-4 w-4 text-white/50 transition-transform ${expandido.personal ? 'rotate-180' : ''}`} />
          </button>
          {expandido.personal && (
            <div className="border-t border-white/10 p-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-white/50">Nombre</span>
                <span className="font-medium">Juan Pérez</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Cédula</span>
                <span className="font-medium">1234567890</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Teléfono</span>
                <span className="font-medium">0987654321</span>
              </div>
            </div>
          )}
        </div>

        {/* Sección: Salud */}
        <div className="rounded-2xl border border-white/10 bg-[#101112]">
          <button
            onClick={() => toggleExpandido('salud')}
            className="flex w-full items-center justify-between p-4"
          >
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-amber-400" />
              <h3 className="font-serif text-base font-semibold">Salud</h3>
            </div>
            <ChevronDown className={`h-4 w-4 text-white/50 transition-transform ${expandido.salud ? 'rotate-180' : ''}`} />
          </button>
          {expandido.salud && (
            <div className="border-t border-white/10 p-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-white/50">Tipo de sangre</span>
                <span className="font-medium">O+</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Contacto de emergencia</span>
                <span className="font-medium">+593987654321</span>
              </div>
              <div className="mt-2 rounded-xl bg-red-500/10 p-3 text-center">
                <p className="text-xs font-bold text-red-400">🚨 EMERGENCIA SOS</p>
                <p className="text-[10px] text-white/50 mt-1">Pulsa para alertar a tu contacto</p>
              </div>
            </div>
          )}
        </div>

        {/* Sección: Seguridad y Finanzas */}
        <div className="rounded-2xl border border-white/10 bg-[#101112]">
          <button
            onClick={() => toggleExpandido('seguridad')}
            className="flex w-full items-center justify-between p-4"
          >
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-amber-400" />
              <h3 className="font-serif text-base font-semibold">Seguridad y Finanzas</h3>
            </div>
            <ChevronDown className={`h-4 w-4 text-white/50 transition-transform ${expandido.seguridad ? 'rotate-180' : ''}`} />
          </button>
          {expandido.seguridad && (
            <div className="border-t border-white/10 p-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-white/50">Seguridad Social (IESS)</span>
                <span className="font-medium">1234567890</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Cuenta Bancaria</span>
                <span className="font-medium">**** 4321</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}