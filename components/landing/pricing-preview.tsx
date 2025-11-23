'use client'

import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import { useRouter } from 'next/navigation'

const plans = [
  {
    name: 'Free',
    price: '₹0',
    description: 'Get started with the basics',
    features: ['1 size chart', 'Basic templates', 'PNG export', 'Watermark included', 'Email support']
  },
  {
    name: 'Growth',
    price: '₹299',
    period: '/month',
    description: 'For growing businesses',
    popular: true,
    features: ['Unlimited charts', 'All templates', 'PNG & SVG export', 'No watermark', 'Priority support', 'Brand assets', 'Widget embed']
  },
  {
    name: 'Pro',
    price: '₹999',
    period: '/month',
    description: 'For established brands',
    features: ['Everything in Growth', 'HD assets', 'API access', 'Analytics', 'Custom domain', '24/7 support', 'Team collaboration']
  }
]

export function PricingPreview() {
  const router = useRouter()

  const handleGetStarted = (planName: string) => {
    if (planName === 'Free') {
      router.push('/editor')
    } else {
      router.push('/billing')
    }
  }

  return (
    <section id="pricing" className="px-4 sm:px-6 py-20 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-foreground/60 text-lg">
            Choose the perfect plan for your business
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.name} 
              className={`rounded-xl border p-8 transition ${
                plan.popular 
                  ? 'border-primary bg-primary/5 shadow-lg scale-105' 
                  : 'border-border bg-card hover:border-primary/20'
              }`}
            >
              {plan.popular && (
                <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
              <p className="text-foreground/60 text-sm mb-4">{plan.description}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                {plan.period && <span className="text-foreground/60">{plan.period}</span>}
              </div>

              <Button 
                className={`w-full mb-8 ${plan.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                variant={plan.popular ? 'default' : 'outline'}
                onClick={() => handleGetStarted(plan.name)}
              >
                Get Started
              </Button>

              <div className="space-y-3">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-foreground/70">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
