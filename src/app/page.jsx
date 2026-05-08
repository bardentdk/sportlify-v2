'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import {
  Zap, Calendar, Users, MessageSquare, TrendingUp,
  CheckCircle, ArrowRight, Trophy, Shield, Bell,
  Star, ChevronRight, Play
} from 'lucide-react'
import { ThemeToggle } from '@/components/layout/ThemeToggle'

const features = [
  {
    icon: Calendar,
    title: 'Planification d\'événements',
    description: 'Créez des matchs, entraînements et réunions en quelques clics. Gérez vos convocations facilement.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: CheckCircle,
    title: 'Suivi des présences',
    description: 'Chaque joueur indique sa disponibilité. Visualisez en temps réel qui sera présent.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    icon: MessageSquare,
    title: 'Communication d\'équipe',
    description: 'Messagerie intégrée, annonces importantes, tout en un seul endroit pour votre équipe.',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
  {
    icon: TrendingUp,
    title: 'Statistiques & Performances',
    description: 'Suivez les stats de présence, les résultats et les performances de votre équipe.',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    icon: Users,
    title: 'Gestion de l\'effectif',
    description: 'Fiches joueurs complètes, rôles, numéros de maillot et informations de contact.',
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
  },
  {
    icon: Bell,
    title: 'Notifications intelligentes',
    description: 'Rappels automatiques avant les événements, alertes de présence faible, et plus encore.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10',
  },
]

const stats = [
  { value: '50K+', label: 'Sportifs actifs' },
  { value: '2,800+', label: 'Équipes' },
  { value: '98%', label: 'Satisfaction' },
  { value: '120K+', label: 'Événements créés' },
]

const steps = [
  { step: '01', title: 'Créez votre équipe', desc: 'Inscrivez-vous et créez votre équipe en 30 secondes.' },
  { step: '02', title: 'Invitez vos joueurs', desc: 'Partagez un code d\'invitation simple à vos coéquipiers.' },
  { step: '03', title: 'Planifiez & communiquez', desc: 'Créez vos événements et restez connectés facilement.' },
]

export default function LandingPage() {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)

  useEffect(() => {
    if (!titleRef.current || !subtitleRef.current) return

    const tl = gsap.timeline({ delay: 0.2 })
    tl.fromTo(
      titleRef.current.querySelectorAll('.word'),
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: 'power3.out' }
    )
    tl.fromTo(
      subtitleRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    )

    return () => tl.kill()
  }, [])

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 h-16 glass border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 gradient-emerald rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Sport<span className="gradient-text">lify</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {['Fonctionnalités', 'Comment ça marche', 'Tarifs'].map(item => (
              <a key={item} href="#" className="text-sm font-medium hover:text-emerald-500 transition-colors"
                style={{ color: 'var(--text-secondary)' }}>
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login" className="hidden sm:block text-sm font-semibold hover:text-emerald-500 transition-colors"
              style={{ color: 'var(--text-secondary)' }}>
              Connexion
            </Link>
            <Link href="/register"
              className="btn-primary text-sm px-4 py-2 rounded-xl inline-flex items-center gap-1.5">
              Commencer <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="relative pt-32 pb-24 px-4 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }} />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #059669 0%, transparent 70%)' }} />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/30 text-emerald-500 text-sm font-semibold mb-8"
          >
            <Star size={14} className="fill-emerald-500" />
            La plateforme N°1 pour les équipes sportives
          </motion.div>

          <h1 ref={titleRef} className="text-5xl sm:text-7xl font-black leading-tight tracking-tight mb-6"
            style={{ color: 'var(--text-primary)' }}>
            {['Gérez', 'votre', 'équipe,'].map((word, i) => (
              <span key={i} className="word inline-block mr-4 sm:mr-6">{word}</span>
            ))}
            <br />
            {['libérez', 'votre', 'jeu.'].map((word, i) => (
              <span key={i} className={`word inline-block mr-4 sm:mr-6 ${i >= 0 ? 'gradient-text' : ''}`}>{word}</span>
            ))}
          </h1>

          <p ref={subtitleRef} className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}>
            Planifiez vos événements, gérez les présences, communiquez avec votre équipe.
            Tout ce dont votre club a besoin, en un seul endroit.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/register"
              className="btn-primary px-8 py-3.5 rounded-xl text-base inline-flex items-center gap-2 shadow-xl shadow-emerald-500/20">
              Créer mon équipe gratuitement
              <ArrowRight size={18} />
            </Link>
            <Link href="/dashboard"
              className="btn-secondary px-8 py-3.5 rounded-xl text-base inline-flex items-center gap-2">
              <Play size={16} className="text-emerald-500" />
              Voir la démo
            </Link>
          </motion.div>

          {/* App preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-16 relative"
          >
            <div className="glass-elevated rounded-3xl overflow-hidden border border-[var(--border)] max-w-4xl mx-auto">
              <div className="h-8 flex items-center gap-2 px-4 border-b border-[var(--border)] bg-[var(--bg-secondary)]">
                <div className="flex gap-1.5">
                  {['bg-red-500', 'bg-amber-500', 'bg-emerald-500'].map(c => (
                    <div key={c} className={`w-3 h-3 rounded-full ${c}`} />
                  ))}
                </div>
              </div>
              <div className="p-4 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                {/* Mini dashboard preview */}
                <div className="sm:col-span-2 space-y-3">
                  <div className="card p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 gradient-emerald rounded-lg flex items-center justify-center">
                        <Trophy size={14} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>FC Spartans</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Football · 12 joueurs</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[{ v: '8V', c: 'text-emerald-500' }, { v: '3N', c: 'text-amber-500' }, { v: '2D', c: 'text-red-500' }].map(s => (
                        <div key={s.v} className="text-center p-2 rounded-xl bg-[var(--bg-secondary)]">
                          <p className={`text-lg font-black ${s.c}`}>{s.v}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="card p-4">
                    <p className="text-xs font-semibold mb-3" style={{ color: 'var(--text-muted)' }}>PROCHAIN ÉVÉNEMENT</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                        <Calendar size={18} className="text-emerald-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Match vs FC Eagles</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Dans 2 jours · Domicile</p>
                      </div>
                      <div className="flex gap-1">
                        {['bg-emerald-500', 'bg-emerald-500', 'bg-red-500'].map((c, i) => (
                          <div key={i} className={`w-5 h-5 ${c} rounded-full border-2 border-[var(--bg-card)]`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="card p-4">
                    <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>PRÉSENCE</p>
                    <div className="text-3xl font-black text-emerald-500">87%</div>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>ce mois</p>
                  </div>
                  <div className="card p-4">
                    <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>MESSAGES</p>
                    <div className="space-y-2">
                      {['Coach: RDV 14h!', 'Alex: 🏆 Victoire!'].map(m => (
                        <p key={m} className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{m}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 border-y border-[var(--border)]" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-black gradient-text mb-1">{stat.value}</div>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl font-black mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              Tout ce qu'il vous faut
            </motion.h2>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
              Des outils puissants pensés pour les équipes sportives amateurs et semi-pro.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="card p-6 cursor-default"
              >
                <div className={`w-12 h-12 ${feature.bg} rounded-2xl flex items-center justify-center mb-4`}>
                  <feature.icon size={22} className={feature.color} />
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4" style={{ color: 'var(--text-primary)' }}>
              3 étapes pour commencer
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-px border-t-2 border-dashed border-emerald-500/30 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 gradient-emerald rounded-2xl flex items-center justify-center text-white font-black text-sm mb-4 shadow-lg shadow-emerald-500/20">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>{step.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-5"
              style={{ background: 'radial-gradient(circle at 50% 0%, #10b981 0%, transparent 60%)' }} />
            <div className="relative">
              <div className="w-16 h-16 gradient-emerald rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/30 animate-float">
                <Zap size={28} className="text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-black mb-4" style={{ color: 'var(--text-primary)' }}>
                Prêt à transformer votre équipe ?
              </h2>
              <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
                Rejoignez des milliers d'équipes qui utilisent Sportlify pour mieux s'organiser.
              </p>
              <Link href="/register"
                className="btn-primary px-8 py-4 rounded-xl text-base inline-flex items-center gap-2">
                Commencer gratuitement
                <ChevronRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 gradient-emerald rounded-lg flex items-center justify-center">
              <Zap size={12} className="text-white" />
            </div>
            <span className="font-black" style={{ color: 'var(--text-primary)' }}>
              Sport<span className="gradient-text">lify</span>
            </span>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            © 2025 Sportlify. Fait avec ❤️ pour les sportifs.
          </p>
          <div className="flex gap-6">
            {['Confidentialité', 'CGU', 'Contact'].map(l => (
              <a key={l} href="#" className="text-sm hover:text-emerald-500 transition-colors"
                style={{ color: 'var(--text-muted)' }}>{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
