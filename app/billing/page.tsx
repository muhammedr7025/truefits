'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check, Calendar } from 'lucide-react'

export default function BillingPage() {
  const [currentPlan] = useState<'free' | 'growth' | 'pro'>('free')

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '₹0',
      description: 'Get started with the basics',
      features: [
        'Up to 1 size chart',
        'Basic templates',
        'PNG export only',
        'Watermark included',
        'Email support',
      ],
      cta: 'Current Plan',
    },
    {
      id: 'growth',
      name: 'Growth',
      price: '₹299',
      period: '/month',
      description: 'For growing businesses',
      features: [
        'Unlimited size charts',
        'All templates',
        'PNG & SVG export',
        'No watermark',
        'Priority support',
        'Brand assets',
        'Widget embed',
        'Basic analytics',
      ],
      cta: 'Upgrade to Growth',
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '₹999',
      period: '/month',
      description: 'For established brands',
      features: [
        'Everything in Growth',
        'HD assets (4K)',
        'API access',
        'Advanced analytics',
        'Custom domain',
        '24/7 support',
        'Team collaboration',
        'Custom integrations',
      ],
      cta: 'Upgrade to Pro',
    },
  ]

  return (
    <DashboardLayout onCreateProject={() => {}}>
      <div className="p-8 max-w-7xl">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-foreground mb-2">Billing & Plans</h1>
          <p className="text-foreground/60">Choose the perfect plan for your business</p>
        </div>

        {/* Current Plan Info */}
        <Card className="p-6 mb-12 bg-primary/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground/60 mb-1">Current Plan</p>
              <h3 className="text-2xl font-bold text-foreground capitalize">{currentPlan}</h3>
            </div>
            <div className="text-right">
              <Calendar className="h-6 w-6 text-primary mb-2 ml-auto" />
              <p className="text-sm text-foreground/60">Next billing date</p>
              <p className="font-semibold text-foreground">January 15, 2025</p>
            </div>
          </div>
        </Card>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan) => {
            const isCurrentPlan = plan.id === currentPlan
            return (
              <Card
                key={plan.id}
                className={`p-8 transition ${
                  isCurrentPlan
                    ? 'border-primary bg-primary/5'
                    : 'hover:shadow-md hover:border-primary/20'
                }`}
              >
                {isCurrentPlan && (
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                    Current Plan
                  </div>
                )}

                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-foreground/60 text-sm mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  {plan.period && <span className="text-foreground/60">{plan.period}</span>}
                </div>

                <Button
                  className={`w-full mb-8 ${
                    isCurrentPlan
                      ? 'bg-foreground/10 text-foreground hover:bg-foreground/20'
                      : 'bg-primary hover:bg-primary/90'
                  }`}
                  disabled={isCurrentPlan}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/70">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>

        {/* Billing History */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Billing History</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-4 font-semibold text-foreground">Date</th>
                  <th className="text-left py-2 px-4 font-semibold text-foreground">Description</th>
                  <th className="text-left py-2 px-4 font-semibold text-foreground">Amount</th>
                  <th className="text-left py-2 px-4 font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border hover:bg-muted/30 transition">
                  <td className="py-3 px-4 text-foreground/70">Dec 15, 2024</td>
                  <td className="py-3 px-4 text-foreground/70">Free Plan</td>
                  <td className="py-3 px-4 text-foreground font-medium">Free</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-700">
                      Paid
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {currentPlan === 'free' && (
            <p className="text-xs text-foreground/60 mt-4">
              Your free plan includes 1 project with basic features. Upgrade to unlock unlimited projects and advanced features.
            </p>
          )}
        </Card>

        {/* FAQ */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-foreground mb-4">Frequently Asked Questions</h3>
          
          <div className="space-y-3">
            {[
              { q: 'Can I change my plan anytime?', a: 'Yes, you can upgrade or downgrade at any time. Changes take effect immediately.' },
              { q: 'What payment methods do you accept?', a: 'We accept Razorpay (UPI, Cards, Net Banking) and Stripe for international customers.' },
              { q: 'Is there a contract or commitment?', a: 'No, all plans are month-to-month with no long-term commitment.' },
            ].map((item, idx) => (
              <Card key={idx} className="p-4">
                <p className="font-medium text-foreground mb-2">{item.q}</p>
                <p className="text-sm text-foreground/70">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
