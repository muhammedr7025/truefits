'use client'

import { Button } from '@/components/ui/button'
import { Type, Square, Table2, Palette, FileText, Upload, Image, Lock } from 'lucide-react'

type EditorTool = 'text' | 'shapes' | 'table' | 'colors' | 'fonts' | 'logo' | 'background'

interface LeftToolbarProps {
  selectedTool: EditorTool
  onToolSelect: (tool: EditorTool) => void
  isLoggedIn: boolean
}

const tools = [
  { id: 'text', label: 'Text', icon: Type, locked: false },
  { id: 'shapes', label: 'Shapes', icon: Square, locked: false },
  { id: 'table', label: 'Table', icon: Table2, locked: false },
  { id: 'colors', label: 'Colors', icon: Palette, locked: false },
  { id: 'fonts', label: 'Fonts', icon: FileText, locked: true },
  { id: 'logo', label: 'Logo', icon: Upload, locked: true },
  { id: 'background', label: 'Background', icon: Image, locked: false },
]

export function LeftToolbar({ selectedTool, onToolSelect, isLoggedIn }: LeftToolbarProps) {
  return (
    <div className="w-16 border-r border-border bg-card flex flex-col items-center gap-2 py-4 flex-shrink-0">
      {tools.map((tool) => {
        const Icon = tool.icon
        const isLocked = !isLoggedIn && tool.locked
        const isSelected = selectedTool === tool.id

        return (
          <div key={tool.id} className="relative group">
            <Button
              variant="ghost"
              size="sm"
              className={`h-12 w-12 p-0 relative ${
                isSelected ? 'bg-primary/10 text-primary' : 'text-foreground/60 hover:bg-muted'
              }`}
              onClick={() => !isLocked && onToolSelect(tool.id as EditorTool)}
              disabled={isLocked}
            >
              <Icon className="h-5 w-5" />
              {isLocked && <Lock className="h-3 w-3 absolute bottom-1 right-1 text-destructive" />}
            </Button>
            <div className="absolute left-16 top-1/2 -translate-y-1/2 bg-foreground text-background px-2 py-1 rounded text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none">
              {tool.label} {isLocked ? '(Pro)' : ''}
            </div>
          </div>
        )
      })}
    </div>
  )
}
