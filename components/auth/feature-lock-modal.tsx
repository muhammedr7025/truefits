'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Lock, X } from 'lucide-react'

interface FeatureLockModalProps {
  isOpen: boolean
  onClose: () => void
  feature: string
  onSignup: () => void
}

export function FeatureLockModal({ isOpen, onClose, feature, onSignup }: FeatureLockModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <Card className="w-full max-w-sm mx-4">
        <div className="relative p-8 text-center">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-1 hover:bg-muted rounded-lg transition"
          >
            <X className="h-5 w-5 text-foreground/60" />
          </button>

          <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary mb-4">
            <Lock className="h-6 w-6" />
          </div>

          <h2 className="text-xl font-bold text-foreground mb-2">
            Signup to Unlock This Feature
          </h2>
          
          <p className="text-foreground/60 mb-6">
            {feature} is only available for signed-up users
          </p>

          <Button
            onClick={onSignup}
            className="w-full bg-primary hover:bg-primary/90 mb-3"
          >
            Create Free Account
          </Button>

          <Button
            onClick={onClose}
            variant="outline"
            className="w-full"
          >
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  )
}
