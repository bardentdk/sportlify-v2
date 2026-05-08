'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User, Hash, MapPin, Phone, Edit3, Save, Check,
  TrendingUp, Calendar, Award, Target, Shield, LogOut
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { mockStats } from '@/lib/mockData'

const POSITIONS = [
  'Gardien', 'Défenseur central', 'Latéral droit', 'Latéral gauche',
  'Milieu défensif', 'Milieu', 'Milieu offensif',
  'Ailier droit', 'Ailier gauche', 'Attaquant', 'Avant-centre',
]

export default function ProfilePage() {
  const { profile, updateProfile, signOut, isDemo } = useAuth()
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const [form, setForm] = useState({
    full_name: profile?.full_name || '',
    username: profile?.username || '',
    position: profile?.position || '',
    jersey_number: profile?.jersey_number || '',
    phone: profile?.phone || '',
    bio: profile?.bio || '',
  })

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSave() {
    setSaving(true)
    await updateProfile(form)
    setSaving(false)
    setSaved(true)
    setEditing(false)
    setTimeout(() => setSaved(false), 2000)
  }

  async function handleSignOut() {
    await signOut()
    router.push('/')
  }

  const initials = (profile?.full_name || 'U').split(' ').map(n => n[0]).join('').toUpperCase()

  const userStats = [
    { icon: Calendar, label: 'Événements', value: '24', sub: 'cette saison', color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { icon: TrendingUp, label: 'Présence', value: `${mockStats.attendanceRate}%`, sub: 'taux moyen', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { icon: Award, label: 'Buts', value: '7', sub: '3 passes dé.', color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { icon: Target, label: 'Matchs', value: '13', sub: '10 titulaire', color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ]

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>Mon Profil</h1>
        <div className="flex gap-2">
          {!editing ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setEditing(true)}
              className="btn-secondary px-4 py-2.5 rounded-xl inline-flex items-center gap-2 text-sm"
            >
              <Edit3 size={15} /> Modifier
            </motion.button>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={() => setEditing(false)}
                className="btn-secondary px-4 py-2.5 rounded-xl text-sm"
              >
                Annuler
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                disabled={saving}
                className="btn-primary px-4 py-2.5 rounded-xl inline-flex items-center gap-2 text-sm"
              >
                {saving ? (
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : saved ? (
                  <Check size={15} />
                ) : (
                  <Save size={15} />
                )}
                {saving ? 'Sauvegarde...' : saved ? 'Sauvegardé !' : 'Sauvegarder'}
              </motion.button>
            </>
          )}
        </div>
      </div>

      {/* Avatar + Name */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 relative overflow-hidden"
      >
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full opacity-5"
          style={{ background: '#10b981' }} />

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative">
            <div className="avatar w-24 h-24 text-3xl shadow-xl shadow-emerald-500/20">
              {initials}
            </div>
            {form.jersey_number && (
              <div className="absolute -bottom-2 -right-2 w-8 h-8 gradient-emerald rounded-full flex items-center justify-center text-white font-black text-sm shadow-lg">
                #{form.jersey_number}
              </div>
            )}
          </div>

          <div className="text-center sm:text-left flex-1">
            <h2 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
              {profile?.full_name || 'Joueur'}
            </h2>
            {profile?.username && (
              <p className="text-emerald-500 font-medium">@{profile.username}</p>
            )}
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              {profile?.position || 'Position non définie'} · FC Spartans
            </p>
            {isDemo && (
              <span className="inline-flex items-center gap-1 mt-2 badge bg-amber-500/10 text-amber-500">
                🎮 Mode démo
              </span>
            )}
          </div>
        </div>

        {profile?.bio && !editing && (
          <div className="mt-5 pt-5 border-t border-[var(--border)]">
            <p className="text-sm italic" style={{ color: 'var(--text-secondary)' }}>"{profile.bio}"</p>
          </div>
        )}
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {userStats.map(s => (
          <div key={s.label} className="stat-card text-center">
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
              <s.icon size={18} className={s.color} />
            </div>
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{s.label}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.sub}</p>
          </div>
        ))}
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-6 space-y-4"
      >
        <h2 className="font-bold" style={{ color: 'var(--text-primary)' }}>Informations personnelles</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Nom complet
            </label>
            <div className="relative">
              <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                disabled={!editing}
                className="input-field pl-9 disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Pseudo
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold"
                style={{ color: 'var(--text-muted)' }}>@</span>
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                disabled={!editing}
                placeholder="mon_pseudo"
                className="input-field pl-7 disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Poste
            </label>
            <div className="relative">
              <Shield size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              {editing ? (
                <select
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  className="input-field pl-9"
                >
                  <option value="">Sélectionner un poste</option>
                  {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              ) : (
                <input
                  value={form.position}
                  disabled
                  className="input-field pl-9 disabled:opacity-60 disabled:cursor-not-allowed"
                />
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Numéro de maillot
            </label>
            <div className="relative">
              <Hash size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                type="number"
                name="jersey_number"
                value={form.jersey_number}
                onChange={handleChange}
                disabled={!editing}
                min="1" max="99"
                placeholder="10"
                className="input-field pl-9 disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Téléphone
            </label>
            <div className="relative">
              <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                disabled={!editing}
                placeholder="+33 6 00 00 00 00"
                className="input-field pl-9 disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Bio
            </label>
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              disabled={!editing}
              placeholder="Parlez de vous..."
              rows={3}
              className="input-field disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ resize: 'vertical' }}
            />
          </div>
        </div>
      </motion.div>

      {/* Danger zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6"
      >
        <h2 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Compte</h2>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={handleSignOut}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-semibold hover:bg-red-500/20 transition-colors"
        >
          <LogOut size={15} /> Se déconnecter
        </motion.button>
      </motion.div>
    </div>
  )
}
