'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { ThemeToggle } from '@/components/layout/ThemeToggle'

export default function LoginPage() {
  const router = useRouter()
  const { signIn, isDemo } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error: signInError } = await signIn(form)
    if (signInError) {
      setError('Email ou mot de passe incorrect.')
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  async function handleDemo() {
    setLoading(true)
    await signIn({ email: 'demo@sportlify.app', password: 'demo' })
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2" style={{ background: 'var(--bg)' }}>
      {/* Form side */}
      <div className="flex flex-col min-h-screen lg:min-h-0">
        <div className="flex items-center justify-between p-5 sm:p-6">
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

        <div className="flex-1 flex items-center justify-center px-5 sm:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-md"
          >
            <div className="mb-7">
              <h1 className="text-3xl sm:text-4xl font-black mb-2 tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Bon retour 👋
              </h1>
              <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                Connectez-vous pour rejoindre votre équipe.
              </p>
            </div>

            {isDemo && (
              <motion.button
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={handleDemo}
                disabled={loading}
                className="w-full mb-6 p-4 rounded-2xl border text-left transition-all hover:scale-[1.01]"
                style={{
                  background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(16,185,129,0.05))',
                  borderColor: 'rgba(16,185,129,0.3)',
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 gradient-emerald rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sparkles size={16} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-emerald-500">Démo instantanée</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      Explorez l'app sans inscription. Cliquez ici.
                    </p>
                  </div>
                  <ArrowRight size={16} className="text-emerald-500 self-center" />
                </div>
              </motion.button>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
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
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Mot de passe
                  </label>
                  <a href="#" className="text-xs text-emerald-500 hover:text-emerald-400 font-medium">
                    Oublié ?
                  </a>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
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
                  <>Se connecter <ArrowRight size={17} /></>
                )}
              </motion.button>
            </form>

            <p className="text-center mt-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Pas encore de compte ?{' '}
              <Link href="/register" className="text-emerald-500 font-semibold hover:text-emerald-400 transition-colors">
                Créer un compte
              </Link>
            </p>
          </motion.div>
        </div>
      </div>

      {/* Visual side */}
      <div className="hidden lg:flex relative overflow-hidden gradient-emerald">
        {/* Animated rings */}
        <div className="absolute inset-0 overflow-hidden">
          {[0, 1, 2, 3].map(i => (
            <motion.div
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.4, 0.8], opacity: [0, 0.15, 0] }}
              transition={{ duration: 6, delay: i * 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white"
              style={{ width: `${300 + i * 150}px`, height: `${300 + i * 150}px` }}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col justify-center w-full p-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-16 h-16 bg-white/15 backdrop-blur rounded-3xl flex items-center justify-center mb-7 animate-float">
              <Zap size={28} className="text-white" />
            </div>
            <h2 className="text-4xl font-black mb-4 tracking-tight leading-tight">
              Votre équipe<br />vous attend.
            </h2>
            <p className="text-lg text-white/85 max-w-sm leading-relaxed">
              Connectez-vous pour retrouver vos événements, présences, sondages et messages.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 grid grid-cols-2 gap-3 max-w-sm"
          >
            {[
              { value: '3', label: 'Événements à venir', emoji: '📅' },
              { value: '12', label: 'Joueurs actifs', emoji: '👥' },
              { value: '87%', label: 'Taux de présence', emoji: '✅' },
              { value: '5', label: 'Nouveaux messages', emoji: '💬' },
            ].map(s => (
              <div key={s.label} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
                <div className="text-2xl mb-1.5">{s.emoji}</div>
                <div className="text-2xl font-black leading-none">{s.value}</div>
                <div className="text-xs text-white/75 mt-1.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
