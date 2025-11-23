'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

const templates = [
  { id: 1, name: 'T-shirt', category: 'Apparel' },
  { id: 2, name: 'Kurti', category: 'Apparel' },
  { id: 3, name: 'Saree', category: 'Ethnicwear' },
  { id: 4, name: 'Sneakers', category: 'Footwear' },
  { id: 5, name: 'Rings', category: 'Accessories' },
  { id: 6, name: 'Bangles', category: 'Accessories' },
]

export function TemplatesPreview() {
  const router = useRouter()

  return (
    <section id="templates" className="px-4 sm:px-6 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pre-Built Templates
          </h2>
          <p className="text-foreground/60 text-lg">
            Start with templates designed for popular Indian e-commerce products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template) => (
            <div key={template.id} className="group rounded-xl border border-border bg-card p-6 hover:shadow-md hover:border-primary/20 transition cursor-pointer">
              <div className="aspect-square rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border border-border mb-4 flex items-center justify-center">
                <div className="text-4xl text-primary/20">📦</div>
              </div>
              <h3 className="font-semibold text-foreground">{template.name}</h3>
              <p className="text-sm text-foreground/60 mb-4">{template.category}</p>
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full"
                onClick={() => router.push('/editor')}
              >
                Use Template
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
