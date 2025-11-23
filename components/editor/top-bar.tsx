'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { useState } from 'react'
import { RotateCcw, RotateCw, ZoomOut, ZoomIn, Download, Share2, MoreVertical, Home } from 'lucide-react'
import { ExportModal } from './export-modal'
import { ShareModal } from './share-modal'

interface EditorTopBarProps {
  projectName: string
  onProjectNameChange: (name: string) => void
  zoom: number
  onZoomChange: (zoom: number) => void
  isLoggedIn: boolean
  projectId?: string
  onExportClick?: () => void
  onShareClick?: () => void
}

export function EditorTopBar({
  projectName,
  onProjectNameChange,
  zoom,
  onZoomChange,
  isLoggedIn,
  projectId,
  onExportClick,
  onShareClick,
}: EditorTopBarProps) {
  const [showExport, setShowExport] = useState(false)
  const [showShare, setShowShare] = useState(false)

  const handleExportClick = () => {
    if (onExportClick) {
      onExportClick()
    }
    setShowExport(true)
  }

  const handleShareClick = () => {
    if (onShareClick) {
      onShareClick()
    }
    setShowShare(true)
  }

  return (
    <>
      <div className="border-b border-border bg-background h-14 flex items-center justify-between px-4 gap-4">
        <div className="flex-1 flex items-center gap-3 min-w-0">
          <Link href="/dashboard" className="h-8 w-8 rounded-lg bg-primary flex-shrink-0 flex items-center justify-center hover:opacity-80 transition">
            <Home className="h-4 w-4 text-primary-foreground" />
          </Link>
          <Input
            value={projectName}
            onChange={(e) => onProjectNameChange(e.target.value)}
            className="text-sm border-0 bg-transparent focus-visible:ring-0 px-0 font-semibold flex-1"
          />
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <RotateCcw className="h-4 w-4 text-foreground/60" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <RotateCw className="h-4 w-4 text-foreground/60" />
          </Button>
        </div>

        <div className="flex items-center gap-2 bg-muted rounded-lg px-2 py-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={() => onZoomChange(Math.max(25, zoom - 10))}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-xs font-medium text-foreground/70 w-10 text-center">{zoom}%</span>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={() => onZoomChange(Math.min(200, zoom + 10))}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2"
            onClick={handleShareClick}
          >
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button 
            size="sm" 
            className="bg-primary hover:bg-primary/90 gap-2"
            onClick={handleExportClick}
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>

        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <MoreVertical className="h-4 w-4 text-foreground/60" />
        </Button>
      </div>

      <ExportModal 
        isOpen={showExport}
        onClose={() => setShowExport(false)}
        isLoggedIn={isLoggedIn}
        projectId={projectId}
      />

      <ShareModal 
        isOpen={showShare}
        onClose={() => setShowShare(false)}
        isLoggedIn={isLoggedIn}
        projectId={projectId}
      />
    </>
  )
}
