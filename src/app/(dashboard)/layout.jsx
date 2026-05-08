'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { usePathname } from 'next/navigation'

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/events': 'Événements',
  '/events/new': 'Nouvel événement',
  '/polls': 'Sondages',
  '/team': 'Mon Équipe',
  '/messages': 'Messages',
  '/profile': 'Mon Profil',
}

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  const title = pageTitles[pathname] ||
    (pathname.startsWith('/events/') ? 'Détail de l\'événement' : 'Sportlify')

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setMobileOpen(true)} title={title} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
