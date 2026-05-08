'use client'

export function Badge({ type, children, className = '' }) {
  const classes = {
    match: 'badge-match',
    training: 'badge-training',
    meeting: 'badge-meeting',
    other: 'badge-other',
    scheduled: 'badge-scheduled',
    completed: 'badge-completed',
    cancelled: 'badge-cancelled',
  }
  return (
    <span className={`badge ${classes[type] || 'badge-other'} ${className}`}>
      {children}
    </span>
  )
}

export function EventTypeBadge({ type }) {
  const labels = {
    match: '⚽ Match',
    training: '🏃 Entraînement',
    meeting: '📋 Réunion',
    other: '📌 Autre',
  }
  return <Badge type={type}>{labels[type] || type}</Badge>
}

export function StatusBadge({ status }) {
  const labels = {
    scheduled: '📅 Planifié',
    completed: '✅ Terminé',
    cancelled: '❌ Annulé',
  }
  return <Badge type={status}>{labels[status] || status}</Badge>
}

export function RoleBadge({ role }) {
  const config = {
    admin: { label: 'Admin', class: 'bg-emerald-500/10 text-emerald-500' },
    coach: { label: 'Coach', class: 'bg-blue-500/10 text-blue-500' },
    player: { label: 'Joueur', class: 'bg-zinc-500/10 text-zinc-500' },
  }
  const c = config[role] || config.player
  return <span className={`badge ${c.class}`}>{c.label}</span>
}
