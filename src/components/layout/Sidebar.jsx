'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Calendar, Users, MessageSquare, User,
  Trophy, LogOut, ChevronRight, Zap, X, Vote
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { Avatar } from '@/components/ui/Avatar'
import { useRouter } from 'next/navigation'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/events', icon: Calendar, label: 'Événements' },
  { href: '/polls', icon: Vote, label: 'Sondages', badge: '3' },
  { href: '/team', icon: Users, label: 'Équipe' },
  { href: '/messages', icon: MessageSquare, label: 'Messages' },
  { href: '/profile', icon: User, label: 'Mon Profil' },
]

export function Sidebar({ mobileOpen, onMobileClose }) {
  const pathname = usePathname()
  const { profile, signOut, isDemo } = useAuth()
  const router = useRouter()

  async function handleSignOut() {
    await signOut()
    router.push('/')
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-5 mb-2">
        <div className="w-8 h-8 gradient-emerald rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Zap size={16} className="text-white" />
        </div>
        <span className="text-lg font-black tracking-tight text-[var(--text-primary)]">
          Sport<span className="gradient-text">lify</span>
        </span>
        {mobileOpen !== undefined && (
          <button onClick={onMobileClose} className="ml-auto p-1.5 rounded-lg hover:bg-[var(--bg-secondary)] lg:hidden">
            <X size={16} className="text-[var(--text-secondary)]" />
          </button>
        )}
      </div>

      {isDemo && (
        <div className="mx-3 mb-4 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
            🎮 Mode démo — Configurez Supabase pour le mode complet
          </p>
        </div>
      )}

      {/* Team */}
      <div className="mx-3 mb-4 px-3 py-3 rounded-xl bg-emerald-500/8 border border-emerald-500/15">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 gradient-emerald rounded-lg flex items-center justify-center">
            <Trophy size={14} className="text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[var(--text-primary)] truncate">FC Spartans</p>
            <p className="text-xs text-[var(--text-muted)]">Football • 12 joueurs</p>
          </div>
          <ChevronRight size={14} className="ml-auto text-[var(--text-muted)]" />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map(({ href, icon: Icon, label, badge }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              onClick={onMobileClose}
              className={`sidebar-link ${active ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span className="flex-1">{label}</span>
              {badge && !active && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-500 tabular-nums">
                  {badge}
                </span>
              )}
              {active && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                />
              )}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="p-3 mt-auto">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors">
          <Avatar name={profile?.full_name || 'U'} size="sm" src={profile?.avatar_url} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
              {profile?.full_name || 'Utilisateur'}
            </p>
            <p className="text-xs text-[var(--text-muted)] truncate">
              {profile?.position || 'Joueur'}
            </p>
          </div>
          <button
            onClick={handleSignOut}
            className="p-1.5 rounded-lg hover:bg-red-500/10 hover:text-red-500 text-[var(--text-muted)] transition-colors"
            title="Se déconnecter"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 glass border-r border-[var(--border)]">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-72 glass border-r border-[var(--border)] lg:hidden overflow-y-auto"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
