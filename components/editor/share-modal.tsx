'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { X, Copy, Check, Lock, Globe, Link2, Loader2 } from 'lucide-react'
import { db } from '@/lib/firebase'
import { doc, updateDoc, getDoc } from 'firebase/firestore'
import { v4 as uuidv4 } from 'uuid'

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  isLoggedIn: boolean
  projectId?: string
}

export function ShareModal({ isOpen, onClose, isLoggedIn, projectId }: ShareModalProps) {
  const [copied, setCopied] = useState(false)
  const [isPublic, setIsPublic] = useState(false)
  const [shareLink, setShareLink] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!isOpen || !projectId) return

    const loadShareStatus = async () => {
      try {
        const projectRef = doc(db, 'projects', projectId)
        const projectSnap = await getDoc(projectRef)
        
        if (projectSnap.exists()) {
          const data = projectSnap.data()
          setIsPublic(data.isPublic || false)
          setShareLink(data.shareLink || '')
          console.log('[v0] Share status loaded')
        }
      } catch (error) {
        console.error('[v0] Error loading share status:', error)
      }
    }

    loadShareStatus()
  }, [isOpen, projectId])

  const handleGenerateLink = async () => {
    if (!projectId) return

    setIsGenerating(true)
    try {
      const shortId = uuidv4().substring(0, 8)
      const link = `${typeof window !== 'undefined' ? window.location.origin : ''}/share/${shortId}`
      
      const projectRef = doc(db, 'projects', projectId)
      await updateDoc(projectRef, {
        isPublic: true,
        shareLink: link,
      })

      setShareLink(link)
      setIsPublic(true)
      console.log('[v0] Share link generated:', link)
    } catch (error) {
      console.error('[v0] Error generating link:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleTogglePublic = async () => {
    if (!projectId) return

    setIsLoading(true)
    try {
      const newIsPublic = !isPublic
      const projectRef = doc(db, 'projects', projectId)
      await updateDoc(projectRef, {
        isPublic: newIsPublic,
        shareLink: newIsPublic ? shareLink : null,
      })

      setIsPublic(newIsPublic)
      console.log('[v0] Public access toggled:', newIsPublic)
    } catch (error) {
      console.error('[v0] Error toggling public access:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <Card className="w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">Share Size Chart</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-lg transition"
            disabled={isGenerating || isLoading}
          >
            <X className="h-5 w-5 text-foreground/60" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Public Link Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-foreground">Public Link</label>
              {!isPublic && (
                <button
                  onClick={handleGenerateLink}
                  disabled={isGenerating || !projectId}
                  className="text-xs text-primary hover:underline font-medium flex items-center gap-1"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Globe className="h-3 w-3" />
                      Generate
                    </>
                  )}
                </button>
              )}
            </div>

            {isPublic && shareLink ? (
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input
                    type="text"
                    value={shareLink}
                    readOnly
                    className="bg-muted border-0 pr-10 text-sm"
                  />
                  <Globe className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopyLink}
                  className="gap-2"
                  disabled={isLoading}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            ) : (
              <div className="bg-muted rounded-lg p-3 text-center text-sm text-foreground/60">
                No public link yet. Click "Generate" to create one.
              </div>
            )}
          </div>

          {/* Share Preview */}
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl mb-2">📊</div>
                <p className="text-xs text-foreground/60">Size Chart Preview</p>
              </div>
            </div>
            <h3 className="font-semibold text-foreground text-sm">My Size Chart</h3>
            <p className="text-xs text-foreground/60">TrueFit Studio</p>
          </div>

          {/* Access Control */}
          <div className="space-y-3">
            <div
              className="bg-muted/30 border border-border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition"
              onClick={handleTogglePublic}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {isPublic ? (
                    <Globe className="h-4 w-4 text-primary" />
                  ) : (
                    <Lock className="h-4 w-4 text-foreground/60" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {isPublic ? 'Public' : 'Private'}
                    </p>
                    <p className="text-xs text-foreground/60">
                      {isPublic
                        ? 'Anyone with the link can view'
                        : 'Only you can access'}
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={handleTogglePublic}
                  disabled={isLoading}
                  className="mt-1"
                />
              </div>
            </div>

            {/* Private Link (Pro Feature) */}
            <div className="bg-muted/30 border border-border rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-foreground/60" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Private Link</p>
                    <p className="text-xs text-foreground/60">Share with password</p>
                  </div>
                </div>
                {!isLoggedIn && <Lock className="h-3 w-3 text-destructive" />}
              </div>
              {!isLoggedIn && <p className="text-xs text-foreground/60 mt-2">Available in Growth plan</p>}
            </div>

            {/* Embed Widget (Pro Feature) */}
            <div className="bg-muted/30 border border-border rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-foreground/60" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Embed Widget</p>
                    <p className="text-xs text-foreground/60">Add to your website</p>
                  </div>
                </div>
                {!isLoggedIn && <Lock className="h-3 w-3 text-destructive" />}
              </div>
              {!isLoggedIn && <p className="text-xs text-foreground/60 mt-2">Available in Growth plan</p>}
            </div>
          </div>

          {/* Social Share */}
          <div>
            <label className="text-sm font-semibold text-foreground block mb-3">Share On</label>
            <div className="grid grid-cols-3 gap-2">
              <Button 
                variant="outline" 
                className="gap-2 text-xs"
                disabled={!isPublic || isLoading}
              >
                Twitter
              </Button>
              <Button 
                variant="outline" 
                className="gap-2 text-xs"
                disabled={!isPublic || isLoading}
              >
                Facebook
              </Button>
              <Button 
                variant="outline" 
                className="gap-2 text-xs"
                disabled={!isPublic || isLoading}
              >
                LinkedIn
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button 
              variant="outline" 
              onClick={onClose} 
              className="flex-1"
              disabled={isGenerating || isLoading}
            >
              Close
            </Button>
            {isPublic && shareLink && (
              <Button
                onClick={handleCopyLink}
                className="flex-1 bg-primary hover:bg-primary/90 gap-2"
                disabled={isGenerating || isLoading}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Link
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
