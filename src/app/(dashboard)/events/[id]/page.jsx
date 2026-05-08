'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, Calendar, MapPin, Clock, Users,
  CheckCircle, XCircle, HelpCircle, Share2, Bell,
  Car, Plus, UserPlus, Trophy, Award, Crown, Sparkles, Star
} from 'lucide-react'
import { mockEvents, mockMembers, mockCarpools, mockMvpVotes } from '@/lib/mockData'
import { format, formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useAuth } from '@/contexts/AuthContext'
import { Modal } from '@/components/ui/Modal'

function AttendanceTile({ active, onClick, count, label, icon: Icon, color }) {
  return (
    <motion.button
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className="flex-1 flex flex-col items-center gap-2 py-4 rounded-2xl border-2 transition-colors"
      style={{
        borderColor: active ? color : 'var(--border)',
        background: active ? `${color}1f` : 'var(--bg-secondary)',
      }}
    >
      <Icon size={22} style={{ color: active ? color : 'var(--text-muted)' }} />
      <span className="font-bold text-xs uppercase tracking-wide"
        style={{ color: active ? color : 'var(--text-secondary)' }}>
        {label}
      </span>
      <span className="text-2xl font-black tabular-nums" style={{ color }}>{count}</span>
    </motion.button>
  )
}

function MemberRow({ member, status }) {
  const cfg = {
    present: { icon: CheckCircle, color: '#10b981' },
    absent: { icon: XCircle, color: '#ef4444' },
    maybe: { icon: HelpCircle, color: '#f59e0b' },
    pending: { icon: Clock, color: 'var(--text-muted)' },
  }
  const { icon: Icon, color } = cfg[status] || cfg.pending

  return (
    <div className="flex items-center gap-3 py-2.5">
      <div className={`avatar avatar-${(parseInt(member.id) % 8) + 1} w-8 h-8 text-xs`}>
        {member.full_name.split(' ').map(n => n[0]).join('')}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
          {member.full_name}
        </p>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          {member.position} {member.jersey_number && `· #${member.jersey_number}`}
        </p>
      </div>
      <Icon size={16} style={{ color }} />
    </div>
  )
}

