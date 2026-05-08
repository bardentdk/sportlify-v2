'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, MapPin, Clock, Users, Save, Loader2 } from 'lucide-react'
import Link from 'next/link'

const EVENT_TYPES = [
  { value: 'match', label: '⚽ Match', desc: 'Rencontre contre une équipe adverse' },
  { value: 'training', label: '🏃 Entraînement', desc: 'Session d\'entraînement collectif' },
  { value: 'meeting', label: '📋 Réunion', desc: 'Réunion d\'équipe ou assemblée' },
  { value: 'other', label: '📌 Autre', desc: 'Événement divers' },
]

export default function NewEventPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    title: '',
    type: 'training',
    location: '',
    start_date: '',
    start_time: '',
    end_time: '',
    description: '',
    is_home: '',
    opponent: '',
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSuccess(true)
    setTimeout(() => router.push('/events'), 1500)
  }

  if (success) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 gradient-emerald rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-emerald-500/30 animate-float">
            <Calendar size={32} className="text-white" />
          </div>
          <h2 className="text-2xl font-black mb-2" style={{ color: 'var(--text-primary)' }}>Événement créé !</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Redirection vers les événements...</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/events"
          className="p-2.5 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors"
          style={{ color: 'var(--text-secondary)' }}>
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>Nouvel événement</h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Créez un événement pour votre équipe</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Type */}
        <div className="card p-6">
          <h2 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Type d'événement</h2>
          <div className="grid grid-cols-2 gap-3">
            {EVENT_TYPES.map(type => (
              <motion.button
                key={type.value}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setForm(prev => ({ ...prev, type: type.value }))}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  form.type === type.value
                    ? 'border-emerald-500 bg-emerald-500/8'
                    : 'border-[var(--border)] hover:border-emerald-500/30'
                }`}
              >
                <p className="font-bold text-sm mb-0.5" style={{ color: 'var(--text-primary)' }}>{type.label}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{type.desc}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="card p-6 space-y-4">
          <h2 className="font-bold" style={{ color: 'var(--text-primary)' }}>Informations</h2>

          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Titre <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder={
                form.type === 'match' ? 'Match vs [Équipe]' :
                form.type === 'training' ? 'Entraînement [Thème]' :
                form.type === 'meeting' ? 'Réunion [Sujet]' : 'Événement'
              }
              className="input-field"
            />
          </div>

          {form.type === 'match' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  Équipe adverse
                </label>
                <input
                  name="opponent"
                  value={form.opponent}
                  onChange={handleChange}
                  placeholder="FC Eagles"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  Domicile / Extérieur
                </label>
                <div className="flex gap-3">
                  {[{ v: 'true', l: '🏠 Domicile' }, { v: 'false', l: '✈️ Extérieur' }].map(opt => (
                    <button
                      key={opt.v}
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, is_home: opt.v }))}
                      className={`flex-1 py-2.5 rounded-xl border-2 font-semibold text-sm transition-all ${
                        form.is_home === opt.v
                          ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500'
                          : 'border-[var(--border)] hover:border-emerald-500/30'
                      }`}
                      style={{ color: form.is_home === opt.v ? undefined : 'var(--text-secondary)' }}
                    >
                      {opt.l}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Informations complémentaires pour l'équipe..."
              rows={3}
              className="input-field"
              style={{ resize: 'vertical' }}
            />
          </div>
        </div>

        {/* Location & Time */}
        <div className="card p-6 space-y-4">
          <h2 className="font-bold" style={{ color: 'var(--text-primary)' }}>Lieu & Horaires</h2>

          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Lieu
            </label>
            <div className="relative">
              <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Stade, adresse..."
                className="input-field pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="date"
                  name="start_date"
                  value={form.start_date}
                  onChange={handleChange}
                  required
                  className="input-field pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                Début <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="time"
                  name="start_time"
                  value={form.start_time}
                  onChange={handleChange}
                  required
                  className="input-field pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                Fin
              </label>
              <div className="relative">
                <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="time"
                  name="end_time"
                  value={form.end_time}
                  onChange={handleChange}
                  className="input-field pl-10"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Link href="/events" className="btn-secondary flex-1 py-3 rounded-xl text-center font-semibold">
            Annuler
          </Link>
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="btn-primary flex-1 py-3 rounded-xl flex items-center justify-center gap-2"
          >
            {loading ? (
              <><Loader2 size={16} className="animate-spin" /> Création...</>
            ) : (
              <><Save size={16} /> Créer l'événement</>
            )}
          </motion.button>
        </div>
      </form>
    </div>
  )
}
