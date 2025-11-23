'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Lock } from 'lucide-react'

export function PlanUsage() {
  const chartsUsed = 8
  const chartsLimit = 10
  const storageUsed = 450
  const storageLimit = 1000
  
  const chartsPercent = (chartsUsed / chartsLimit) * 100
  const storagePercent = (storageUsed / storageLimit) * 100

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Free Plan Usage</h3>
        <Link href="/billing" className="block">
          <Button variant="outline" size="sm">Upgrade</Button>
        </Link>
      </div>

      <div className="space-y-6">
        {/* Charts */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-foreground">Charts Created</label>
            <span className="text-sm text-foreground/60">{chartsUsed} / {chartsLimit}</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div 
              className="bg-blue-500 h-full transition-all duration-300"
              style={{ width: `${chartsPercent}%` }}
            />
          </div>
        </div>

        {/* Storage */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-foreground">Storage Used</label>
            <span className="text-sm text-foreground/60">{storageUsed}MB / {storageLimit}MB</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div 
              className="bg-green-500 h-full transition-all duration-300"
              style={{ width: `${storagePercent}%` }}
            />
          </div>
        </div>

        {/* Features */}
        <div className="border-t border-border pt-6">
          <h4 className="text-sm font-medium text-foreground mb-3">Available Features</h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-foreground/70">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Basic size charts
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground/70">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Standard templates
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground/70">
              <Lock className="h-3 w-3" />
              <span>Custom fonts</span>
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground/70">
              <Lock className="h-3 w-3" />
              <span>HD exports</span>
            </li>
          </ul>
        </div>
      </div>
    </Card>
  )
}
