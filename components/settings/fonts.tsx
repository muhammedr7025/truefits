'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Lock } from 'lucide-react'

export function FontSettings() {
  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Font Settings</h2>
        <p className="text-foreground/60">Choose fonts for your size charts</p>
      </div>

      <div className="space-y-6">
        {/* Available Fonts */}
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Available Fonts</h3>
          
          <div className="space-y-2">
            {['Inter', 'Poppins', 'Playfair Display', 'Roboto'].map((font, idx) => (
              <div
                key={font}
                className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition cursor-pointer"
                style={{ fontFamily: font }}
              >
                <span className="text-sm">{font}</span>
                {idx > 1 && (
                  <Lock className="h-4 w-4 text-destructive" />
                )}
              </div>
            ))}
          </div>

          <p className="text-xs text-foreground/60">
            Pro fonts available in Growth and Pro plans
          </p>
        </Card>

        {/* Font Upload */}
        <Card className="p-6 space-y-4 bg-muted/30 border-muted">
          <div className="flex items-center gap-3">
            <Lock className="h-5 w-5 text-destructive flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">Custom Fonts</h3>
              <p className="text-sm text-foreground/60">Upload your own fonts in Pro plan</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
