'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Calendar, MapPin, Clock, Users,
  CheckCircle, XCircle, HelpCircle, Edit2, MessageSquare,
  Trophy, Share2, Bell
} from 'lucide-react'
import { mockEvents, mockMembers } from '@/lib/mockData'
import { format, formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useAuth } from '@/contexts/AuthContext'

function AttendanceButton({ status, selected, onClick, count, label, icon: Icon, colors }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex-1 flex flex-col items-center gap-1.5 py-4 rounded-2xl border-2 transition-all
        ${selected ? `${colors.selected}` : `border-[var(--border)] hover:${colors.hover}`}`}
    >
      <Icon size={22} className={selected ? colors.icon : 'text-[var(--text-muted)]'} />
      <span className={`font-bold text-sm ${selected ? colors.icon : ''}`}
        style={{ color: selected ? undefined : 'var(--text-secondary)' }}>
        {label}
      </span>
      <span className={`text-2xl font-black ${colors.icon}`}>{count}</span>
    </motion.button>
  )
}

function MemberAttendanceRow({ member, status }) {
  const colors = {
    present: 'text-emerald-500',
    absent: 'text-red-500',
    maybe: 'text-amber-500',
    pending: 'text-[var(--text-muted)]',
  }
  const icons = {
    present: CheckCircle,
    absent: XCircle,
    maybe: HelpCircle,
    pending: Clock,
  }
  const Icon = icons[status] || icons.pending

  return (
    <div className="flex items-center gap-3 py-2">
      <div className="avatar w-8 h-8 text-xs flex-shrink-0">
        {member.full_name.split(' ').map(n => n[0]).join('')}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
          {member.full_name}
        </p>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{member.position} • #{member.jersey_number}</p>
      </div>
      <Icon size={16} className={colors[status]} />
    </div>
  )
}

export default function EventDetailPage() {
  const { id } = useParams()
  const { profile } = useAuth()

  const event = mockEvents.find(e => e.id === id) || mockEvents[0]
  const [myAttendance, setMyAttendance] = useState('present')
  const [note, setNote] = useState('')
  const [noteSent, setNoteSent] = useState(false)

  const isPast = new Date(event.start_time) < new Date()
  const total = event.present_count + event.absent_count + event.maybe_count
  const pct = total > 0 ? Math.round((event.present_count / total) * 100) : 0

  const typeConfig = {
    match: { label: 'Match', color: 'text-red-500', bg: 'bg-red-500/10', emoji: '⚽' },
    training: { label: 'Entraînement', color: 'text-blue-500', bg: 'bg-blue-500/10', emoji: '🏃' },
    meeting: { label: 'Réunion', color: 'text-purple-500', bg: 'bg-purple-500/10', emoji: '📋' },
    other: { label: 'Autre', color: 'text-zinc-500', bg: 'bg-zinc-500/10', emoji: '📌' },
  }
  const tc = typeConfig[event.type] || typeConfig.other

  // Assign mock attendance statuses to members
  const memberStatuses = mockMembers.map((m, i) => ({
    ...m,
    status: i < event.present_count ? 'present' : i < event.present_count + event.absent_count ? 'absent' :
      i < event.present_count + event.absent_count + event.maybe_count ? 'maybe' : 'pending',
  }))

  function sendNote(e) {
    e.preventDefault()
    setNoteSent(true)
    setTimeout(() => setNoteSent(false), 3000)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back */}
      <div className="flex items-center gap-3">
        <Link href="/events"
          className="p-2.5 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors"
          style={{ color: 'var(--text-secondary)' }}>
          <ArrowLeft size={20} />
        </Link>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`badge ${tc.bg} ${tc.color}`}>{tc.emoji} {tc.label}</span>
            {event.is_home === true && <span className="badge bg-emerald-500/10 text-emerald-500">Domicile</span>}
            {event.is_home === false && <span className="badge bg-amber-500/10 text-amber-500">Extérieur</span>}
            {event.status === 'completed' && <span className="badge bg-zinc-500/10 text-zinc-500">Terminé</span>}
          </div>
        </div>
        <button className="p-2.5 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors"
          style={{ color: 'var(--text-secondary)' }}>
          <Share2 size={18} />
        </button>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 relative overflow-hidden"
      >
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full opacity-5"
          style={{ background: '#10b981' }} />

        <h1 className="text-2xl font-black mb-1" style={{ color: 'var(--text-primary)' }}>
          {event.title}
        </h1>
        {event.opponent && (
          <p className="text-emerald-500 font-semibold mb-4">vs {event.opponent}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <Calendar size={18} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Date</p>
              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {format(new Date(event.start_time), 'EEEE d MMMM yyyy', { locale: fr })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
              <Clock size={18} className="text-blue-500" />
            </div>
            <div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Horaire</p>
              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {format(new Date(event.start_time), 'HH:mm')}
                {event.end_time && ` → ${format(new Date(event.end_time), 'HH:mm')}`}
              </p>
            </div>
          </div>

          {event.location && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
                <MapPin size={18} className="text-purple-500" />
              </div>
              <div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Lieu</p>
                <p className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                  {event.location}
                </p>
              </div>
            </div>
          )}
        </div>

        {event.description && (
          <div className="mt-4 pt-4 border-t border-[var(--border)]">
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{event.description}</p>
          </div>
        )}

        {!isPast && (
          <div className="mt-3 flex items-center gap-2 text-sm text-emerald-500">
            <Bell size={14} />
            <span className="font-medium">
              Dans {formatDistanceToNow(new Date(event.start_time), { locale: fr })}
            </span>
          </div>
        )}
      </motion.div>

      {/* My attendance */}
      {!isPast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-6"
        >
          <h2 className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Ma présence</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            Indiquez si vous serez présent à cet événement.
          </p>

          <div className="flex gap-3 mb-4">
            <AttendanceButton
              status="present" selected={myAttendance === 'present'}
              onClick={() => setMyAttendance('present')}
              count={event.present_count + (myAttendance === 'present' ? 0 : 0)}
              label="Présent" icon={CheckCircle}
              colors={{ selected: 'border-emerald-500 bg-emerald-500/10', hover: 'border-emerald-500/30', icon: 'text-emerald-500' }}
            />
            <AttendanceButton
              status="absent" selected={myAttendance === 'absent'}
              onClick={() => setMyAttendance('absent')}
              count={event.absent_count}
              label="Absent" icon={XCircle}
              colors={{ selected: 'border-red-500 bg-red-500/10', hover: 'border-red-500/30', icon: 'text-red-500' }}
            />
            <AttendanceButton
              status="maybe" selected={myAttendance === 'maybe'}
              onClick={() => setMyAttendance('maybe')}
              count={event.maybe_count}
              label="Incertain" icon={HelpCircle}
              colors={{ selected: 'border-amber-500 bg-amber-500/10', hover: 'border-amber-500/30', icon: 'text-amber-500' }}
            />
          </div>

          <form onSubmit={sendNote} className="flex gap-2">
            <input
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Ajouter une note (optionnel)..."
              className="input-field flex-1"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`btn-primary px-4 py-2.5 rounded-xl text-sm ${noteSent ? 'bg-zinc-500' : ''}`}
            >
              {noteSent ? '✓ Envoyé' : 'Confirmer'}
            </motion.button>
          </form>
        </motion.div>
      )}

      {/* Attendance stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="card p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold" style={{ color: 'var(--text-primary)' }}>
            Réponses des joueurs
          </h2>
          <span className="text-sm font-bold text-emerald-500">{pct}% de présence</span>
        </div>

        {/* Progress bar */}
        <div className="h-3 rounded-full mb-5 overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
          <div className="h-full flex rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(event.present_count / total) * 100}%` }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-emerald-500"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(event.maybe_count / total) * 100}%` }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="bg-amber-500"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(event.absent_count / total) * 100}%` }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="bg-red-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Présents', count: event.present_count, color: 'text-emerald-500', bg: 'bg-emerald-500/10', icon: CheckCircle },
            { label: 'Absents', count: event.absent_count, color: 'text-red-500', bg: 'bg-red-500/10', icon: XCircle },
            { label: 'Incertains', count: event.maybe_count, color: 'text-amber-500', bg: 'bg-amber-500/10', icon: HelpCircle },
          ].map(({ label, count, color, bg, icon: Icon }) => (
            <div key={label} className={`${bg} rounded-2xl p-3 text-center`}>
              <Icon size={18} className={`${color} mx-auto mb-1`} />
              <p className={`text-2xl font-black ${color}`}>{count}</p>
              <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Member list */}
        <div className="divide-y divide-[var(--border)]">
          {memberStatuses.map(member => (
            <MemberAttendanceRow key={member.id} member={member} status={member.status} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
