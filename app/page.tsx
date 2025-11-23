'use client'

import { useState } from 'react'
import { Navbar } from '@/components/landing/navbar'
import { Hero } from '@/components/landing/hero'
import { HowItWorks } from '@/components/landing/how-it-works'
import { TemplatesPreview } from '@/components/landing/templates-preview'
import { PricingPreview } from '@/components/landing/pricing-preview'
import { Testimonials } from '@/components/landing/testimonials'
import { Footer } from '@/components/landing/footer'
import { SignupModal } from '@/components/auth/signup-modal'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [showSignup, setShowSignup] = useState(false)
  const router = useRouter()

  const handleTryNow = () => {
    router.push('/editor')
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar onSignupClick={() => setShowSignup(true)} />
      <Hero onGetStarted={() => setShowSignup(true)} />
      <HowItWorks />
      <TemplatesPreview />
      <PricingPreview />
      <Testimonials />
      <Footer />
      
      {showSignup && <SignupModal isOpen={showSignup} onClose={() => setShowSignup(false)} />}
    </div>
  )
}