function CarpoolSection({ event }) {
  const carpool = mockCarpools[event.id] || {
    seatsOffered: 0,
    seatsTaken: 0,
    drivers: [],
    waiting: [],
  }
  const [drivers, setDrivers] = useState(carpool.drivers)
  const [waiting, setWaiting] = useState(carpool.waiting)
  const [offerOpen, setOfferOpen] = useState(false)
  const [requestOpen, setRequestOpen] = useState(false)

  function joinDriver(driverId) {
    setDrivers(prev => prev.map(d => {
      if (d.id !== driverId) return d
      if (d.passengers.length >= d.seats) return d
      return {
        ...d,
        passengers: [...d.passengers, { full_name: 'Vous', avatarIdx: 1 }],
      }
    }))
    setWaiting(prev => prev.filter(p => p.full_name !== 'Vous'))
  }

  function requestRide() {
    setWaiting(prev => [...prev.filter(p => p.full_name !== 'Vous'), { full_name: 'Vous', avatarIdx: 1 }])
    setRequestOpen(false)
  }

  const totalOffered = drivers.reduce((sum, d) => sum + d.seats, 0)
  const totalTaken = drivers.reduce((sum, d) => sum + d.passengers.length, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18 }}
      className="card p-5 sm:p-6"
    >
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-blue-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Car size={20} className="text-blue-500" />
          </div>
          <div>
            <h2 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>Covoiturage</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {totalTaken}/{totalOffered} places prises · {drivers.length} chauffeurs
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setRequestOpen(true)} className="btn btn-secondary h-9 px-3 text-xs">
            <UserPlus size={13} /> Cherche
          </button>
          <button onClick={() => setOfferOpen(true)} className="btn btn-primary h-9 px-3 text-xs">
            <Plus size={13} /> Propose
          </button>
        </div>
      </div>

      {/* Drivers */}
      {drivers.length > 0 ? (
        <div className="space-y-2.5">
          {drivers.map(d => {
            const remaining = d.seats - d.passengers.length
            return (
              <motion.div
                key={d.id}
                layout
                className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-2xl"
                style={{ background: 'var(--bg-secondary)' }}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`avatar avatar-${d.driver.avatarIdx} w-10 h-10 text-sm flex-shrink-0`}>
                    {d.driver.full_name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {d.driver.full_name}
                      </p>
                      <span className="badge bg-blue-500/10 text-blue-500 text-[10px]">
                        🚗 Chauffeur
                      </span>
                    </div>
                    <p className="text-xs mt-0.5 flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                      <span className="flex items-center gap-1"><MapPin size={10} />{d.departure}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Clock size={10} />{d.time}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:flex-shrink-0">
                  <div className="flex -space-x-1.5">
                    {Array.from({ length: d.seats }).map((_, i) => {
                      const passenger = d.passengers[i]
                      return passenger ? (
                        <div key={i} className={`avatar avatar-${passenger.avatarIdx || 1} w-7 h-7 text-[10px] border-2`}
                          style={{ borderColor: 'var(--bg-card-solid)' }}
                          title={passenger.full_name}>
                          {passenger.full_name.split(' ').map(n => n[0]).join('')}
                        </div>
                      ) : (
                        <div key={i} className="w-7 h-7 rounded-full border-2 border-dashed flex items-center justify-center"
                          style={{ borderColor: 'var(--border-strong)', background: 'var(--bg)' }}>
                          <Plus size={10} style={{ color: 'var(--text-muted)' }} />
                        </div>
                      )
                    })}
                  </div>
                  {remaining > 0 ? (
                    <button
                      onClick={() => joinDriver(d.id)}
                      className="btn btn-primary h-8 px-3 text-xs flex-shrink-0"
                    >
                      Rejoindre
                    </button>
                  ) : (
                    <span className="badge badge-completed text-[10px] flex-shrink-0">Complet</span>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-8 rounded-2xl border-2 border-dashed" style={{ borderColor: 'var(--border)' }}>
          <Car size={32} className="text-blue-500 mx-auto mb-3 opacity-50" />
          <p className="text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>Aucun chauffeur pour le moment</p>
          <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>Soyez le premier à proposer un trajet !</p>
          <button onClick={() => setOfferOpen(true)} className="btn btn-primary h-9 px-4 text-xs">
            <Plus size={13} /> Proposer un trajet
          </button>
        </div>
      )}

      {/* Waiting list */}
      {waiting.length > 0 && (
        <div className="mt-4 p-3 rounded-2xl border border-amber-500/20 bg-amber-500/5">
          <div className="flex items-center gap-2 mb-2">
            <UserPlus size={13} className="text-amber-500" />
            <p className="text-xs font-bold text-amber-500">En attente de chauffeur ({waiting.length})</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {waiting.map((p, i) => (
              <div key={i} className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs"
                style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
                <div className={`avatar avatar-${p.avatarIdx || 3} w-5 h-5 text-[9px]`}>
                  {p.full_name.split(' ').map(n => n[0]).join('')}
                </div>
                <span>{p.full_name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal isOpen={offerOpen} onClose={() => setOfferOpen(false)} title="Proposer un trajet">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Lieu de départ
            </label>
            <input className="input-field py-3 px-4" placeholder="Ex: Place de la République" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                Heure
              </label>
              <input type="time" className="input-field py-3 px-4" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                Places dispo
              </label>
              <input type="number" min="1" max="8" defaultValue="3" className="input-field py-3 px-4" />
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={() => setOfferOpen(false)} className="btn btn-secondary h-11 flex-1">Annuler</button>
            <button onClick={() => setOfferOpen(false)} className="btn btn-primary h-11 flex-1">Publier</button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={requestOpen} onClose={() => setRequestOpen(false)} title="Demander un siège">
        <div className="space-y-4">
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Indiquez-vous comme cherchant un trajet. Les chauffeurs verront votre demande.
          </p>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Quartier / Ville (optionnel)
            </label>
            <input className="input-field py-3 px-4" placeholder="Ex: 18ème arr." />
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={() => setRequestOpen(false)} className="btn btn-secondary h-11 flex-1">Annuler</button>
            <button onClick={requestRide} className="btn btn-primary h-11 flex-1">Je cherche un trajet</button>
          </div>
        </div>
      </Modal>
    </motion.div>
  )
}

function MvpVoteSection({ event }) {
  const data = mockMvpVotes[event.id] || {
    isOpen: true,
    closesAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    totalVotes: 0,
    myVote: null,
    candidates: mockMembers.slice(0, 5).map((m, i) => ({
      id: m.id,
      name: m.full_name,
      position: m.position,
      jersey: m.jersey_number,
      votes: Math.max(0, 5 - i),
      reason: '',
    })),
  }
  const [candidates, setCandidates] = useState(data.candidates)
  const [myVote, setMyVote] = useState(data.myVote)
  const [voted, setVoted] = useState(!!data.myVote)
  const [confettiKey, setConfettiKey] = useState(0)

  const closed = !data.isOpen || new Date(data.closesAt) < new Date()
  const showResults = voted || closed
  const totalVotes = candidates.reduce((s, c) => s + c.votes, 0)
  const winner = [...candidates].sort((a, b) => b.votes - a.votes)[0]

  function vote(id) {
    if (voted) return
    setMyVote(id)
    setCandidates(prev => prev.map(c => c.id === id ? { ...c, votes: c.votes + 1 } : c))
    setVoted(true)
    setConfettiKey(k => k + 1)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.22 }}
      className="card p-5 sm:p-6 relative overflow-hidden"
    >
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full opacity-10 gradient-emerald" />

      <div className="relative flex items-start justify-between mb-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))' }}>
            <Trophy size={20} className="text-amber-500" />
          </div>
          <div>
            <h2 className="font-bold text-lg flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              Vote MVP
              {closed && <span className="badge badge-completed text-[10px]">Clos</span>}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {closed
                ? `${totalVotes} votes · Joueur du match : ${winner.name}`
                : `${totalVotes} votes · Clôture ${formatDistanceToNow(new Date(data.closesAt), { locale: fr, addSuffix: true })}`
              }
            </p>
          </div>
        </div>
      </div>

      {/* Confetti on vote */}
      <AnimatePresence>
        {confettiKey > 0 && (
          <div key={confettiKey} className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, x: '50%', y: '50%', scale: 0 }}
                animate={{
                  opacity: 0,
                  x: `${50 + (Math.random() - 0.5) * 100}%`,
                  y: `${50 + (Math.random() - 0.5) * 100}%`,
                  scale: 1,
                  rotate: Math.random() * 720,
                }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="absolute w-2 h-3 rounded-sm"
                style={{ background: ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'][i % 4] }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Candidates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {candidates.slice(0, 3).map((c, idx) => {
          const pct = totalVotes > 0 ? Math.round((c.votes / totalVotes) * 100) : 0
          const isWinner = closed && c.id === winner.id
          const rank = idx + 1
          const rankIcons = { 1: Crown, 2: Award, 3: Star }
          const rankColors = { 1: '#f59e0b', 2: '#a3a3a3', 3: '#cd7f32' }
          const RankIcon = rankIcons[rank]

          return (
            <motion.button
              key={c.id}
              onClick={() => vote(c.id)}
              disabled={voted || closed}
              whileHover={!voted && !closed ? { y: -2 } : {}}
              className="relative p-4 rounded-2xl border-2 text-center transition-all"
              style={{
                borderColor: isWinner ? '#f59e0b' : (myVote === c.id ? '#10b981' : 'var(--border)'),
                background: isWinner ? 'rgba(245,158,11,0.08)' : (myVote === c.id ? 'rgba(16,185,129,0.06)' : 'var(--bg-secondary)'),
                cursor: voted || closed ? 'default' : 'pointer',
              }}
            >
              {/* Rank badge */}
              {showResults && rank <= 3 && (
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center shadow-md"
                  style={{ background: rankColors[rank] }}>
                  <RankIcon size={13} className="text-white" />
                </div>
              )}

              <div className={`avatar avatar-${(parseInt(c.id) % 8) + 1} w-14 h-14 text-base mx-auto mb-2 ${isWinner ? 'shadow-lg shadow-amber-500/40 animate-pulse-glow' : ''}`}>
                {c.name.split(' ').map(n => n[0]).join('')}
              </div>
              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{c.name}</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                #{c.jersey} · {c.position}
              </p>
              {c.reason && (
                <p className="text-xs mt-2 italic" style={{ color: 'var(--text-secondary)' }}>"{c.reason}"</p>
              )}

              {showResults ? (
                <div className="mt-3">
                  <div className="h-1.5 rounded-full overflow-hidden mb-1" style={{ background: 'var(--bg)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3 + idx * 0.1, duration: 0.7 }}
                      className="h-full"
                      style={{ background: isWinner ? '#f59e0b' : '#10b981' }}
                    />
                  </div>
                  <p className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
                    <span className="text-base font-black tabular-nums" style={{ color: isWinner ? '#f59e0b' : 'var(--text-primary)' }}>
                      {c.votes}
                    </span>
                    {' '}vote{c.votes > 1 ? 's' : ''} ({pct}%)
                  </p>
                </div>
              ) : (
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                  <Sparkles size={12} /> Voter
                </div>
              )}
            </motion.button>
          )
        })}
      </div>

      {voted && !closed && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-xs mt-4"
          style={{ color: 'var(--text-muted)' }}
        >
          ✓ Merci pour votre vote ! Résultats publiés à la clôture.
        </motion.p>
      )}
    </motion.div>
  )
}

export default function EventDetailPage() {
  const { id } = useParams()
  const event = mockEvents.find(e => e.id === id) || mockEvents[0]
  const [myAttendance, setMyAttendance] = useState('present')
  const [note, setNote] = useState('')
  const [noteSent, setNoteSent] = useState(false)

  const isPast = new Date(event.start_time) < new Date()
  const isMatch = event.type === 'match'
  const isCompleted = event.status === 'completed' || isPast
  const total = event.present_count + event.absent_count + event.maybe_count

  const typeConfig = {
    match: { label: 'Match', color: '#ef4444', bg: 'bg-red-500/10', emoji: '⚽' },
    training: { label: 'Entraînement', color: '#3b82f6', bg: 'bg-blue-500/10', emoji: '🏃' },
    meeting: { label: 'Réunion', color: '#a855f7', bg: 'bg-purple-500/10', emoji: '📋' },
    other: { label: 'Autre', color: '#71717a', bg: 'bg-zinc-500/10', emoji: '📌' },
  }
  const tc = typeConfig[event.type] || typeConfig.other

  const memberStatuses = mockMembers.map((m, i) => ({
    ...m,
    status: i < event.present_count ? 'present' :
      i < event.present_count + event.absent_count ? 'absent' :
      i < event.present_count + event.absent_count + event.maybe_count ? 'maybe' : 'pending',
  }))

  function sendNote(e) {
    e.preventDefault()
    setNoteSent(true)
    setTimeout(() => setNoteSent(false), 2500)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <Link href="/events"
          className="p-2.5 rounded-xl transition-colors hover:bg-[var(--bg-secondary)]"
          style={{ color: 'var(--text-secondary)' }}>
          <ArrowLeft size={20} />
        </Link>
        <div className="flex-1 flex flex-wrap items-center gap-2">
          <span className={`badge ${tc.bg}`} style={{ color: tc.color }}>{tc.emoji} {tc.label}</span>
          {event.is_home === true && <span className="badge bg-emerald-500/10 text-emerald-500">Domicile</span>}
          {event.is_home === false && <span className="badge bg-amber-500/10 text-amber-500">Extérieur</span>}
          {event.status === 'completed' && <span className="badge bg-zinc-500/10 text-zinc-500">Terminé</span>}
        </div>
        <button className="p-2.5 rounded-xl transition-colors hover:bg-[var(--bg-secondary)]"
          style={{ color: 'var(--text-secondary)' }}>
          <Share2 size={18} />
        </button>
      </div>

      {/* Header card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 relative overflow-hidden"
      >
        <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full opacity-[0.06]"
          style={{ background: tc.color }} />

        <h1 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {event.title}
        </h1>
        {event.opponent && (
          <p className="text-emerald-500 font-semibold mt-1">vs {event.opponent}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <Calendar size={18} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Date</p>
              <p className="text-sm font-bold capitalize" style={{ color: 'var(--text-primary)' }}>
                {format(new Date(event.start_time), 'EEEE d MMM', { locale: fr })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
              <Clock size={18} className="text-blue-500" />
            </div>
            <div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Horaire</p>
              <p className="text-sm font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                {format(new Date(event.start_time), 'HH:mm')}
                {event.end_time && ` – ${format(new Date(event.end_time), 'HH:mm')}`}
              </p>
            </div>
          </div>

          {event.location && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
                <MapPin size={18} className="text-purple-500" />
              </div>
              <div className="min-w-0">
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Lieu</p>
                <p className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                  {event.location}
                </p>
              </div>
            </div>
          )}
        </div>

        {event.description && (
          <div className="mt-5 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{event.description}</p>
          </div>
        )}

        {!isPast && (
          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-500">
            <Bell size={14} />
            <span>Dans {formatDistanceToNow(new Date(event.start_time), { locale: fr })}</span>
          </div>
        )}
      </motion.div>

      {/* My attendance */}
      {!isPast && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-5 sm:p-6"
        >
          <h2 className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Ma présence</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            Indiquez votre disponibilité pour cet événement.
          </p>
          <div className="flex gap-3 mb-4">
            <AttendanceTile active={myAttendance === 'present'} onClick={() => setMyAttendance('present')}
              count={event.present_count} label="Présent" icon={CheckCircle} color="#10b981" />
            <AttendanceTile active={myAttendance === 'absent'} onClick={() => setMyAttendance('absent')}
              count={event.absent_count} label="Absent" icon={XCircle} color="#ef4444" />
            <AttendanceTile active={myAttendance === 'maybe'} onClick={() => setMyAttendance('maybe')}
              count={event.maybe_count} label="Incertain" icon={HelpCircle} color="#f59e0b" />
          </div>

          <form onSubmit={sendNote} className="flex gap-2">
            <input
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Ajouter une note (optionnel)..."
              className="input-field py-2.5 px-4"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-primary h-11 px-5 flex-shrink-0"
            >
              {noteSent ? '✓ Envoyé' : 'Confirmer'}
            </motion.button>
          </form>
        </motion.div>
      )}

      {/* Carpool (matches with location, away matches especially) */}
      {isMatch && !isPast && <CarpoolSection event={event} />}

      {/* MVP Vote (completed matches/events) */}
      {isCompleted && (event.type === 'match' || event.type === 'meeting') && <MvpVoteSection event={event} />}

      {/* Attendance details */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="card p-5 sm:p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold" style={{ color: 'var(--text-primary)' }}>
            Réponses des joueurs
          </h2>
          <span className="text-sm font-bold text-emerald-500 tabular-nums">
            {total > 0 ? Math.round((event.present_count / total) * 100) : 0}% présents
          </span>
        </div>

        <div className="h-2.5 rounded-full mb-5 overflow-hidden flex" style={{ background: 'var(--bg-secondary)' }}>
          {[
            { count: event.present_count, color: '#10b981' },
            { count: event.maybe_count, color: '#f59e0b' },
            { count: event.absent_count, color: '#ef4444' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ width: 0 }}
              animate={{ width: `${total > 0 ? (s.count / total) * 100 : 0}%` }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              style={{ background: s.color }}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: 'Présents', count: event.present_count, color: '#10b981', bg: 'rgba(16,185,129,0.1)', icon: CheckCircle },
            { label: 'Absents', count: event.absent_count, color: '#ef4444', bg: 'rgba(239,68,68,0.1)', icon: XCircle },
            { label: 'Incertains', count: event.maybe_count, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', icon: HelpCircle },
          ].map(({ label, count, color, bg, icon: Icon }) => (
            <div key={label} className="rounded-2xl p-3 text-center" style={{ background: bg }}>
              <Icon size={18} className="mx-auto mb-1.5" style={{ color }} />
              <p className="text-2xl font-black tabular-nums" style={{ color }}>{count}</p>
              <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</p>
            </div>
          ))}
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
          {memberStatuses.map((member, i) => (
            <div key={member.id} style={{ borderBottom: i === memberStatuses.length - 1 ? 'none' : '1px solid var(--border)' }}>
              <MemberRow member={member} status={member.status} />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
