'use client'

import { motion } from 'framer-motion'
import { Menu, Bell, Search } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { Avatar } from '@/components/ui/Avatar'
import { useAuth } from '@/contexts/AuthContext'
import { useState } from 'react'

export function Header({ onMenuClick, title }) {
  const { profile } = useAuth()
  const [hasNotif] = useState(true)

  return (
    <header className="sticky top-0 z-30 glass border-b border-[var(--border)] px-4 sm:px-6 h-16 flex items-center gap-4">
      {/* Mobile menu btn */}
      <motion.button
        onClick={onMenuClick}
        whileTap={{ scale: 0.9 }}
        className="lg:hidden p-2 rounded-xl hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
      >
        <Menu size={20} />
      </motion.button>

      {/* Title */}
      {title && (
        <h1 className="font-bold text-lg text-[var(--text-primary)] hidden sm:block">{title}</h1>
      )}

      <div className="flex-1" />

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-muted)] w-48 hover:border-emerald-500/30 transition-colors cursor-pointer">
        <Search size={14} />
        <span className="text-sm">Rechercher...</span>
      </div>

      {/* Notifications */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative p-2 rounded-xl glass hover:border-emerald-500/30 text-[var(--text-secondary)] transition-colors"
      >
        <Bell size={18} />
        {hasNotif && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[var(--bg)]" />
        )}
      </motion.button>

      {/* Theme toggle */}
      <ThemeToggle />

      {/* Avatar */}
      <Avatar name={profile?.full_name || 'U'} size="sm" src={profile?.avatar_url} />
    </header>
  )
}
