'use client'

import { CheckCircle2, Palette, Download } from 'lucide-react'

const steps = [
  {
    icon: Palette,
    title: 'Choose a Template',
    description: 'Select from our pre-designed size chart templates for any product category.'
  },
  {
    icon: CheckCircle2,
    title: 'Customize Your Chart',
    description: 'Add your brand colors, logo, and customize measurements in minutes.'
  },
  {
    icon: Download,
    title: 'Export & Share',
    description: 'Download as PNG, embed on your website, or share with customers instantly.'
  }
]

export function HowItWorks() {
  return (
    <section id="how" className="px-4 sm:px-6 py-20 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-foreground/60 text-lg">
            Create professional size charts in three simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                  <p className="text-foreground/60">{step.description}</p>
                </div>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-7 -right-4 w-8 h-px bg-border" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
