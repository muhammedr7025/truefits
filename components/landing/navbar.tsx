'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface NavbarProps {
  onSignupClick: () => void
}

export function Navbar({ onSignupClick }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <div className="h-8 w-8 rounded-lg bg-primary"></div>
          <span className="text-lg font-bold text-foreground">TrueFit</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#how" className="text-sm text-foreground/70 hover:text-foreground transition">How it works</a>
          <a href="#templates" className="text-sm text-foreground/70 hover:text-foreground transition">Templates</a>
          <a href="#pricing" className="text-sm text-foreground/70 hover:text-foreground transition">Pricing</a>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onSignupClick} className="hidden sm:inline-flex">
            Login
          </Button>
          <Button size="sm" onClick={onSignupClick} className="bg-primary hover:bg-primary/90">
            Sign up
          </Button>
        </div>
      </div>
    </nav>
  )
}
