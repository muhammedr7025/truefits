'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Upload, Eye } from 'lucide-react'

export function BrandAssets() {
  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Brand Assets</h2>
        <p className="text-foreground/60">Manage your brand logo and assets</p>
      </div>

      <div className="space-y-6">
        {/* Logo Upload */}
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Brand Logo</h3>
          
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition cursor-pointer">
            <Upload className="h-8 w-8 text-foreground/40 mx-auto mb-2" />
            <p className="text-sm text-foreground/60 mb-1">Drag and drop your logo</p>
            <p className="text-xs text-foreground/40">PNG, SVG or JPG up to 5MB</p>
          </div>

          <p className="text-xs text-foreground/60">
            Your logo will be used in all exported size charts and public links
          </p>
        </Card>

        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Template Preview</h3>
          <p className="text-sm text-foreground/60">Browse and use template designs</p>
          
          <div className="grid grid-cols-2 gap-3">
            {['Apparel', 'Accessories', 'Footwear', 'Ethnicwear'].map((template) => (
              <button
                key={template}
                className="aspect-video rounded-lg border border-border hover:border-primary/30 bg-muted/30 flex flex-col items-center justify-center group transition"
              >
                <span className="text-2xl group-hover:scale-110 transition">📋</span>
                <p className="text-xs mt-2 text-foreground/60 group-hover:text-foreground">{template}</p>
                <p className="text-xs text-foreground/40 group-hover:text-foreground/60 flex items-center gap-1 mt-1">
                  <Eye className="h-3 w-3" /> Preview
                </p>
              </button>
            ))}
          </div>
        </Card>

        {/* Icon Preview */}
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Logo Preview</h3>
          
          <div className="bg-muted rounded-lg p-12 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-2">📦</div>
              <p className="text-sm text-foreground/60">No logo uploaded</p>
            </div>
          </div>

          <Button variant="outline" className="text-sm">
            Remove Logo
          </Button>
        </Card>
      </div>
    </div>
  )
}
