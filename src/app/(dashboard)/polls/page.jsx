'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Vote, Plus, Clock, CheckCircle, Users, BarChart3,
  Sparkles, X, Send, Lock, Trophy
} from 'lucide-react'
import { mockPolls } from '@/lib/mockData'
import { Modal } from '@/components/ui/Modal'
import { formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useAuth } from '@/contexts/AuthContext'

function VoterBubbles({ voters }) {
  const visible = voters.slice(0, 4)
  const rest = Math.max(0, voters.length - 4)
  return (
    <div className="flex -space-x-1.5">
      {visible.map((v, i) => (
        <div key={i} className={`avatar avatar-${(i % 8) + 1} w-5 h-5 text-[9px] border-2`}
          style={{ borderColor: 'var(--bg-card-solid)' }}>
          {v}
        </div>
      ))}
      {rest > 0 && (
        <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold border-2"
          style={{ borderColor: 'var(--bg-card-solid)', background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
          +{rest}
        </div>
      )}
    </div>
  )
}

function PollCard({ poll, onVote }) {
  const [selected, setSelected] = useState(poll.my_vote)
  const [voting, setVoting] = useState(false)
  const [voted, setVoted] = useState(!!poll.my_vote)
  const closed = poll.closed || new Date(poll.closes_at) < new Date()
  const showResults = voted || closed

  async function handleVote() {
    if (!selected) return
    setVoting(true)
    await new Promise(r => setTimeout(r, 600))
    setVoted(true)
    setVoting(false)
    onVote?.(poll.id, selected)
  }

  const winningOption = [...poll.options].sort((a, b) => b.votes - a.votes)[0]

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card p-5 sm:p-6 ${closed ? 'opacity-80' : ''}`}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className={`avatar avatar-${poll.author.avatarIdx || 1} w-10 h-10 text-sm flex-shrink-0`}>
          {poll.author.full_name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-secondary)' }}>{poll.author.full_name}</strong> · {formatDistanceToNow(new Date(poll.created_at), { locale: fr, addSuffix: true })}
          </p>
          <h3 className="text-lg sm:text-xl font-black mt-0.5 leading-tight tracking-tight" style={{ color: 'var(--text-primary)' }}>
            <span className="text-2xl mr-1.5">{poll.emoji}</span>
            {poll.question}
          </h3>
          {poll.description && (
            <p className="text-sm mt-1.5" style={{ color: 'var(--text-secondary)' }}>{poll.description}</p>
          )}
        </div>
        {closed && (
          <span className="badge badge-completed flex-shrink-0">
            <Lock size={10} /> Clos
          </span>
        )}
      </div>

      {/* Options */}
      <div className="space-y-2 mb-4">
        {poll.options.map(option => {
          const pct = poll.total_votes > 0 ? Math.round((option.votes / poll.total_votes) * 100) : 0
          const isSelected = selected === option.id
          const isMyVote = poll.my_vote === option.id || (voted && selected === option.id)
          const isWinning = closed && option.id === winningOption.id

          return (
            <motion.button
              key={option.id}
              onClick={() => !showResults && setSelected(option.id)}
              disabled={showResults}
              whileHover={!showResults ? { scale: 1.005 } : {}}
              whileTap={!showResults ? { scale: 0.995 } : {}}
              className="relative w-full p-3.5 rounded-xl border text-left overflow-hidden transition-all"
              style={{
                borderColor: isSelected || isMyVote ? '#10b981' : 'var(--border)',
                background: showResults ? 'var(--bg-secondary)' : (isSelected ? 'rgba(16,185,129,0.08)' : 'var(--bg-secondary)'),
                cursor: showResults ? 'default' : 'pointer',
              }}
            >
              {/* Progress fill */}
              {showResults && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="absolute inset-y-0 left-0 rounded-xl"
                  style={{
                    background: isWinning ? 'linear-gradient(90deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))' :
                      isMyVote ? 'rgba(16,185,129,0.12)' : 'rgba(120,120,128,0.08)',
                  }}
                />
              )}
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {!showResults && (
                    <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                      style={{
                        borderColor: isSelected ? '#10b981' : 'var(--border-strong)',
                        background: isSelected ? '#10b981' : 'transparent',
                      }}>
                      {isSelected && <CheckCircle size={10} className="text-white" />}
                    </div>
                  )}
                  {isWinning && <Trophy size={14} className="text-emerald-500 flex-shrink-0" />}
                  <span className={`text-sm truncate ${isWinning || isMyVote ? 'font-bold' : 'font-medium'}`}
                    style={{ color: 'var(--text-primary)' }}>
                    {option.label}
                  </span>
                  {isMyVote && (
                    <span className="badge bg-emerald-500/15 text-emerald-500 text-[10px] flex-shrink-0">
                      Mon vote
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {showResults && option.voters.length > 0 && (
                    <VoterBubbles voters={option.voters} />
                  )}
                  {showResults && (
                    <span className={`text-sm font-bold tabular-nums ${isWinning ? 'text-emerald-500' : ''}`}
                      style={{ color: isWinning ? undefined : 'var(--text-secondary)' }}>
                      {pct}%
                    </span>
                  )}
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
          <span className="flex items-center gap-1">
            <Users size={12} /> {poll.total_votes} vote{poll.total_votes > 1 ? 's' : ''}
          </span>
          {!closed && (
            <span className="flex items-center gap-1">
              <Clock size={12} /> Clôture {formatDistanceToNow(new Date(poll.closes_at), { locale: fr, addSuffix: true })}
            </span>
          )}
        </div>

        {!showResults && (
          <motion.button
            onClick={handleVote}
            disabled={!selected || voting}
            whileHover={selected ? { scale: 1.02 } : {}}
            whileTap={selected ? { scale: 0.98 } : {}}
            className="btn btn-primary h-9 px-4 text-xs"
          >
            {voting ? (
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <>Voter <Send size={12} /></>
            )}
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

function NewPollModal({ isOpen, onClose, onCreate }) {
  const [emoji, setEmoji] = useState('🗳️')
  const [question, setQuestion] = useState('')
  const [description, setDescription] = useState('')
  const [options, setOptions] = useState(['', ''])
  const [days, setDays] = useState(3)
  const [creating, setCreating] = useState(false)

  const emojis = ['🗳️', '🍕', '👕', '⏰', '💧', '🚗', '🏆', '⚽', '🎯', '💪', '🎉', '📅']

  function addOption() {
    if (options.length < 6) setOptions(prev => [...prev, ''])
  }

  function updateOption(i, val) {
    const next = [...options]
    next[i] = val
    setOptions(next)
  }

  function removeOption(i) {
    if (options.length > 2) setOptions(prev => prev.filter((_, idx) => idx !== i))
  }

  async function submit() {
    if (!question.trim() || options.filter(o => o.trim()).length < 2) return
    setCreating(true)
    await new Promise(r => setTimeout(r, 700))

    const newPoll = {
      id: `poll-${Date.now()}`,
      question: question.trim(),
      description: description.trim() || null,
      emoji,
      type: 'single',
      created_at: new Date().toISOString(),
      closes_at: new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString(),
      author: { full_name: 'Vous (Demo)', position: 'Milieu', avatarIdx: 1 },
      total_votes: 0,
      my_vote: null,
      options: options.filter(o => o.trim()).map((label, i) => ({
        id: String.fromCharCode(97 + i),
        label: label.trim(),
        votes: 0,
        voters: [],
      })),
    }

    onCreate(newPoll)
    setCreating(false)
    setQuestion('')
    setDescription('')
    setOptions(['', ''])
    setEmoji('🗳️')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Créer un sondage" size="lg">
      <div className="space-y-5">
        {/* Emoji picker */}
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
            Emoji
          </label>
          <div className="flex flex-wrap gap-1.5">
            {emojis.map(e => (
              <button
                key={e}
                onClick={() => setEmoji(e)}
                className="w-10 h-10 rounded-xl text-lg transition-all"
                style={{
                  background: emoji === e ? 'rgba(16,185,129,0.15)' : 'var(--bg-secondary)',
                  border: emoji === e ? '2px solid #10b981' : '2px solid transparent',
                }}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
            Question <span className="text-red-500">*</span>
          </label>
          <input
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder="Restau d'équipe : quel jour ?"
            className="input-field py-3 px-4"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
            Description (optionnel)
          </label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Donnez plus de contexte..."
            rows={2}
            className="input-field py-2.5 px-4"
            style={{ resize: 'vertical' }}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
            Options <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            {options.map((option, i) => (
              <div key={i} className="flex gap-2">
                <div className="flex items-center justify-center w-9 h-11 rounded-xl text-xs font-bold flex-shrink-0"
                  style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
                  {String.fromCharCode(65 + i)}
                </div>
                <input
                  value={option}
                  onChange={e => updateOption(i, e.target.value)}
                  placeholder={`Option ${i + 1}`}
                  className="input-field py-3 px-4"
                />
                {options.length > 2 && (
                  <button
                    onClick={() => removeOption(i)}
                    className="p-2 rounded-xl transition-colors hover:bg-red-500/10 hover:text-red-500 flex-shrink-0"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
          {options.length < 6 && (
            <button
              onClick={addOption}
              className="mt-2 text-sm font-semibold text-emerald-500 hover:text-emerald-400 flex items-center gap-1"
            >
              <Plus size={14} /> Ajouter une option
            </button>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
            Durée du sondage
          </label>
          <div className="flex gap-2">
            {[1, 3, 7, 14].map(d => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className="flex-1 h-10 rounded-xl font-semibold text-sm transition-all"
                style={{
                  background: days === d ? '#10b981' : 'var(--bg-secondary)',
                  color: days === d ? 'white' : 'var(--text-secondary)',
                  border: '1px solid',
                  borderColor: days === d ? '#10b981' : 'var(--border)',
                }}
              >
                {d} {d === 1 ? 'jour' : 'jours'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button onClick={onClose} className="btn btn-secondary h-11 px-5 flex-1">
            Annuler
          </button>
          <motion.button
            onClick={submit}
            disabled={!question.trim() || options.filter(o => o.trim()).length < 2 || creating}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="btn btn-primary h-11 px-5 flex-1"
          >
            {creating ? 'Création...' : <>Publier le sondage <Send size={14} /></>}
          </motion.button>
        </div>
      </div>
    </Modal>
  )
}

export default function PollsPage() {
  const [polls, setPolls] = useState(mockPolls)
  const [filter, setFilter] = useState('active')
  const [modalOpen, setModalOpen] = useState(false)

  function handleVote(pollId, optionId) {
    setPolls(prev => prev.map(p => {
      if (p.id !== pollId) return p
      return {
        ...p,
        my_vote: optionId,
        total_votes: p.total_votes + 1,
        options: p.options.map(o =>
          o.id === optionId ? { ...o, votes: o.votes + 1, voters: [...o.voters, 'Vous'] } : o
        ),
      }
    }))
  }

  function handleCreate(newPoll) {
    setPolls(prev => [newPoll, ...prev])
  }

  const active = polls.filter(p => !p.closed && new Date(p.closes_at) > new Date())
  const closed = polls.filter(p => p.closed || new Date(p.closes_at) <= new Date())
  const visible = filter === 'active' ? active : closed

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Sondages
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            Décidez ensemble · {active.length} actif{active.length > 1 ? 's' : ''} · {closed.length} clôturé{closed.length > 1 ? 's' : ''}
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setModalOpen(true)}
          className="btn btn-primary h-10 px-5 self-start sm:self-auto"
        >
          <Plus size={15} /> Nouveau sondage
        </motion.button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 p-1 rounded-2xl w-fit" style={{ background: 'var(--bg-secondary)' }}>
        {[
          { v: 'active', l: 'En cours', count: active.length, icon: Sparkles },
          { v: 'closed', l: 'Clôturés', count: closed.length, icon: Lock },
        ].map(t => {
          const isActive = filter === t.v
          return (
            <button
              key={t.v}
              onClick={() => setFilter(t.v)}
              className="px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all"
              style={{
                background: isActive ? 'var(--bg-card-solid)' : 'transparent',
                color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: isActive ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <t.icon size={14} />
              {t.l}
              <span className="text-xs px-1.5 py-0.5 rounded-md tabular-nums"
                style={{ background: isActive ? 'rgba(16,185,129,0.15)' : 'var(--bg)', color: isActive ? '#10b981' : 'inherit' }}>
                {t.count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Polls list */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {visible.map(poll => (
            <PollCard key={poll.id} poll={poll} onVote={handleVote} />
          ))}
        </AnimatePresence>

        {visible.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="card py-16 flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-4">
              <Vote size={28} className="text-emerald-500" />
            </div>
            <h3 className="font-bold text-lg mb-1.5" style={{ color: 'var(--text-primary)' }}>
              {filter === 'active' ? 'Aucun sondage actif' : 'Aucun sondage clôturé'}
            </h3>
            <p className="text-sm mb-5 max-w-xs" style={{ color: 'var(--text-secondary)' }}>
              {filter === 'active'
                ? 'Posez une question à votre équipe pour démarrer.'
                : 'Les sondages terminés apparaîtront ici.'}
            </p>
            {filter === 'active' && (
              <button onClick={() => setModalOpen(true)} className="btn btn-primary h-10 px-5">
                <Plus size={15} /> Créer un sondage
              </button>
            )}
          </motion.div>
        )}
      </div>

      <NewPollModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </div>
  )
}
