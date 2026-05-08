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
  'Messagerie d\'équipe intégrée',
  'Statistiques et performances',
]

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

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--bg)' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-12 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 gradient-emerald rounded-3xl flex items-center justify-center mx-auto mb-6 animate-float shadow-xl shadow-emerald-500/30">
            <Check size={28} className="text-white" />
          </div>
          <h2 className="text-2xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>
            Compte créé ! 🎉
          </h2>
          <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
            Vérifiez votre email pour confirmer votre compte, puis connectez-vous.
          </p>
          <Link href="/login" className="btn-primary px-6 py-3 rounded-xl inline-flex items-center gap-2">
            Se connecter <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg)' }}>
      {/* Left - Visual */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }} />
        </div>
        <div className="relative z-10 flex flex-col justify-center w-full p-12">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 gradient-emerald rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Zap size={20} className="text-white" />
            </div>
            <span className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
              Sport<span className="gradient-text">lify</span>
            </span>
          </div>

          <h2 className="text-3xl font-black mb-4" style={{ color: 'var(--text-primary)' }}>
            Tout ce dont votre équipe a besoin
          </h2>
          <p className="mb-10" style={{ color: 'var(--text-secondary)' }}>
            Rejoignez des milliers d'équipes qui organisent leur vie sportive avec Sportlify.
          </p>

          <ul className="space-y-4">
            {perks.map((perk, i) => (
              <motion.li
                key={perk}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-6 h-6 gradient-emerald rounded-full flex items-center justify-center flex-shrink-0">
                  <Check size={12} className="text-white" />
                </div>
                <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{perk}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-12 p-6 card">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 avatar text-sm">AM</div>
              <div>
                <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Alexandre M.</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Capitaine — FC Spartans</p>
              </div>
            </div>
            <p className="text-sm italic" style={{ color: 'var(--text-secondary)' }}>
              "Sportlify a révolutionné la gestion de notre équipe. Plus besoin de 5 groupes WhatsApp !"
            </p>
          </div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between p-6">
          <Link href="/" className="flex items-center gap-2 lg:hidden">
            <div className="w-7 h-7 gradient-emerald rounded-lg flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="font-black" style={{ color: 'var(--text-primary)' }}>
              Sport<span className="gradient-text">lify</span>
            </span>
          </Link>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            <div className="mb-8">
              <h1 className="text-3xl font-black mb-2" style={{ color: 'var(--text-primary)' }}>
                Créer un compte
              </h1>
              <p style={{ color: 'var(--text-secondary)' }}>
                Gratuit, sans carte bancaire requise.
              </p>
            </div>

            {isDemo && (
              <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  🎮 Mode démo — Supabase non configuré. L'inscription crée une session locale.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  Nom complet <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    name="full_name"
                    value={form.full_name}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    required
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com"
                    required
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  Mot de passe <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Min. 6 caractères"
                    required
                    className="input-field pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {form.password && (
                  <div className="mt-2 flex gap-1">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          form.password.length >= i * 3
                            ? i <= 2 ? 'bg-red-500' : i === 3 ? 'bg-amber-500' : 'bg-emerald-500'
                            : 'bg-[var(--border)]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-red-500 text-center bg-red-500/10 border border-red-500/20 rounded-xl p-3"
                >
                  {error}
                </motion.p>
              )}

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="btn-primary w-full py-3 rounded-xl text-base flex items-center justify-center gap-2"
              >
                {loading ? (
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <>Créer mon compte <ArrowRight size={18} /></>
                )}
              </motion.button>

              <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                En créant un compte, vous acceptez nos{' '}
                <a href="#" className="text-emerald-500">CGU</a> et notre{' '}
                <a href="#" className="text-emerald-500">politique de confidentialité</a>.
              </p>
            </form>

            <p className="text-center mt-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Déjà un compte ?{' '}
              <Link href="/login" className="text-emerald-500 font-semibold hover:text-emerald-400">
                Se connecter
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
