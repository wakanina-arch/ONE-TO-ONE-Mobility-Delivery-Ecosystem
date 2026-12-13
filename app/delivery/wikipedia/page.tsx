'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ExternalLink, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { getPanelSession } from '@/components/PanelAccessModal'
import { avatars } from '@/lib/models/avatar'

export default function WikipediaPage() {
  const router = useRouter()
  const [riderAvatar, setRiderAvatar] = useState<string | null>(null)

  useEffect(() => {
    const cargarAvatar = async () => {
      const s = getPanelSession('rider')
      if (!s?.id) return
      
      if (s.avatar) setRiderAvatar(s.avatar)

      const supabase = createClient()
      const { data } = await supabase
        .from('riders')
        .select('avatar')
        .eq('id', s.id)
        .maybeSingle()
      
      if (data?.avatar) setRiderAvatar(data.avatar)
    }
    void cargarAvatar()
  }, [])

  const avatarData = avatars.find((a) => a.id === riderAvatar)

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* HEADER: Volver a la izquierda, título centrado y casco a la derecha */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex w-24 shrink-0 items-center justify-start">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/delivery')}
              className="h-10 w-10"
              aria-label="Volver"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </div>

          <h1 className="min-w-0 flex-1 truncate px-2 text-center font-serif text-lg font-bold text-foreground">
            Wikipedia
          </h1>

                    <div className="flex items-center justify-end shrink-0">
            {avatarData ? (
              <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden">
                <div className="absolute inset-2 rounded-full bg-primary/20 blur-md" />
                <img
                  src={avatarData.imagePath}
                  alt={avatarData.name}
                  className="relative h-full w-full scale-[3.2] object-contain"
                />
              </div>
            ) : (
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden">
                <span className="text-3xl">🚴</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-lg space-y-3 px-4 py-4">
        {/* Tarjeta que envuelve el iframe */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {/* Cabecera de la tarjeta */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-border">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BookOpen className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-foreground">Enciclopedia Libre</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  El conocimiento que te mantiene en movimiento
                </span>
              </span>
            </div>
            
            {/* Botón de Abrir en pestaña (ahora dentro de la tarjeta) */}
            <a
              href="https://es.wikipedia.org/wiki/Wikipedia:Portada"
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Abrir
            </a>
          </div>

          {/* Iframe con la Wikipedia real */}
          <div className="aspect-[4/5] w-full bg-white sm:aspect-video">
            <iframe
              src="https://es.wikipedia.org/wiki/Wikipedia:Portada"
              className="h-full w-full border-0"
              title="Wikipedia en español"
              sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              loading="lazy"
            />
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Si el contenido no carga, usa el botón «Abrir» para verlo en una pestaña nueva.
        </p>
      </main>
    </div>
  )
}