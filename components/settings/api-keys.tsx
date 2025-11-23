'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Lock, Copy, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

export function ApiKeys() {
  const [showKey, setShowKey] = useState(false)

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">API Keys</h2>
        <p className="text-foreground/60">Manage your API credentials for integrations</p>
      </div>

      <div className="space-y-6">
        {/* Locked Feature */}
        <Card className="p-6 bg-muted/30 border-muted">
          <div className="flex items-center gap-3">
            <Lock className="h-5 w-5 text-destructive flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">API Access</h3>
              <p className="text-sm text-foreground/60">Available in Pro plan only</p>
            </div>
          </div>
        </Card>

        {/* Placeholder Content */}
        <Card className="p-6 space-y-4 opacity-50">
          <h3 className="font-semibold text-foreground">Active Keys</h3>
          
          <div className="space-y-2">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="text-sm font-medium text-foreground">API Key {i}</p>
                  <p className="text-xs text-foreground/60">pk_live_••••••••••••••••</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    {showKey ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Button variant="outline" className="text-sm" disabled>
            Generate New Key
          </Button>
        </Card>
      </div>
    </div>
  )
}
