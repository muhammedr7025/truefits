'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { SettingsNav } from '@/components/settings/nav'
import { ProfileSettings } from '@/components/settings/profile'
import { BrandAssets } from '@/components/settings/brand-assets'
import { ColorPalette } from '@/components/settings/color-palette'
import { FontSettings } from '@/components/settings/fonts'
import { ApiKeys } from '@/components/settings/api-keys'

type SettingsTab = 'profile' | 'brand' | 'colors' | 'fonts' | 'api' | 'billing'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile')

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileSettings />
      case 'brand':
        return <BrandAssets />
      case 'colors':
        return <ColorPalette />
      case 'fonts':
        return <FontSettings />
      case 'api':
        return <ApiKeys />
      default:
        return null
    }
  }

  return (
    <DashboardLayout onCreateProject={() => {}}>
      <div className="flex flex-col md:flex-row h-full w-full overflow-hidden gap-0">
        {/* Settings Nav - Mobile: full width tabs, Desktop: left sidebar */}
        <SettingsNav activeTab={activeTab} onTabChange={setActiveTab} />
        
        {/* Content Area */}
        <div className="flex-1 overflow-auto w-full">
          {renderContent()}
        </div>
      </div>
    </DashboardLayout>
  )
}
