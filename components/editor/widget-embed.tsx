'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Code2, Copy, Lock } from 'lucide-react'
import { useState } from 'react'

interface WidgetEmbedProps {
  isLoggedIn: boolean
}

export function WidgetEmbed({ isLoggedIn }: WidgetEmbedProps) {
  const [copied, setCopied] = useState(false)

  if (!isLoggedIn) {
    return (
      <Card className="p-6 bg-muted/30 border-muted">
        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-destructive flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">Widget Embed</h3>
            <p className="text-sm text-foreground/60">Upgrade to Growth plan to embed on your website</p>
          </div>
        </div>
      </Card>
    )
  }

  const embedCode = `<script src="https://truefit.io/widget.js" data-id="PROJECT_ID"></script>`

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <Code2 className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-foreground">Embed on Your Website</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-foreground block mb-2">Mode</label>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-xs">Popup</Button>
            <Button variant="outline" size="sm" className="text-xs">Inline</Button>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-foreground block mb-2">Measurement Type</label>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-xs">Body</Button>
            <Button variant="outline" size="sm" className="text-xs">Garment</Button>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-foreground block mb-2">Embed Code</label>
          <div className="relative">
            <pre className="bg-foreground/5 border border-border rounded p-3 text-xs overflow-auto">
              <code>{embedCode}</code>
            </pre>
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-2 right-2 h-7 w-7 p-0"
              onClick={handleCopy}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
