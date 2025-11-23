'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LayoutGrid, FolderOpen, Palette, Settings, HelpCircle, LogOut, Menu, X, CreditCard, Plus } from 'lucide-react'

interface DashboardLayoutProps {
  children: React.ReactNode
  onCreateProject: () => void
}

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  href: string
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutGrid className="h-5 w-5" />, href: '/dashboard' },
  { id: 'projects', label: 'Projects', icon: <FolderOpen className="h-5 w-5" />, href: '/dashboard' },
  { id: 'templates', label: 'Templates', icon: <Palette className="h-5 w-5" />, href: '/templates' },
  { id: 'billing', label: 'Billing', icon: <CreditCard className="h-5 w-5" />, href: '/billing' },
  { id: 'settings', label: 'Settings', icon: <Settings className="h-5 w-5" />, href: '/settings' },
]

export function DashboardLayout({ children, onCreateProject }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeNav, setActiveNav] = useState('dashboard')
  const router = useRouter()

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar - Hidden on mobile, can be toggled on tablet */}
      <div
        className={`fixed md:relative left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-40 ${
          sidebarOpen ? 'w-64' : '-translate-x-full md:translate-x-0'
        } md:translate-x-0 flex-shrink-0`}
      >
        <div className="p-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2 mb-8 hover:opacity-80 transition">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <span className="text-lg font-bold text-foreground">TrueFit</span>
          </Link>
          <Button
            onClick={onCreateProject}
            className="w-full bg-primary hover:bg-primary/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Chart
          </Button>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => {
                setActiveNav(item.id)
                if (window.innerWidth < 768) {
                  setSidebarOpen(false)
                }
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                activeNav === item.id
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-foreground/70 hover:bg-muted'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border bg-muted/30">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-foreground/70 hover:bg-muted transition">
            <HelpCircle className="h-5 w-5" />
            <span>Help & Support</span>
          </button>
        </div>
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Header */}
        <div className="sticky top-0 z-20 h-16 border-b border-border bg-background/80 backdrop-blur-sm flex items-center px-4 md:px-6 gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-muted rounded-lg transition md:hidden"
          >
            {sidebarOpen ? (
              <X className="h-5 w-5 text-foreground" />
            ) : (
              <Menu className="h-5 w-5 text-foreground" />
            )}
          </button>

          <div className="flex-1"></div>

          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-semibold cursor-pointer hover:bg-primary/30 transition">
              A
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-auto flex-1 w-full">
          {children}
        </div>
      </div>
    </div>
  )
}
