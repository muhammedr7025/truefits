'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { X, Mail, Cookie as Google } from 'lucide-react'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isOtpMode, setIsOtpMode] = useState(false)
  const [otp, setOtp] = useState('')

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <Card className="w-full max-w-md mx-4">
        <div className="relative p-8">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-1 hover:bg-muted rounded-lg transition"
          >
            <X className="h-5 w-5 text-foreground/60" />
          </button>

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Welcome Back</h2>
              <p className="text-foreground/60">Sign in to your account</p>
            </div>

            <Button variant="outline" className="w-full">
              <Google className="mr-2 h-4 w-4" />
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-background text-foreground/60">Or</span>
              </div>
            </div>

            {!isOtpMode ? (
              <div className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-muted border-muted"
                />
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-muted border-muted"
                />
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Sign In
                </Button>
                <button
                  onClick={() => setIsOtpMode(true)}
                  className="w-full text-sm text-primary hover:underline font-semibold"
                >
                  Sign in with email OTP instead
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-muted border-muted"
                />
                <Input
                  type="text"
                  placeholder="0000"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="text-center text-2xl tracking-widest bg-muted border-muted font-mono"
                />
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Verify & Sign In
                </Button>
                <button
                  onClick={() => {
                    setIsOtpMode(false)
                    setOtp('')
                  }}
                  className="w-full text-sm text-primary hover:underline font-semibold"
                >
                  Use password instead
                </button>
              </div>
            )}

            <p className="text-xs text-center text-foreground/60">
              Don't have an account?{' '}
              <button className="text-primary hover:underline font-semibold">
                Sign up
              </button>
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
