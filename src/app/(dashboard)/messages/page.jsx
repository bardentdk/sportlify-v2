'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Megaphone, MessageSquare, Pin, ChevronDown } from 'lucide-react'
import { mockMessages } from '@/lib/mockData'
import { useAuth } from '@/contexts/AuthContext'
import { formatDistanceToNow, format } from 'date-fns'
import { fr } from 'date-fns/locale'

function avatarColorFromName(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return (Math.abs(hash) % 8) + 1
}

function MessageBubble({ msg, isMine }) {
  const colorIdx = avatarColorFromName(msg.user.full_name)
  const isAnnouncement = msg.type === 'announcement'

  if (isAnnouncement) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-center my-2"
      >
        <div className="max-w-lg w-full card p-4 border-l-4 border-emerald-500">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-emerald-500/10 rounded-lg flex items-center justify-center">
              <Megaphone size={12} className="text-emerald-500" />
            </div>
            <span className="text-xs font-bold text-emerald-500 uppercase tracking-wide">Annonce</span>
            <span className="text-xs ml-auto" style={{ color: 'var(--text-muted)' }}>
              {formatDistanceToNow(new Date(msg.created_at), { locale: fr, addSuffix: true })}
            </span>
          </div>
          <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{msg.content}</p>
          <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
            par {msg.user.full_name} · {msg.user.position}
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isMine ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {!isMine && (
        <div className={`avatar avatar-${colorIdx} w-8 h-8 text-xs flex-shrink-0 self-end`}>
          {msg.user.full_name.split(' ').map(n => n[0]).join('')}
        </div>
      )}
      <div className={`max-w-xs sm:max-w-md ${isMine ? 'items-end' : 'items-start'} flex flex-col`}>
        {!isMine && (
          <span className="text-xs mb-1 ml-1 font-semibold" style={{ color: 'var(--text-muted)' }}>
            {msg.user.full_name}
          </span>
        )}
        <div className={`px-4 py-2.5 rounded-2xl text-sm ${
          isMine
            ? 'gradient-emerald text-white rounded-br-sm'
            : 'rounded-bl-sm'
        }`}
          style={isMine ? {} : { background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          {msg.content}
        </div>
        <span className="text-xs mt-1 mx-1" style={{ color: 'var(--text-muted)' }}>
          {formatDistanceToNow(new Date(msg.created_at), { locale: fr, addSuffix: true })}
        </span>
      </div>
    </motion.div>
  )
}

export default function MessagesPage() {
  const { profile } = useAuth()
  const [messages, setMessages] = useState([...mockMessages].sort(
    (a, b) => new Date(a.created_at) - new Date(b.created_at)
  ))
  const [input, setInput] = useState('')
  const [isAnnouncement, setIsAnnouncement] = useState(false)
  const [sending, setSending] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function sendMessage(e) {
    e.preventDefault()
    if (!input.trim()) return

    setSending(true)
    const newMsg = {
      id: `msg-${Date.now()}`,
      content: input,
      type: isAnnouncement ? 'announcement' : 'message',
      created_at: new Date().toISOString(),
      user: { full_name: profile?.full_name || 'Vous', position: profile?.position || 'Joueur' },
      isMine: true,
    }
    setMessages(prev => [...prev, newMsg])
    setInput('')
    setSending(false)
  }

  const announcements = messages.filter(m => m.type === 'announcement')

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-3xl mx-auto gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>Messages</h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>FC Spartans · {messages.length} messages</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsAnnouncement(a => !a)}
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
            isAnnouncement ? 'bg-emerald-500 text-white' : 'btn-secondary'
          }`}
        >
          <Megaphone size={15} />
          {isAnnouncement ? 'Mode Annonce' : 'Annonce'}
        </motion.button>
      </div>

      {/* Pinned announcements */}
      {announcements.length > 0 && (
        <div className="card p-3">
          <div className="flex items-center gap-2 mb-2">
            <Pin size={13} className="text-emerald-500" />
            <p className="text-xs font-bold text-emerald-500 uppercase tracking-wide">Annonce épinglée</p>
          </div>
          <p className="text-sm truncate" style={{ color: 'var(--text-secondary)' }}>
            {announcements[announcements.length - 1].content}
          </p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto card p-4 space-y-3">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <MessageBubble
              key={msg.id}
              msg={msg}
              isMine={msg.isMine || msg.user.full_name === (profile?.full_name || 'Vous (Demo)')}
            />
          ))}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="flex gap-3">
        {isAnnouncement && (
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-bold whitespace-nowrap">
            <Megaphone size={13} /> ANNONCE
          </div>
        )}
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={isAnnouncement ? 'Rédiger une annonce...' : 'Envoyer un message...'}
          className={`input-field flex-1 ${isAnnouncement ? 'border-emerald-500/30 focus:border-emerald-500' : ''}`}
        />
        <motion.button
          type="submit"
          disabled={!input.trim() || sending}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary p-3 rounded-xl disabled:opacity-50"
        >
          <Send size={18} />
        </motion.button>
      </form>
    </div>
  )
}
