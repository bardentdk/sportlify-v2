'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Calendar, Users, TrendingUp, MessageSquare, Trophy,
  ChevronRight, MapPin, Clock, CheckCircle, XCircle, HelpCircle,
  Zap, Target, Award
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { mockEvents, mockStats, mockMessages, mockMembers } from '@/lib/mockData'
import { format, formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'

const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.08 } } },
  item: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } },
}

function StatCard({ icon: Icon, label, value, sub, color, bg }) {
  return (
    <motion.div variants={stagger.item} className="stat-card flex items-start gap-4 backdrop-blur-xl">
      <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center flex-shrink-0`}>
        <Icon size={22} className={color} />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>{value}</p>
        <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</p>
        {sub && <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{sub}</p>}
      </div>
    </motion.div>
  )
}

function EventTypePill({ type }) {
  const config = {
    match: { label: 'Match', class: 'bg-red-500/10 text-red-500' },
    training: { label: 'Entraînement', class: 'bg-blue-500/10 text-blue-500' },
    meeting: { label: 'Réunion', class: 'bg-purple-500/10 text-purple-500' },
    other: { label: 'Autre', class: 'bg-zinc-500/10 text-zinc-500' },
  }
  const c = config[type] || config.other
  return <span className={`badge ${c.class}`}>{c.label}</span>
}

function AttendanceRing({ present, absent, maybe, total }) {
  const pct = total > 0 ? Math.round((present / total) * 100) : 0
  const r = 28
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" width="64" height="64">
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--border)" strokeWidth="6" />
        <circle
          cx="32" cy="32" r={r} fill="none"
          stroke="#10b981" strokeWidth="6"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          className="transition-all duration-700"
        />
      </svg>
      <span className="text-sm font-black text-emerald-500 relative z-10">{pct}%</span>
    </div>
  )
}

export default function DashboardPage() {
  const { profile, isDemo } = useAuth()
  const [events] = useState(mockEvents)
  const [stats] = useState(mockStats)
  const [messages] = useState(mockMessages)

  const upcomingEvents = events.filter(e => new Date(e.start_time) > new Date() && e.status === 'scheduled')
    .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
    .slice(0, 3)

  const nextEvent = upcomingEvents[0]

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Bonjour'
    if (h < 18) return 'Bon après-midi'
    return 'Bonsoir'
  }

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
            {greeting()}, {profile?.full_name?.split(' ')[0] || 'Champion'} 👋
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Voici ce qui se passe chez les FC Spartans aujourd'hui.
          </p>
        </div>
        <Link href="/events/new" className="btn-primary px-5 py-2.5 rounded-xl inline-flex items-center gap-2 self-start sm:self-auto">
          <Calendar size={16} />
          Créer un événement
        </Link>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={stagger.container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard icon={Trophy} label="Victoires" value={`${stats.wins}V ${stats.draws}N ${stats.losses}D`}
          sub="Cette saison" color="text-amber-500" bg="bg-amber-500/10" />
        <StatCard icon={Target} label="Taux de présence" value={`${stats.attendanceRate}%`}
          sub="Ce mois" color="text-emerald-500" bg="bg-emerald-500/10" />
        <StatCard icon={Users} label="Joueurs actifs" value={stats.activeMembers}
          sub={`sur ${mockMembers.length}`} color="text-blue-500" bg="bg-blue-500/10" />
        <StatCard icon={Award} label="Buts marqués" value={stats.goalsFor}
          sub={`${stats.goalsAgainst} encaissés`} color="text-purple-500" bg="bg-purple-500/10" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming events */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 card p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
              Prochains événements
            </h2>
            <Link href="/events" className="text-sm text-emerald-500 hover:text-emerald-400 font-medium flex items-center gap-1">
              Voir tout <ChevronRight size={14} />
            </Link>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="text-center py-8">
              <Calendar size={32} className="mx-auto mb-3 text-emerald-500 opacity-50" />
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Aucun événement à venir</p>
              <Link href="/events/new" className="text-sm text-emerald-500 mt-2 inline-block">
                Créer le premier →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingEvents.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={`/events/${event.id}`}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-[var(--bg-secondary)] transition-colors group"
                  >
                    <div className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center text-center flex-shrink-0 ${
                      event.type === 'match' ? 'bg-red-500/10' :
                      event.type === 'training' ? 'bg-blue-500/10' : 'bg-purple-500/10'
                    }`}>
                      <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                        {format(new Date(event.start_time), 'MMM', { locale: fr }).toUpperCase()}
                      </span>
                      <span className="text-lg font-black leading-none" style={{ color: 'var(--text-primary)' }}>
                        {format(new Date(event.start_time), 'd')}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <EventTypePill type={event.type} />
                        {event.is_home === true && (
                          <span className="badge bg-emerald-500/10 text-emerald-500">Domicile</span>
                        )}
                        {event.is_home === false && (
                          <span className="badge bg-amber-500/10 text-amber-500">Extérieur</span>
                        )}
                      </div>
                      <p className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                        {event.title}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                          <Clock size={11} />
                          {format(new Date(event.start_time), 'HH:mm')}
                        </span>
                        {event.location && (
                          <span className="flex items-center gap-1 text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                            <MapPin size={11} />
                            {event.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <AttendanceRing
                      present={event.present_count}
                      absent={event.absent_count}
                      maybe={event.maybe_count}
                      total={event.present_count + event.absent_count + event.maybe_count}
                    />

                    <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500 flex-shrink-0" />
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Next event countdown */}
          {nextEvent && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card p-5 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 gradient-emerald rounded-full opacity-10" />
              <div className="flex items-center gap-2 mb-3">
                <Zap size={14} className="text-emerald-500" />
                <p className="text-xs font-bold text-emerald-500">PROCHAIN MATCH</p>
              </div>
              <p className="font-black text-lg leading-tight mb-1" style={{ color: 'var(--text-primary)' }}>
                {nextEvent.title}
              </p>
              <p className="text-sm text-emerald-500 font-semibold mb-4">
                {formatDistanceToNow(new Date(nextEvent.start_time), { locale: fr, addSuffix: true })}
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { icon: CheckCircle, val: nextEvent.present_count, label: 'Présents', color: 'text-emerald-500' },
                  { icon: XCircle, val: nextEvent.absent_count, label: 'Absents', color: 'text-red-500' },
                  { icon: HelpCircle, val: nextEvent.maybe_count, label: 'Incertains', color: 'text-amber-500' },
                ].map(({ icon: Icon, val, label, color }) => (
                  <div key={label} className="rounded-xl p-2" style={{ background: 'var(--bg-secondary)' }}>
                    <Icon size={16} className={`${color} mx-auto mb-1`} />
                    <p className={`text-xl font-black ${color}`}>{val}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</p>
                  </div>
                ))}
              </div>
              <Link href={`/events/${nextEvent.id}`}
                className="btn-primary w-full mt-4 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2">
                Voir l'événement <ChevronRight size={14} />
              </Link>
            </motion.div>
          )}

          {/* Recent messages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>Messages récents</h3>
              <Link href="/messages" className="text-xs text-emerald-500">Voir tout</Link>
            </div>
            <div className="space-y-3">
              {messages.slice(0, 3).map(msg => (
                <div key={msg.id} className="flex gap-3">
                  <div className="avatar w-7 h-7 text-xs flex-shrink-0">
                    {msg.user.full_name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                        {msg.user.full_name}
                      </p>
                      {msg.type === 'announcement' && (
                        <span className="badge bg-emerald-500/10 text-emerald-500" style={{ fontSize: '0.6rem' }}>
                          Annonce
                        </span>
                      )}
                    </div>
                    <p className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/messages"
              className="btn-secondary w-full mt-4 py-2 rounded-xl text-xs flex items-center justify-center gap-1">
              <MessageSquare size={13} /> Aller aux messages
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Team roster quick view */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>L'effectif</h2>
          <Link href="/team" className="text-sm text-emerald-500 hover:text-emerald-400 font-medium flex items-center gap-1">
            Voir l'équipe <ChevronRight size={14} />
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          {mockMembers.slice(0, 10).map(member => (
            <motion.div
              key={member.id}
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex flex-col items-center gap-1.5 cursor-pointer"
              title={`${member.full_name} — ${member.position}`}
            >
              <div className="avatar w-10 h-10 text-sm relative">
                {member.full_name.split(' ').map(n => n[0]).join('')}
                {member.jersey_number && (
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 gradient-emerald rounded-full text-white flex items-center justify-center"
                    style={{ fontSize: '0.5rem', fontWeight: 900 }}>
                    {member.jersey_number}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium truncate max-w-[60px] text-center" style={{ color: 'var(--text-secondary)' }}>
                {member.full_name.split(' ')[0]}
              </span>
            </motion.div>
          ))}
          {mockMembers.length > 10 && (
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-10 h-10 rounded-full border-2 border-dashed border-[var(--border)] flex items-center justify-center text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                +{mockMembers.length - 10}
              </div>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>autres</span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
