'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import {
  Zap, Calendar, Users, MessageSquare, TrendingUp,
  CheckCircle, ArrowRight, Trophy, Bell,
  Star, ChevronRight, Play, BarChart3, Vote, Car, Award
} from 'lucide-react'
import { ThemeToggle } from '@/components/layout/ThemeToggle'

const features = [
  {
    icon: Calendar,
    title: 'Planification fluide',
    description: 'Créez matchs, entraînements et réunions. Convocations envoyées automatiquement.',
    accent: 'emerald',
  },
  {
    icon: CheckCircle,
    title: 'Présences en un clic',
    description: 'Chaque joueur indique sa disponibilité. Visualisez l\'effectif en temps réel.',
    accent: 'blue',
  },
  {
    icon: MessageSquare,
    title: 'Communication unifiée',
    description: 'Messagerie d\'équipe, annonces épinglées. Fini les groupes WhatsApp.',
    accent: 'purple',
  },
  {
    icon: Vote,
    title: 'Sondages collaboratifs',
    description: 'Décidez à plusieurs : couleur du maillot, restaurant, horaires...',
    accent: 'amber',
  },
  {
    icon: Car,
    title: 'Covoiturage intégré',
    description: 'Pour les déplacements, trouvez un siège ou proposez le vôtre en un clin d\'œil.',
    accent: 'rose',
  },
  {
    icon: Award,
    title: 'Vote MVP & stats',
    description: 'Élisez le joueur du match. Suivez stats, buts, passes, présence.',
    accent: 'cyan',
  },
]

const accentClasses = {
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-500', ring: 'ring-emerald-500/20' },
  blue: { bg: 'bg-blue-500/10', text: 'text-blue-500', ring: 'ring-blue-500/20' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-500', ring: 'ring-purple-500/20' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-500', ring: 'ring-amber-500/20' },
  rose: { bg: 'bg-rose-500/10', text: 'text-rose-500', ring: 'ring-rose-500/20' },
  cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-500', ring: 'ring-cyan-500/20' },
}

const stats = [
  { value: '50K+', label: 'Sportifs actifs' },
  { value: '2 800+', label: 'Équipes' },
  { value: '98%', label: 'Satisfaction' },
  { value: '120K+', label: 'Événements créés' },
]

const steps = [
  { step: '01', title: 'Créez votre équipe', desc: 'Inscrivez-vous et créez votre équipe en 30 secondes.' },
  { step: '02', title: 'Invitez vos joueurs', desc: 'Partagez un code d\'invitation à vos coéquipiers.' },
  { step: '03', title: 'Planifiez & jouez', desc: 'Créez vos événements et restez connectés.' },
]

