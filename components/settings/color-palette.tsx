'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Lock } from 'lucide-react'

export function ColorPalette() {
  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Brand Colors</h2>
        <p className="text-foreground/60">Customize your brand color palette</p>
      </div>

      <div className="space-y-6">
        <Card className="p-6 bg-muted/30 border-muted">
          <div className="flex items-center gap-3">
            <Lock className="h-5 w-5 text-destructive flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">Brand Color Customization</h3>
              <p className="text-sm text-foreground/60">Available in Growth and Pro plans</p>
            </div>
          </div>
        </Card>

        {/* Preset Colors */}
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Current Colors</h3>
          
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: 'Primary', color: '#6366F1' },
              { name: 'Secondary', color: '#3B82F6' },
              { name: 'Accent', color: '#8B5CF6' },
            ].map((item) => (
              <div key={item.name} className="text-center">
                <div
                  className="w-full h-20 rounded-lg mb-2 border-2 border-border"
                  style={{ backgroundColor: item.color }}
                ></div>
                <p className="text-sm text-foreground/70">{item.name}</p>
                <p className="text-xs text-foreground/50">{item.color}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
