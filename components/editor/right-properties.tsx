'use client'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface RightPropertiesProps {
  selectedElement: { id: string; type: string } | null
  selectedTool: string
}

export function RightProperties({ selectedElement, selectedTool }: RightPropertiesProps) {
  if (!selectedElement && !selectedTool) {
    return (
      <div className="w-72 border-l border-border bg-card flex items-center justify-center p-6">
        <p className="text-center text-foreground/60 text-sm">
          Select an element or tool to see properties
        </p>
      </div>
    )
  }

  return (
    <div className="w-72 border-l border-border bg-card overflow-auto">
      <div className="p-4 space-y-4">
        {/* Text Properties */}
        {selectedElement?.type === 'text' && (
          <>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-2">Font Size</label>
              <Input type="number" defaultValue={24} className="bg-muted border-0" />
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-2">Font Color</label>
              <div className="flex gap-2">
                <div className="h-8 w-8 rounded border-2 border-gray-900 bg-gray-900 cursor-pointer"></div>
                <div className="h-8 w-8 rounded border border-border bg-white cursor-pointer"></div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-2">Alignment</label>
              <div className="flex gap-1 bg-muted p-1 rounded">
                <Button variant="ghost" size="sm" className="flex-1 text-xs h-7">Left</Button>
                <Button variant="ghost" size="sm" className="flex-1 text-xs h-7 bg-background">Center</Button>
                <Button variant="ghost" size="sm" className="flex-1 text-xs h-7">Right</Button>
              </div>
            </div>
          </>
        )}

        {/* Table Properties */}
        {selectedElement?.type === 'table' && (
          <>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-2">Cell Padding</label>
              <Input type="number" defaultValue={8} className="bg-muted border-0" />
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-2">Border Style</label>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="text-xs">Solid</Button>
                <Button variant="outline" size="sm" className="text-xs">Dashed</Button>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-2">Border Color</label>
              <div className="flex gap-2">
                <div className="h-8 w-8 rounded border border-gray-300 bg-gray-300 cursor-pointer"></div>
              </div>
            </div>
          </>
        )}

        {/* Color Picker */}
        {selectedTool === 'colors' && (
          <>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-2">Brand Colors</label>
              <p className="text-xs text-foreground/60 mb-2">Upgrade to Pro to customize brand colors</p>
              <div className="flex gap-2">
                {['#6366F1', '#3B82F6', '#8B5CF6', '#EC4899'].map((color) => (
                  <button
                    key={color}
                    className="h-8 w-8 rounded border-2 border-transparent hover:border-foreground/30"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {/* Font Selector */}
        {selectedTool === 'fonts' && (
          <>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-2">Fonts</label>
              <p className="text-xs text-foreground/60 mb-2">Additional fonts available in Growth plan</p>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full text-xs justify-start">Inter</Button>
                <Button variant="outline" size="sm" className="w-full text-xs justify-start">Poppins</Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
