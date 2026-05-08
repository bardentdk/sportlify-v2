'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users, Trophy, Copy, Check, Search, Plus, Crown, Shield,
  ChevronRight, Star, Hash, Phone, Mail
} from 'lucide-react'
import { mockMembers, mockTeam, mockStats } from '@/lib/mockData'
import { Modal } from '@/components/ui/Modal'

function MemberCard({ member, index }) {
  const roleConfig = {
    admin: { label: 'Admin', icon: Crown, bg: 'bg-emerald-500/10', color: 'text-emerald-500' },
    coach: { label: 'Coach', icon: Shield, bg: 'bg-blue-500/10', color: 'text-blue-500' },
    player: { label: 'Joueur', icon: Star, bg: 'bg-zinc-500/10', color: 'text-zinc-500' },
  }
  const rc = roleConfig[member.role] || roleConfig.player
  const RoleIcon = rc.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      whileHover={{ y: -3, scale: 1.01 }}
      className="card p-5 cursor-default"
    >
      <div className="flex items-start gap-3">
        <div className="relative">
          <div className={`avatar avatar-${(parseInt(member.id) % 8) + 1} w-12 h-12 text-base`}>
            {member.full_name.split(' ').map(n => n[0]).join('')}
          </div>
          {member.jersey_number && (
            <span className="absolute -bottom-1 -right-1 w-5 h-5 gradient-emerald rounded-full text-white flex items-center justify-center font-black border-2 tabular-nums"
              style={{ fontSize: '0.55rem', borderColor: 'var(--bg-card-solid)' }}>
              {member.jersey_number}
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold truncate" style={{ color: 'var(--text-primary)' }}>{member.full_name}</p>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{member.position}</p>
        </div>
        <span className={`badge ${rc.bg} ${rc.color}`}>
          <RoleIcon size={11} /> {rc.label}
        </span>
      </div>
    </motion.div>
  )
}

function InviteModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false)
  const code = 'SPART-X4K9'

  function handleCopy() {
    navigator.clipboard.writeText(code).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Inviter un joueur">
      <div className="space-y-5">
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Partagez ce code avec vos coéquipiers pour qu'ils rejoignent votre équipe.
        </p>

        <div className="flex items-center gap-3 p-4 rounded-2xl border-2 border-dashed border-emerald-500/40 bg-emerald-500/5">
          <div className="flex-1 text-center">
            <p className="text-xs mb-1 font-semibold" style={{ color: 'var(--text-muted)' }}>CODE D'INVITATION</p>
            <p className="text-3xl font-black tracking-widest text-emerald-500">{code}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            className={`p-3 rounded-xl transition-all ${
              copied ? 'bg-emerald-500 text-white' : 'bg-[var(--bg-secondary)] hover:bg-emerald-500/10'
            }`}
            style={{ color: copied ? undefined : 'var(--text-secondary)' }}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </motion.button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[var(--border)]" />
          </div>
          <div className="relative flex justify-center">
            <span className="px-3 text-xs" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
              ou inviter par email
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <input placeholder="joueur@exemple.com" className="input-field flex-1" />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary px-4 py-2.5 rounded-xl text-sm whitespace-nowrap"
          >
            Envoyer
          </motion.button>
        </div>
      </div>
    </Modal>
  )
}

export default function TeamPage() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [inviteOpen, setInviteOpen] = useState(false)
  const [view, setView] = useState('grid')

  const filtered = mockMembers.filter(m => {
    const matchSearch = !search ||
      m.full_name.toLowerCase().includes(search.toLowerCase()) ||
      m.position.toLowerCase().includes(search.toLowerCase())
    const matchRole = roleFilter === 'all' || m.role === roleFilter
    return matchSearch && matchRole
  })

  const grouped = {
    admin: filtered.filter(m => m.role === 'admin'),
    coach: filtered.filter(m => m.role === 'coach'),
    player: filtered.filter(m => m.role === 'player'),
  }

  const wins = mockStats.wins
  const total = mockStats.wins + mockStats.draws + mockStats.losses
  const winRate = total > 0 ? Math.round((wins / total) * 100) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>Mon Équipe</h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {mockMembers.length} membres · {mockTeam.sport}
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setInviteOpen(true)}
          className="btn-primary px-5 py-2.5 rounded-xl inline-flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={16} /> Inviter un joueur
        </motion.button>
      </div>

      {/* Team hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 relative overflow-hidden"
      >
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full opacity-5 gradient-emerald" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-20 h-20 gradient-emerald rounded-3xl flex items-center justify-center shadow-xl shadow-emerald-500/30 flex-shrink-0">
            <Trophy size={36} className="text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>{mockTeam.name}</h2>
            <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>{mockTeam.sport} · Amateur</p>
            <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>{mockTeam.description}</p>
          </div>
          <div className="grid grid-cols-3 gap-3 w-full sm:w-auto">
            {[
              { label: 'Victoires', value: mockStats.wins, color: 'text-emerald-500' },
              { label: 'Nuls', value: mockStats.draws, color: 'text-amber-500' },
              { label: 'Défaites', value: mockStats.losses, color: 'text-red-500' },
            ].map(s => (
              <div key={s.label} className="text-center p-3 rounded-2xl" style={{ background: 'var(--bg-secondary)' }}>
                <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Taux de victoire', value: `${winRate}%` },
            { label: 'Buts marqués', value: mockStats.goalsFor },
            { label: 'Buts encaissés', value: mockStats.goalsAgainst },
            { label: 'Taux de présence', value: `${mockStats.attendanceRate}%` },
          ].map(s => (
            <div key={s.label}>
              <p className="text-xl font-black text-emerald-500">{s.value}</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Chercher un joueur..."
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-2">
          {[{ v: 'all', l: 'Tous' }, { v: 'admin', l: 'Admins' }, { v: 'coach', l: 'Coachs' }, { v: 'player', l: 'Joueurs' }].map(f => (
            <button
              key={f.v}
              onClick={() => setRoleFilter(f.v)}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                roleFilter === f.v ? 'bg-emerald-500 text-white' : 'hover:bg-[var(--bg-secondary)]'
              }`}
              style={{ color: roleFilter === f.v ? undefined : 'var(--text-secondary)' }}
            >
              {f.l}
            </button>
          ))}
        </div>
      </div>

      {/* Members */}
      {Object.entries(grouped).map(([role, members]) => {
        if (members.length === 0) return null
        const roleLabels = { admin: 'Administrateurs', coach: 'Coachs & Staff', player: 'Joueurs' }
        return (
          <div key={role}>
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
              {roleLabels[role]} ({members.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {members.map((member, i) => (
                <MemberCard key={member.id} member={member} index={i} />
              ))}
            </div>
          </div>
        )
      })}

      {filtered.length === 0 && (
        <div className="card py-16 flex flex-col items-center text-center">
          <Users size={40} className="text-emerald-500 mb-4 opacity-50" />
          <p className="font-bold" style={{ color: 'var(--text-primary)' }}>Aucun joueur trouvé</p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Modifiez vos filtres</p>
        </div>
      )}

      <InviteModal isOpen={inviteOpen} onClose={() => setInviteOpen(false)} />
    </div>
  )
}
