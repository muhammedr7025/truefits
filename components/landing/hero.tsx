'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface HeroProps {
  onGetStarted: () => void
}

export function Hero({ onGetStarted }: HeroProps) {
  const router = useRouter()

  return (
    <section className="relative overflow-hidden px-4 sm:px-6 py-20 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-balance text-foreground">
            Create Beautiful Size Charts in Minutes
          </h1>
          
          <p className="text-lg sm:text-xl text-foreground/60 text-balance">
            The Canva for Indian e-commerce sizing. Design professional size charts without any design experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => router.push('/editor')}
            >
              Try Now (Free)
            </Button>
          </div>

          <div className="pt-12">
            <div className="aspect-video rounded-xl bg-gradient-to-b from-muted to-muted/50 border border-border flex items-center justify-center">
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-lg bg-primary/20 text-primary mb-4">
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  </svg>
                </div>
                <p className="text-foreground/40 text-sm">Product demo video</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
