'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, Send, MessageCircle, Heart, Shield } from 'lucide-react'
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
  sector: string | null
  riders: {
    username: string
    avatar: string | null
  }
}

export function CanalRyderOverlay({ onClose, onBackToPanel }: CanalRyderOverlayProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [newPost, setNewPost] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    const cargarPosts = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('rider_posts')
        .select(`
          id, content, created_at, sector,
          riders ( username, avatar )
        `)
        .order('created_at', { ascending: false })
        .limit(50)

      if (!error && data) {
        setPosts(data as any)
      }
      setLoading(false)
    }
    cargarPosts()
  }, [])

  const handlePost = async () => {
    if (!newPost.trim()) return
    setSending(true)
    const session = getPanelSession('rider')
    if (!session?.id) return

    const supabase = createClient()
    const { error } = await supabase
      .from('rider_posts')
      .insert({
        rider_id: session.id,
        content: newPost.trim(),
        sector: 'General'
      })

    if (!error) {
      setNewPost('')
      // Recargar posts
      const { data } = await supabase
        .from('rider_posts')
        .select(`
          id, content, created_at, sector,
          riders ( username, avatar )
        `)
        .order('created_at', { ascending: false })
        .limit(50)
      if (data) setPosts(data as any)
    }
    setSending(false)
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header del overlay */}
      <div className="flex shrink-0 items-center gap-3 border-b border-white/20 px-4 py-3">
        <button onClick={onBackToPanel} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Volver al Panel
        </button>
        <div className="ml-auto flex items-center gap-2">
          <Shield className="h-5 w-5 text-amber-400" />
          <h2 className="font-serif text-lg font-bold text-amber-400 drop-shadow-lg">
            Canal Social Ryder
          </h2>
        </div>
      </div>

      {/* Formulario de nueva publicación */}
      <div className="shrink-0 border-b border-white/10 p-4 bg-black/20">
        <div className="flex gap-2">
          <input
            type="text"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Comparte una ruta, un aviso o un chiste..."
            className="flex-1 rounded-xl border border-white/20 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-amber-400 focus:outline-none"
            onKeyDown={(e) => e.key === 'Enter' && handlePost()}
          />
          <button
            onClick={handlePost}
            disabled={sending || !newPost.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-black transition hover:bg-amber-400 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Feed de publicaciones */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {loading ? (
          <p className="text-center text-sm text-white/50 py-8">Abriendo el canal...</p>
        ) : posts.length === 0 ? (
          <div className="text-center py-10">
            <MessageCircle className="h-10 w-10 text-white/20 mx-auto mb-3" />
            <p className="text-sm text-white/50">El canal está vacío. Sé el primero en dar el parte.</p>
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="rounded-2xl border border-white/20 bg-black/50 p-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-400">
                  {post.riders?.username?.slice(0, 2).toUpperCase() || 'RY'}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{post.riders?.username || 'Ryder'}</p>
                  <p className="text-[10px] text-white/40">
                    {new Date(post.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/90">{post.content}</p>
              <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-2">
                <button className="flex items-center gap-1 text-xs text-white/50 hover:text-amber-400 transition">
                  <Heart className="h-3.5 w-3.5" /> Me gusta
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}