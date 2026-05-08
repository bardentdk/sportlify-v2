'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Calendar, Users, MessageSquare,
  ChevronRight, MapPin, Clock, CheckCircle, XCircle, HelpCircle,
  Zap, Target, Award, Trophy, Vote, Sparkles, Wallet, Crown
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { mockEvents, mockStats, mockMessages, mockMembers, mockPolls, mockMvpHistory, mockTeamFund } from '@/lib/mockData'
import { format, formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'

const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.06 } } },
  item: { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } },
}

function StatCard({ icon: Icon, label, value, sub, color, bg }) {
  return (
    <motion.div variants={stagger.item} className="stat-card flex items-start gap-3">
      <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
        <Icon size={20} className={color} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xl sm:text-2xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>{value}</p>
        <p className="text-xs sm:text-sm font-medium leading-tight" style={{ color: 'var(--text-secondary)' }}>{label}</p>
        {sub && <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{sub}</p>}
      </div>
    </motion.div>
  )
}

function EventTypePill({ type }) {
  const config = {
    match: { label: 'Match', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
    training: { label: 'Entraînement', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
    meeting: { label: 'Réunion', color: '#a855f7', bg: 'rgba(168,85,247,0.1)' },
    other: { label: 'Autre', color: '#71717a', bg: 'rgba(113,113,122,0.1)' },
  }
  const c = config[type] || config.other
  return <span className="badge" style={{ background: c.bg, color: c.color }}>{c.label}</span>
}

function AttendanceRing({ pct }) {
  const r = 26
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ

  return (
    <div className="relative w-14 h-14 flex items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" width="56" height="56">
        <circle cx="28" cy="28" r={r} fill="none" stroke="var(--border)" strokeWidth="5" />
        <circle
          cx="28" cy="28" r={r} fill="none"
          stroke="#10b981" strokeWidth="5"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          className="transition-all duration-700"
        />
      </svg>
      <span className="text-xs font-black text-emerald-500 relative z-10 tabular-nums">{pct}%</span>
    </div>
  )
}

export default function DashboardPage() {
  const { profile } = useAuth()
  const [events] = useState(mockEvents)
  const [stats] = useState(mockStats)
  const [messages] = useState(mockMessages)

  const upcomingEvents = events.filter(e => new Date(e.start_time) > new Date() && e.status === 'scheduled')
    .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
    .slice(0, 3)

  const nextEvent = upcomingEvents[0]
  const activePolls = mockPolls.filter(p => !p.closed && new Date(p.closes_at) > new Date())
  const featuredPoll = activePolls.find(p => !p.my_vote) || activePolls[0]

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
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {greeting()}, {profile?.full_name?.split(' ')[0] || 'Champion'} 👋
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Voici ce qui se passe chez les FC Spartans aujourd'hui.
          </p>
        </div>
        <Link href="/events/new" className="btn btn-primary h-10 px-5 self-start sm:self-auto">
          <Calendar size={15} />
          Créer un événement
        </Link>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={stagger.container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        <StatCard icon={Trophy} label="Saison"
          value={`${stats.wins}V ${stats.draws}N ${stats.losses}D`}
          sub={`${stats.goalsFor}:${stats.goalsAgainst} buts`}
          color="text-amber-500" bg="bg-amber-500/10" />
        <StatCard icon={Target} label="Présence" value={`${stats.attendanceRate}%`}
          sub="Ce mois" color="text-emerald-500" bg="bg-emerald-500/10" />
        <StatCard icon={Users} label="Effectif actif" value={stats.activeMembers}
          sub={`sur ${mockMembers.length}`} color="text-blue-500" bg="bg-blue-500/10" />
        <StatCard icon={Wallet} label="Cagnotte" value={`${mockTeamFund.balance.toFixed(0)}€`}
          sub="+5€/joueur/mois" color="text-purple-500" bg="bg-purple-500/10" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Upcoming events */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-2 card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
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
              <Link href="/events/new" className="text-sm text-emerald-500 mt-2 inline-block font-medium">
                Créer le premier →
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {upcomingEvents.map((event, i) => {
                const total = event.present_count + event.absent_count + event.maybe_count
                const pct = total > 0 ? Math.round((event.present_count / total) * 100) : 0
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link href={`/events/${event.id}`}
                      className="flex items-center gap-4 p-3.5 rounded-2xl transition-colors group"
                      style={{ background: 'var(--bg-secondary)' }}
                    >
                      <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center flex-shrink-0 ${
                        event.type === 'match' ? 'bg-red-500/10' :
                        event.type === 'training' ? 'bg-blue-500/10' : 'bg-purple-500/10'
                      }`}>
                        <span className="text-[10px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>
                          {format(new Date(event.start_time), 'MMM', { locale: fr })}
                        </span>
                        <span className="text-base font-black leading-none" style={{ color: 'var(--text-primary)' }}>
                          {format(new Date(event.start_time), 'd')}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                          <EventTypePill type={event.type} />
                          {event.is_home === true && (
                            <span className="badge bg-emerald-500/10 text-emerald-500 text-[10px]">Domicile</span>
                          )}
                          {event.is_home === false && (
                            <span className="badge bg-amber-500/10 text-amber-500 text-[10px]">Extérieur</span>
                          )}
                        </div>
                        <p className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                          {event.title}
                        </p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="flex items-center gap-1 text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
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

                      <AttendanceRing pct={pct} />
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          )}
        </motion.div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Next event countdown */}
          {nextEvent && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-5 relative overflow-hidden"
            >
              <div className="absolute -right-5 -top-5 w-24 h-24 gradient-emerald rounded-full opacity-10" />
              <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-emerald-500" />
                <p className="text-[11px] font-bold text-emerald-500 tracking-wider uppercase">À venir</p>
              </div>
              <p className="font-black text-base sm:text-lg leading-tight mb-1 tracking-tight" style={{ color: 'var(--text-primary)' }}>
                {nextEvent.title}
              </p>
              <p className="text-xs sm:text-sm text-emerald-500 font-semibold mb-4">
                {formatDistanceToNow(new Date(nextEvent.start_time), { locale: fr, addSuffix: true })}
              </p>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                {[
                  { icon: CheckCircle, val: nextEvent.present_count, label: 'OK', color: '#10b981' },
                  { icon: XCircle, val: nextEvent.absent_count, label: 'Non', color: '#ef4444' },
                  { icon: HelpCircle, val: nextEvent.maybe_count, label: '?', color: '#f59e0b' },
                ].map(({ icon: Icon, val, label, color }) => (
                  <div key={label} className="rounded-xl py-2" style={{ background: 'var(--bg-secondary)' }}>
                    <p className="text-lg font-black tabular-nums" style={{ color }}>{val}</p>
                    <p className="text-[10px] font-semibold" style={{ color: 'var(--text-muted)' }}>{label}</p>
                  </div>
                ))}
              </div>
              <Link href={`/events/${nextEvent.id}`}
                className="btn btn-primary w-full mt-4 h-10 text-xs">
                Voir l'événement <ChevronRight size={13} />
              </Link>
            </motion.div>
          )}

          {/* Active poll */}
          {featuredPoll && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="card p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <Vote size={14} className="text-amber-500" />
                <p className="text-[11px] font-bold tracking-wider uppercase text-amber-500">Sondage en cours</p>
              </div>
              <p className="font-bold text-sm leading-snug mb-3" style={{ color: 'var(--text-primary)' }}>
                {featuredPoll.emoji} {featuredPoll.question}
              </p>
              <div className="space-y-1.5 mb-4">
                {featuredPoll.options.slice(0, 2).map(o => {
                  const pct = featuredPoll.total_votes > 0 ? Math.round((o.votes / featuredPoll.total_votes) * 100) : 0
                  return (
                    <div key={o.id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="truncate" style={{ color: 'var(--text-secondary)' }}>{o.label}</span>
                        <span className="font-bold text-emerald-500 tabular-nums flex-shrink-0 ml-2">{pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.7, delay: 0.3 }}
                          className="h-full gradient-emerald"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
              <Link href="/polls" className="btn btn-secondary w-full h-9 text-xs">
                <Vote size={12} /> Voter & voir tous
              </Link>
            </motion.div>
          )}

          {/* Recent messages */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Activité récente</h3>
              <Link href="/messages" className="text-xs text-emerald-500 font-medium">Voir</Link>
            </div>
            <div className="space-y-3">
              {messages.slice(0, 3).map((msg, i) => (
                <div key={msg.id} className="flex gap-2.5">
                  <div className={`avatar avatar-${(i % 8) + 1} w-7 h-7 text-[10px] flex-shrink-0`}>
                    {msg.user.full_name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <p className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                        {msg.user.full_name.split(' ')[0]}
                      </p>
                      {msg.type === 'announcement' && (
                        <span className="badge bg-emerald-500/15 text-emerald-500 text-[9px]">📢</span>
                      )}
                    </div>
                    <p className="text-xs truncate leading-snug" style={{ color: 'var(--text-secondary)' }}>{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* MVP History + Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* MVP History */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.05))' }}>
              <Crown size={16} className="text-amber-500" />
            </div>
            <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>Hall of Fame</h3>
          </div>
          <div className="space-y-3">
            {mockMvpHistory.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="flex items-center gap-3"
              >
                <div className={`avatar avatar-${i + 1} w-9 h-9 text-xs relative ${i === 0 ? 'shadow-md shadow-amber-500/30' : ''}`}>
                  {item.mvp.name.split(' ').map(n => n[0]).join('')}
                  {i === 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
                      style={{ background: '#f59e0b' }}>
                      <Crown size={9} className="text-white" />
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                    {item.mvp.name}
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {item.eventTitle} · {item.date}
                  </p>
                </div>
                <span className="text-xs font-black text-amber-500 tabular-nums">
                  {item.votes}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team roster */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold" style={{ color: 'var(--text-primary)' }}>L'effectif</h2>
            <Link href="/team" className="text-sm text-emerald-500 hover:text-emerald-400 font-medium flex items-center gap-1">
              Voir l'équipe <ChevronRight size={14} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {mockMembers.slice(0, 11).map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.03 }}
                whileHover={{ y: -3 }}
                className="flex flex-col items-center gap-1.5"
                title={`${member.full_name} — ${member.position}`}
              >
                <div className={`avatar avatar-${(parseInt(member.id) % 8) + 1} w-11 h-11 text-sm relative`}>
                  {member.full_name.split(' ').map(n => n[0]).join('')}
                  {member.jersey_number && (
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 gradient-emerald rounded-full text-white flex items-center justify-center font-black border-2 tabular-nums"
                      style={{ fontSize: '0.5rem', borderColor: 'var(--bg-card-solid)' }}>
                      {member.jersey_number}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium truncate max-w-[60px] text-center" style={{ color: 'var(--text-secondary)' }}>
                  {member.full_name.split(' ')[0]}
                </span>
              </motion.div>
            ))}
            {mockMembers.length > 11 && (
              <Link href="/team" className="flex flex-col items-center gap-1.5 group">
                <div className="w-11 h-11 rounded-full border-2 border-dashed flex items-center justify-center text-xs font-bold transition-colors group-hover:border-emerald-500 group-hover:text-emerald-500"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}>
                  +{mockMembers.length - 11}
                </div>
                <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>autres</span>
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
