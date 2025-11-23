'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

interface TemplateLayoutProps {
  children: React.ReactNode
}

export function TemplateLayout({ children }: TemplateLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="hover:opacity-80 transition">
              <div className="h-8 w-8 rounded-lg bg-primary"></div>
            </Link>
            <h1 className="text-xl font-bold text-foreground">Templates</h1>
          </div>
          <Link href="/dashboard">
            <Button variant="outline" size="sm">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        {children}
      </div>
    </div>
  )
}
