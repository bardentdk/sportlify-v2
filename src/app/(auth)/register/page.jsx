'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Zap, Mail, Lock, User, Eye, EyeOff, ArrowRight, Check } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { ThemeToggle } from '@/components/layout/ThemeToggle'

const perks = [
  'Gestion complète de votre équipe',
  'Planification d\'événements illimitée',
  'Suivi des présences en temps réel',
  'Sondages, covoiturage, vote MVP',
  'Messagerie d\'équipe intégrée',
]

function passwordStrength(pwd) {
  if (!pwd) return 0
  let score = 0
  if (pwd.length >= 6) score++
  if (pwd.length >= 10) score++
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++
  if (/[0-9]/.test(pwd)) score++
  if (/[^A-Za-z0-9]/.test(pwd)) score++
  return Math.min(score, 4)
}

export default function RegisterPage() {
  const router = useRouter()
  const { signUp, isDemo } = useAuth()
  const [form, setForm] = useState({ full_name: '', email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (form.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.')
      return
    }
    setLoading(true)
    setError('')

    const { error: signUpError } = await signUp(form)
    if (signUpError) {
      setError(signUpError.message || 'Une erreur est survenue.')
      setLoading(false)
    } else if (isDemo) {
      router.push('/dashboard')
    } else {
      setSuccess(true)
      setLoading(false)
    }
  }

  const strength = passwordStrength(form.password)
  const strengthColors = ['#71717a', '#ef4444', '#f59e0b', '#10b981', '#10b981']
  const strengthLabels = ['', 'Faible', 'Moyen', 'Bon', 'Excellent']

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--bg)' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-10 sm:p-12 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 gradient-emerald rounded-3xl flex items-center justify-center mx-auto mb-6 animate-float shadow-xl shadow-emerald-500/30">
            <Check size={28} className="text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black mb-3 tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Compte créé ! 🎉
          </h2>
          <p className="mb-7 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            Vérifiez votre email pour confirmer votre compte, puis connectez-vous.
          </p>
          <Link href="/login" className="btn btn-primary h-11 px-6">
            Se connecter <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2" style={{ background: 'var(--bg)' }}>
      {/* Visual side */}
      <div className="hidden lg:flex relative overflow-hidden flex-col" style={{ background: 'var(--bg-secondary)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 -left-1/4 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }} />
          <div className="absolute -bottom-1/4 right-0 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl"
            style={{ background: 'radial-gradient(circle, #34d399 0%, transparent 70%)' }} />
        </div>

        <div className="relative z-10 flex flex-col justify-center flex-1 p-12">
          <Link href="/" className="flex items-center gap-2.5 mb-12">
            <div className="w-10 h-10 gradient-emerald rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <Zap size={20} className="text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Sport<span className="gradient-text">lify</span>
            </span>
          </Link>

          <h2 className="text-4xl font-black mb-4 tracking-tight leading-tight" style={{ color: 'var(--text-primary)' }}>
            Tout ce dont votre équipe<br />a besoin, en un seul endroit.
          </h2>
          <p className="mb-10 text-base" style={{ color: 'var(--text-secondary)' }}>
            Rejoignez des milliers d'équipes qui s'organisent mieux avec Sportlify.
          </p>

          <ul className="space-y-3 mb-12">
            {perks.map((perk, i) => (
              <motion.li
                key={perk}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 + 0.2 }}
                className="flex items-center gap-3"
              >
                <div className="w-6 h-6 gradient-emerald rounded-full flex items-center justify-center flex-shrink-0 shadow-sm shadow-emerald-500/30">
                  <Check size={12} className="text-white" strokeWidth={3} />
                </div>
                <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{perk}</span>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="card p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 avatar avatar-1 text-sm">AM</div>
              <div className="min-w-0">
                <p className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>Alexandre M.</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Capitaine — FC Spartans</p>
              </div>
              <div className="ml-auto flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <span key={i} className="text-amber-500 text-sm">★</span>
                ))}
              </div>
            </div>
            <p className="text-sm italic leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              "Sportlify a transformé la gestion de notre équipe. Plus besoin de jongler entre WhatsApp et Doodle."
            </p>
          </motion.div>
        </div>
      </div>

      {/* Form side */}
      <div className="flex flex-col min-h-screen lg:min-h-0">
        <div className="flex items-center justify-between p-5 sm:p-6 lg:hidden">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 gradient-emerald rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-lg font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Sport<span className="gradient-text">lify</span>
            </span>
          </Link>
          <ThemeToggle />
        </div>
        <div className="hidden lg:flex justify-end p-5 sm:p-6">
          <ThemeToggle />
        </div>

        <div className="flex-1 flex items-center justify-center px-5 sm:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-md"
          >
            <div className="mb-7">
              <h1 className="text-3xl sm:text-4xl font-black mb-2 tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Créer un compte
              </h1>
              <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                Gratuit · Sans carte bancaire · 30 secondes.
              </p>
            </div>

            {isDemo && (
              <div className="mb-6 p-4 rounded-2xl border" style={{
                background: 'rgba(245, 158, 11, 0.08)',
                borderColor: 'rgba(245, 158, 11, 0.25)',
              }}>
                <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  🎮 <strong className="text-amber-500">Mode démo</strong> — Supabase non configuré, l'inscription crée une session locale.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  Nom complet
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    name="full_name"
                    value={form.full_name}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    required
                    autoComplete="name"
                    className="input-field pl-10 pr-4 py-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  Email
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com"
                    required
                    autoComplete="email"
                    className="input-field pl-10 pr-4 py-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Min. 6 caractères"
                    required
                    autoComplete="new-password"
                    className="input-field pl-10 pr-10 py-3"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded transition-colors hover:text-emerald-500"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {form.password && (
                  <div className="mt-2.5 flex items-center gap-2.5">
                    <div className="flex-1 flex gap-1">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i}
                          className="h-1 flex-1 rounded-full transition-colors duration-300"
                          style={{ background: i <= strength ? strengthColors[strength] : 'var(--border)' }}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold" style={{ color: strengthColors[strength] }}>
                      {strengthLabels[strength]}
                    </span>
                  </div>
                )}
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-center"
                >
                  {error}
                </motion.p>
              )}

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.005 }}
                whileTap={{ scale: loading ? 1 : 0.99 }}
                className="btn btn-primary w-full h-12 text-base"
              >
                {loading ? (
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <>Créer mon compte <ArrowRight size={17} /></>
                )}
              </motion.button>

              <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                En créant un compte, vous acceptez nos{' '}
                <a href="#" className="text-emerald-500 hover:underline">CGU</a> et notre{' '}
                <a href="#" className="text-emerald-500 hover:underline">politique de confidentialité</a>.
              </p>
            </form>

            <p className="text-center mt-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Déjà un compte ?{' '}
              <Link href="/login" className="text-emerald-500 font-semibold hover:text-emerald-400 transition-colors">
                Se connecter
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
