'use client'

import { Button } from '@/components/ui/button'
import { User, Palette, Donut as Font, Code2, LogOut } from 'lucide-react'

type SettingsTab = 'profile' | 'brand' | 'colors' | 'fonts' | 'api' | 'billing'

interface SettingsNavProps {
  activeTab: SettingsTab
  onTabChange: (tab: SettingsTab) => void
}

const tabs: Array<{ id: SettingsTab; label: string; icon: React.ReactNode }> = [
  { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
  { id: 'brand', label: 'Brand Assets', icon: <Palette className="h-4 w-4" /> },
  { id: 'colors', label: 'Color Palette', icon: <Palette className="h-4 w-4" /> },
  { id: 'fonts', label: 'Fonts', icon: <Font className="h-4 w-4" /> },
  { id: 'api', label: 'API Keys', icon: <Code2 className="h-4 w-4" /> },
]

export function SettingsNav({ activeTab, onTabChange }: SettingsNavProps) {
  return (
    <>
      {/* Mobile: Horizontal tabs */}
      <div className="md:hidden w-full border-b border-border bg-card flex-shrink-0">
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm whitespace-nowrap transition-colors flex-shrink-0 ${
                activeTab === tab.id
                  ? 'border-b-2 border-primary text-primary font-medium'
                  : 'text-foreground/60 hover:text-foreground'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop: Left sidebar */}
      <div className="hidden md:flex md:w-48 border-r border-border bg-card p-4 flex-col flex-shrink-0 h-full">
        <h3 className="text-xs font-semibold text-foreground/60 uppercase px-3 py-2 mb-4">Settings</h3>
        
        <nav className="space-y-1 flex-1 overflow-y-auto">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              variant={activeTab === tab.id ? 'default' : 'ghost'}
              className="w-full justify-start gap-3"
            >
              {tab.icon}
              <span className="text-sm">{tab.label}</span>
            </Button>
          ))}
        </nav>

        <div className="border-t border-border mt-4 pt-4">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-destructive hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Logout</span>
          </Button>
        </div>
      </div>
    </>
  )
}
