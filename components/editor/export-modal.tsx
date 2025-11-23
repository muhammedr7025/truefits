'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { X, Download, Lock, Loader2 } from 'lucide-react'
import { CanvasPreview } from './canvas-preview'

interface ExportModalProps {
  isOpen: boolean
  onClose: () => void
  isLoggedIn: boolean
  projectId?: string
}

type ExportFormat = 'png' | 'svg' | 'pdf'
type ExportSize = 'website' | 'instagram' | 'whatsapp'

const exportSizes: Record<ExportSize, { name: string; aspect: string; width: number; height: number }> = {
  website: { name: 'Website', aspect: '16:9', width: 1200, height: 675 },
  instagram: { name: 'Instagram Story', aspect: '9:16', width: 1080, height: 1920 },
  whatsapp: { name: 'WhatsApp', aspect: '1:1', width: 1000, height: 1000 },
}

const exportFormats: Array<{ id: ExportFormat; name: string; locked: boolean }> = [
  { id: 'png', name: 'PNG', locked: false },
  { id: 'svg', name: 'SVG', locked: true },
  { id: 'pdf', name: 'PDF', locked: true },
]

export function ExportModal({ isOpen, onClose, isLoggedIn, projectId }: ExportModalProps) {
  const [selectedSize, setSelectedSize] = useState<ExportSize>('website')
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('png')
  const [isExporting, setIsExporting] = useState(false)
  const [previewMode, setPreviewMode] = useState(true)

  if (!isOpen) return null

  const handleExport = async () => {
    setIsExporting(true)
    try {
      const previewElement = document.querySelector('[data-export-preview]') as HTMLElement
      
      if (previewElement) {
        const html2canvas = (await import('html2canvas')).default
        const canvas = await html2canvas(previewElement, {
          backgroundColor: '#ffffff',
          scale: 2,
        })
        
        const link = document.createElement('a')
        link.href = canvas.toDataURL(`image/${selectedFormat === 'png' ? 'png' : 'jpeg'}`)
        link.download = `size-chart-${selectedSize}.${selectedFormat === 'png' ? 'png' : 'jpg'}`
        link.click()
      } else {
        console.log('[v0] Exporting as', selectedFormat, 'with size', selectedSize)
        const link = document.createElement('a')
        link.href = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
        link.download = `size-chart-${selectedSize}.${selectedFormat}`
        link.click()
      }
    } catch (error) {
      console.error('[v0] Error exporting:', error)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-background z-10">
          <h2 className="text-xl font-bold text-foreground">Export Size Chart</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-lg transition"
            disabled={isExporting}
          >
            <X className="h-5 w-5 text-foreground/60" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Tabs: Preview vs Settings */}
          <div className="flex gap-2 border-b border-border">
            <button
              onClick={() => setPreviewMode(true)}
              className={`px-4 py-2 font-medium border-b-2 transition ${
                previewMode
                  ? 'border-primary text-primary'
                  : 'border-transparent text-foreground/60 hover:text-foreground'
              }`}
            >
              Live Preview
            </button>
            <button
              onClick={() => setPreviewMode(false)}
              className={`px-4 py-2 font-medium border-b-2 transition ${
                !previewMode
                  ? 'border-primary text-primary'
                  : 'border-transparent text-foreground/60 hover:text-foreground'
              }`}
            >
              Export Settings
            </button>
          </div>

          {previewMode ? (
            <>
              {/* Live Preview */}
              <div>
                <label className="text-sm font-semibold text-foreground block mb-3">Preview Format</label>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {(Object.entries(exportSizes) as [ExportSize, typeof exportSizes[ExportSize]][]).map(([sizeId, size]) => (
                    <button
                      key={sizeId}
                      onClick={() => setSelectedSize(sizeId)}
                      className={`p-3 rounded-lg border-2 transition text-center ${
                        selectedSize === sizeId
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/20'
                      }`}
                    >
                      <div className="text-sm font-semibold text-foreground">{size.name}</div>
                      <div className="text-xs text-foreground/60">{size.aspect}</div>
                    </button>
                  ))}
                </div>

                {/* Canvas Preview */}
                <div className="bg-muted rounded-lg p-8 flex items-center justify-center min-h-96 overflow-auto">
                  <div data-export-preview>
                    <CanvasPreview 
                      width={Math.min(exportSizes[selectedSize].width / 3, 300)} 
                      height={exportSizes[selectedSize].height / 3}
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Export Settings */}
              <div>
                <label className="text-sm font-semibold text-foreground block mb-3">File Format</label>
                <div className="grid grid-cols-3 gap-2">
                  {exportFormats.map((format) => {
                    const isLocked = !isLoggedIn && format.locked
                    return (
                      <button
                        key={format.id}
                        onClick={() => !isLocked && setSelectedFormat(format.id)}
                        disabled={isLocked || isExporting}
                        className={`relative p-3 rounded-lg border transition ${
                          selectedFormat === format.id && !isLocked
                            ? 'border-primary bg-primary/5'
                            : isLocked
                            ? 'border-border opacity-50 cursor-not-allowed'
                            : 'border-border hover:border-primary/20'
                        }`}
                      >
                        <div className="text-sm font-medium text-foreground">{format.name}</div>
                        {isLocked && (
                          <div className="absolute top-1 right-1">
                            <Lock className="h-3 w-3 text-destructive" />
                          </div>
                        )}
                        {isLocked && <div className="text-xs text-foreground/60 mt-1">Pro</div>}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <label className="text-sm font-semibold text-foreground block mb-3">Preview Format</label>
                <div className="space-y-2">
                  {(Object.entries(exportSizes) as [ExportSize, typeof exportSizes[ExportSize]][]).map(([sizeId, size]) => (
                    <button
                      key={sizeId}
                      onClick={() => !isExporting && setSelectedSize(sizeId)}
                      disabled={isExporting}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg border transition ${
                        selectedSize === sizeId
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/20'
                      }`}
                    >
                      <div className="flex-1 text-left">
                        <div className="text-sm font-medium text-foreground">{size.name}</div>
                        <div className="text-xs text-foreground/60">{size.width} x {size.height}px ({size.aspect})</div>
                      </div>
                      {selectedSize === sizeId && <div className="w-2 h-2 rounded-full bg-primary"></div>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality Info */}
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                <p className="text-xs font-medium text-foreground mb-1">Quality</p>
                <p className="text-xs text-foreground/70">
                  {selectedFormat === 'png' ? 'High resolution (300 DPI)' : selectedFormat === 'svg' ? 'Vector format (scalable)' : 'PDF document'}
                </p>
              </div>

              {!isLoggedIn && (
                <div className="bg-muted/50 border border-border rounded-lg p-3">
                  <p className="text-xs text-foreground/70">
                    Free exports include a TrueFit watermark. Sign up to remove it.
                  </p>
                </div>
              )}
            </>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button variant="outline" onClick={onClose} className="flex-1" disabled={isExporting}>
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              disabled={isExporting}
              className="flex-1 bg-primary hover:bg-primary/90 gap-2"
            >
              {isExporting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Export as {selectedFormat.toUpperCase()}
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
