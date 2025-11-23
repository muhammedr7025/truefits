'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { X, Mail, Cookie as Google } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile 
} from 'firebase/auth'
import { auth, db } from '@/lib/firebase'
import { doc, setDoc } from 'firebase/firestore'

interface SignupModalProps {
  isOpen: boolean
  onClose: () => void
}

type SignupStep = 'initial' | 'otp' | 'brand-setup'

export function SignupModal({ isOpen, onClose }: SignupModalProps) {
  const [step, setStep] = useState<SignupStep>('initial')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [brandName, setBrandName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  if (!isOpen) return null

  const handleGoogleLogin = async () => {
    try {
      setLoading(true)
      setError('')
      const provider = new GoogleAuthProvider()
      const result = await signInWithPopup(auth, provider)
      
      // Create user profile in Firestore
      await setDoc(doc(db, 'users', result.user.uid), {
        email: result.user.email,
        displayName: result.user.displayName,
        createdAt: new Date().toISOString(),
      }, { merge: true })
      
      setStep('brand-setup')
    } catch (err) {
      setError('Failed to sign in with Google')
      console.error('[v0] Google auth error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleEmailSubmit = () => {
    if (email) {
      setStep('otp')
      setError('')
    }
  }

  const handleOtpSubmit = async () => {
    if (otp.length === 4) {
      try {
        setLoading(true)
        // Simulate OTP verification and create user
        const password = otp + email.split('@')[0]
        
        try {
          // Try to create new user
          const result = await createUserWithEmailAndPassword(auth, email, password)
          
          await setDoc(doc(db, 'users', result.user.uid), {
            email: result.user.email,
            displayName: '',
            createdAt: new Date().toISOString(),
          })
        } catch (err: any) {
          // If user exists, sign them in
          if (err.code === 'auth/email-already-in-use') {
            await signInWithEmailAndPassword(auth, email, password)
          } else {
            throw err
          }
        }
        
        setStep('brand-setup')
        setError('')
      } catch (err) {
        setError('OTP verification failed')
        console.error('[v0] OTP error:', err)
      } finally {
        setLoading(false)
      }
    }
  }

  const handleBrandSetup = async () => {
    if (brandName && auth.currentUser) {
      try {
        setLoading(true)
        // Update user profile with brand name
        await updateProfile(auth.currentUser, { displayName: brandName })
        
        // Save brand info to Firestore
        await setDoc(doc(db, 'users', auth.currentUser.uid), {
          brandName,
          plan: 'free',
          updatedAt: new Date().toISOString(),
        }, { merge: true })
        
        onClose()
        setStep('initial')
        // Navigate to dashboard
        router.push('/dashboard')
      } catch (err) {
        setError('Failed to complete setup')
        console.error('[v0] Brand setup error:', err)
      } finally {
        setLoading(false)
      }
    }
  }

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

          {error && (
            <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
              {error}
            </div>
          )}

          {step === 'initial' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Create Your Account</h2>
                <p className="text-foreground/60">Get started with TrueFit Studio</p>
              </div>

              <Button
                onClick={handleGoogleLogin}
                disabled={loading}
                variant="outline"
                className="w-full"
              >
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

              <div className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-muted border-muted"
                />
                <Button
                  onClick={handleEmailSubmit}
                  disabled={!email || loading}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Continue with Email
                </Button>
              </div>

              <p className="text-xs text-center text-foreground/60">
                Already have an account?{' '}
                <button className="text-primary hover:underline font-semibold">
                  Sign in
                </button>
              </p>
            </div>
          )}

          {step === 'otp' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Enter OTP</h2>
                <p className="text-foreground/60">We sent a code to {email}</p>
              </div>

              <div className="space-y-3">
                <Input
                  type="text"
                  placeholder="0000"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="text-center text-2xl tracking-widest bg-muted border-muted font-mono"
                />
                <p className="text-xs text-center text-foreground/60">
                  Didn't receive code?{' '}
                  <button className="text-primary hover:underline font-semibold">
                    Resend
                  </button>
                </p>
              </div>

              <Button
                onClick={handleOtpSubmit}
                disabled={otp.length !== 4 || loading}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {loading ? 'Verifying...' : 'Verify & Continue'}
              </Button>
            </div>
          )}

          {step === 'brand-setup' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Brand Setup</h2>
                <p className="text-foreground/60">Let's personalize your account</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Brand Name
                  </label>
                  <Input
                    type="text"
                    placeholder="Your brand name"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="bg-muted border-muted"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Primary Color
                  </label>
                  <div className="flex gap-3">
                    {['#6366F1', '#3B82F6', '#8B5CF6', '#EC4899'].map((color) => (
                      <button
                        key={color}
                        className="w-10 h-10 rounded-lg border-2 border-transparent hover:border-foreground/30 transition"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Upload Logo (Optional)
                  </label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition cursor-pointer">
                    <div className="text-3xl mb-2">📤</div>
                    <p className="text-sm text-foreground/60">Drag or click to upload</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleBrandSetup}
                disabled={!brandName || loading}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {loading ? 'Setting up...' : 'Complete Setup'}
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