export default function LandingPage() {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)

  useEffect(() => {
    if (!titleRef.current || !subtitleRef.current) return

    gsap.set('.hero-word', { y: 80, opacity: 0 })
    gsap.set(subtitleRef.current, { y: 20, opacity: 0 })
    gsap.set('.hero-cta', { y: 20, opacity: 0 })

    const tl = gsap.timeline({ delay: 0.15 })
    tl.to('.hero-word', { y: 0, opacity: 1, stagger: 0.07, duration: 0.85, ease: 'power3.out' })
      .to(subtitleRef.current, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.4')
      .to('.hero-cta', { y: 0, opacity: 1, stagger: 0.08, duration: 0.4, ease: 'power2.out' }, '-=0.3')

    return () => tl.kill()
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: 'var(--bg)' }}>
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 h-16 glass border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 gradient-emerald rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Sport<span className="gradient-text">lify</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {['Fonctionnalités', 'Comment ça marche', 'Tarifs'].map(item => (
              <a key={item} href="#" className="text-sm font-medium transition-colors hover:text-emerald-500"
                style={{ color: 'var(--text-secondary)' }}>
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Link href="/login" className="hidden sm:inline-flex h-9 items-center px-3 text-sm font-semibold transition-colors hover:text-emerald-500"
              style={{ color: 'var(--text-secondary)' }}>
              Connexion
            </Link>
            <Link href="/register" className="btn btn-primary h-9 px-4">
              Commencer <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-4">
        {/* Decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl"
            style={{ background: 'radial-gradient(circle, #34d399 0%, transparent 70%)' }} />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-emerald-500/30 mb-7"
            style={{ borderColor: 'rgba(16,185,129,0.3)' }}
          >
            <Star size={12} className="fill-emerald-500 text-emerald-500" />
            <span className="text-xs font-semibold text-emerald-500">La plateforme N°1 des équipes amateurs</span>
          </motion.div>

          <h1 ref={titleRef}
            className="text-[44px] sm:text-7xl lg:text-8xl font-black leading-[1.05] tracking-[-0.03em] mb-6 text-balance"
            style={{ color: 'var(--text-primary)' }}>
            <span className="hero-word inline-block">Gérez</span>{' '}
            <span className="hero-word inline-block">votre</span>{' '}
            <span className="hero-word inline-block">équipe,</span>
            <br />
            <span className="hero-word inline-block gradient-text">libérez</span>{' '}
            <span className="hero-word inline-block gradient-text">votre</span>{' '}
            <span className="hero-word inline-block gradient-text">jeu.</span>
          </h1>

          <p ref={subtitleRef}
            className="text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-pretty"
            style={{ color: 'var(--text-secondary)' }}>
            Planifiez vos événements, gérez les présences, communiquez avec vos joueurs.
            Tout ce dont votre club a besoin, pensé pour vous.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/register" className="hero-cta btn btn-primary h-12 px-7 text-base">
              Créer mon équipe gratuitement <ArrowRight size={18} />
            </Link>
            <Link href="/dashboard" className="hero-cta btn btn-secondary h-12 px-7 text-base">
              <Play size={15} className="text-emerald-500" />
              Voir la démo live
            </Link>
          </div>

          <p className="hero-cta mt-5 text-xs" style={{ color: 'var(--text-muted)' }}>
            Gratuit · Sans carte bancaire · Configuration en 30 secondes
          </p>

          {/* App preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease: 'easeOut' }}
            className="mt-16 sm:mt-20 relative max-w-5xl mx-auto"
          >
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-emerald-500/30 to-transparent blur-xl opacity-50 -z-10" />
            <div className="glass-elevated rounded-2xl sm:rounded-3xl overflow-hidden">
              {/* Browser chrome */}
              <div className="h-9 flex items-center gap-2 px-4 border-b" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
                <div className="flex gap-1.5">
                  {['#ef4444', '#f59e0b', '#10b981'].map(c => (
                    <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
                  ))}
                </div>
                <div className="ml-4 px-3 py-1 rounded-md text-xs font-mono" style={{ background: 'var(--bg)', color: 'var(--text-muted)' }}>
                  sportlify.app/dashboard
                </div>
              </div>
              {/* Content */}
              <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                <div className="md:col-span-2 space-y-3">
                  {/* Team header */}
                  <div className="card p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 gradient-emerald rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                        <Trophy size={18} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>FC Spartans</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Football · 12 joueurs</p>
                      </div>
                      <div className="ml-auto flex gap-1.5">
                        {[1,2,3,4].map(i => (
                          <div key={i} className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-[10px] font-bold text-white avatar-${i}`}
                            style={{ borderColor: 'var(--bg-card-solid)' }}>
                            {['AM','LB','TP','HM'][i-1]}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'V', val: 8, color: '#10b981' },
                        { label: 'N', val: 3, color: '#f59e0b' },
                        { label: 'D', val: 2, color: '#ef4444' },
                      ].map(s => (
                        <div key={s.label} className="rounded-xl p-2.5 text-center" style={{ background: 'var(--bg-secondary)' }}>
                          <p className="text-[10px] font-semibold" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
                          <p className="text-xl font-black" style={{ color: s.color }}>{s.val}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Next event */}
                  <div className="card p-4">
                    <p className="text-[10px] font-semibold mb-2 tracking-wider" style={{ color: 'var(--text-muted)' }}>PROCHAIN MATCH</p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex flex-col items-center justify-center bg-red-500/10">
                        <span className="text-[9px] font-bold text-red-500">SAM</span>
                        <span className="text-base font-black leading-none text-red-500">14</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>vs FC Eagles</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Stade Municipal · 14h00</p>
                      </div>
                      <div className="text-right">
                        <p className="text-base font-black text-emerald-500">75%</p>
                        <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>présence</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="card p-4">
                    <p className="text-[10px] font-semibold mb-2 tracking-wider" style={{ color: 'var(--text-muted)' }}>SONDAGE EN COURS</p>
                    <p className="text-sm font-bold mb-3" style={{ color: 'var(--text-primary)' }}>🍕 Restau d'équipe ?</p>
                    <div className="space-y-1.5">
                      {[{ l: 'Pizza Place', p: 60 }, { l: 'Le Bistrot', p: 30 }].map(o => (
                        <div key={o.l}>
                          <div className="flex justify-between text-xs mb-1">
                            <span style={{ color: 'var(--text-secondary)' }}>{o.l}</span>
                            <span className="font-bold text-emerald-500">{o.p}%</span>
                          </div>
                          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
                            <div className="h-full gradient-emerald" style={{ width: `${o.p}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="card p-4">
                    <p className="text-[10px] font-semibold mb-2 tracking-wider" style={{ color: 'var(--text-muted)' }}>ANNONCE</p>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      🏆 <strong style={{ color: 'var(--text-primary)' }}>Coach :</strong> RDV samedi à 13h pour l'échauffement. Maillot vert.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 px-4 border-y" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl font-black gradient-text mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-28 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-sm font-bold text-emerald-500 mb-3 uppercase tracking-wider"
            >
              Fonctionnalités
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl font-black mb-4 tracking-tight text-balance"
              style={{ color: 'var(--text-primary)' }}
            >
              Tout ce qu'il vous faut, <span className="gradient-text">rien de superflu.</span>
            </motion.h2>
            <p className="text-base sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
              Des outils pensés pour les équipes amateurs et semi-pro qui veulent jouer mieux ensemble.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, i) => {
              const a = accentClasses[feature.accent]
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.06 }}
                  className="card card-hover p-6"
                >
                  <div className={`w-11 h-11 ${a.bg} rounded-xl flex items-center justify-center mb-4`}>
                    <feature.icon size={20} className={a.text} />
                  </div>
                  <h3 className="font-bold text-lg mb-2 tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28 px-4" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-bold text-emerald-500 mb-3 uppercase tracking-wider">
              En 3 étapes
            </span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Lancez votre équipe en 30 secondes.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 gradient-emerald rounded-2xl flex items-center justify-center text-white font-black text-sm mb-4 shadow-lg shadow-emerald-500/25">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-lg mb-2 tracking-tight" style={{ color: 'var(--text-primary)' }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card p-10 sm:p-14 relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-50 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at top, rgba(16,185,129,0.15) 0%, transparent 60%)' }} />
            <div className="relative">
              <div className="w-16 h-16 gradient-emerald rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/30 animate-float">
                <Zap size={28} className="text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-black mb-3 tracking-tight text-balance" style={{ color: 'var(--text-primary)' }}>
                Prêt à transformer votre équipe ?
              </h2>
              <p className="text-base sm:text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
                Rejoignez des milliers d'équipes qui s'organisent mieux avec Sportlify.
              </p>
              <Link href="/register" className="btn btn-primary h-12 px-7 text-base">
                Commencer gratuitement <ChevronRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 gradient-emerald rounded-lg flex items-center justify-center">
              <Zap size={12} className="text-white" />
            </div>
            <span className="font-black" style={{ color: 'var(--text-primary)' }}>
              Sport<span className="gradient-text">lify</span>
            </span>
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © 2025 Sportlify. Fait avec ❤️ pour les sportifs.
          </p>
          <div className="flex gap-5">
            {['Confidentialité', 'CGU', 'Contact'].map(l => (
              <a key={l} href="#" className="text-xs transition-colors hover:text-emerald-500"
                style={{ color: 'var(--text-muted)' }}>{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
