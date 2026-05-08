'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Calendar, Filter, Search, MapPin, Clock, CheckCircle, XCircle, HelpCircle, ChevronRight } from 'lucide-react'
import { mockEvents } from '@/lib/mockData'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

const TYPE_FILTERS = [
  { value: 'all', label: 'Tous' },
  { value: 'match', label: 'Matchs' },
  { value: 'training', label: 'Entraînements' },
  { value: 'meeting', label: 'Réunions' },
]

const STATUS_FILTERS = [
  { value: 'all', label: 'Tous les statuts' },
  { value: 'scheduled', label: 'Planifiés' },
  { value: 'completed', label: 'Terminés' },
  { value: 'cancelled', label: 'Annulés' },
]

function EventCard({ event, index }) {
  const isPast = new Date(event.start_time) < new Date()
  const total = event.present_count + event.absent_count + event.maybe_count
  const pct = total > 0 ? Math.round((event.present_count / total) * 100) : 0

  const typeConfig = {
    match: { label: 'Match', color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20' },
    training: { label: 'Entraînement', color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    meeting: { label: 'Réunion', color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
    other: { label: 'Autre', color: 'text-zinc-500', bg: 'bg-zinc-500/10', border: 'border-zinc-500/20' },
  }
  const tc = typeConfig[event.type] || typeConfig.other

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -2 }}
    >
      <Link href={`/events/${event.id}`} className={`card p-5 flex gap-4 cursor-pointer hover:shadow-lg transition-shadow ${isPast ? 'opacity-60' : ''}`}>
        {/* Date */}
        <div className={`w-14 h-14 ${tc.bg} rounded-2xl flex flex-col items-center justify-center flex-shrink-0 border ${tc.border}`}>
          <span className="text-xs font-bold uppercase" style={{ color: 'var(--text-muted)' }}>
            {format(new Date(event.start_time), 'MMM', { locale: fr })}
          </span>
          <span className={`text-xl font-black leading-none ${tc.color}`}>
            {format(new Date(event.start_time), 'd')}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`badge ${tc.bg} ${tc.color}`}>{tc.label}</span>
            {event.status === 'completed' && (
              <span className="badge bg-zinc-500/10 text-zinc-500">Terminé</span>
            )}
            {event.status === 'cancelled' && (
              <span className="badge bg-red-500/10 text-red-500">Annulé</span>
            )}
            {event.is_home === true && <span className="badge bg-emerald-500/10 text-emerald-500">Domicile</span>}
            {event.is_home === false && <span className="badge bg-amber-500/10 text-amber-500">Extérieur</span>}
          </div>

          <h3 className="font-bold truncate" style={{ color: 'var(--text-primary)' }}>{event.title}</h3>
          {event.opponent && (
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>vs {event.opponent}</p>
          )}

          <div className="flex flex-wrap items-center gap-3 mt-2">
            <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              <Clock size={11} />
              {format(new Date(event.start_time), 'HH:mm')}
              {event.end_time && ` – ${format(new Date(event.end_time), 'HH:mm')}`}
            </span>
            {event.location && (
              <span className="flex items-center gap-1 text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                <MapPin size={11} />
                {event.location}
              </span>
            )}
          </div>
        </div>

        {/* Attendance */}
        <div className="hidden sm:flex flex-col items-end gap-2 flex-shrink-0">
          <div className="text-right">
            <p className="text-lg font-black text-emerald-500">{pct}%</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>présence</p>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="flex items-center gap-0.5 text-emerald-500">
              <CheckCircle size={11} />{event.present_count}
            </span>
            <span className="flex items-center gap-0.5 text-red-500">
              <XCircle size={11} />{event.absent_count}
            </span>
            <span className="flex items-center gap-0.5 text-amber-500">
              <HelpCircle size={11} />{event.maybe_count}
            </span>
          </div>
        </div>

        <ChevronRight size={16} className="self-center text-emerald-500 flex-shrink-0 hidden sm:block" />
      </Link>
    </motion.div>
  )
}

export default function EventsPage() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const upcoming = mockEvents.filter(e => new Date(e.start_time) >= new Date())
  const past = mockEvents.filter(e => new Date(e.start_time) < new Date())

  function applyFilters(events) {
    return events.filter(e => {
      const matchType = typeFilter === 'all' || e.type === typeFilter
      const matchStatus = statusFilter === 'all' || e.status === statusFilter
      const matchSearch = !search || e.title.toLowerCase().includes(search.toLowerCase()) ||
        (e.location && e.location.toLowerCase().includes(search.toLowerCase()))
      return matchType && matchStatus && matchSearch
    })
  }

  const filteredUpcoming = applyFilters(upcoming).sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
  const filteredPast = applyFilters(past).sort((a, b) => new Date(b.start_time) - new Date(a.start_time))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>Événements</h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {upcoming.length} à venir · {past.length} passés
          </p>
        </div>
        <Link href="/events/new" className="btn-primary px-5 py-2.5 rounded-xl inline-flex items-center gap-2 self-start sm:self-auto">
          <Plus size={16} />
          Nouvel événement
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher un événement..."
            className="input-field pl-9"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {TYPE_FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setTypeFilter(f.value)}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                typeFilter === f.value
                  ? 'bg-emerald-500 text-white'
                  : 'hover:bg-[var(--bg-secondary)]'
              }`}
              style={{ color: typeFilter === f.value ? undefined : 'var(--text-secondary)' }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="input-field sm:w-44"
        >
          {STATUS_FILTERS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
        </select>
      </div>

      {/* Upcoming */}
      {filteredUpcoming.length > 0 && (
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
            À venir
          </h2>
          <div className="space-y-3">
            {filteredUpcoming.map((event, i) => <EventCard key={event.id} event={event} index={i} />)}
          </div>
        </div>
      )}

      {/* Past */}
      {filteredPast.length > 0 && (
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3 mt-4" style={{ color: 'var(--text-muted)' }}>
            Passés
          </h2>
          <div className="space-y-3">
            {filteredPast.map((event, i) => <EventCard key={event.id} event={event} index={i} />)}
          </div>
        </div>
      )}

      {filteredUpcoming.length === 0 && filteredPast.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card py-16 flex flex-col items-center text-center"
        >
          <Calendar size={40} className="text-emerald-500 mb-4 opacity-50" />
          <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
            Aucun événement trouvé
          </h3>
          <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
            Modifiez vos filtres ou créez un nouvel événement.
          </p>
          <Link href="/events/new" className="btn-primary px-5 py-2.5 rounded-xl inline-flex items-center gap-2">
            <Plus size={16} /> Créer un événement
          </Link>
        </motion.div>
      )}
    </div>
  )
}
