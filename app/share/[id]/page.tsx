'use client'

import { useState, useEffect } from 'react'
import { db } from '@/lib/firebase'
import { query, collection, where, getDocs } from 'firebase/firestore'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { CanvasPreview } from '@/components/editor/canvas-preview'

interface SharePageProps {
  params: {
    id: string
  }
}

export default function SharePage({ params }: SharePageProps) {
  const [project, setProject] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadSharedProject = async () => {
      try {
        const projectsRef = collection(db, 'projects')
        const q = query(projectsRef, where('isPublic', '==', true))
        const snapshot = await getDocs(q)
        
        const found = snapshot.docs.find(doc => doc.data().shareLink?.includes(params.id))
        
        if (found) {
          setProject({ id: found.id, ...found.data() })
          console.log('[v0] Shared project loaded:', found.id)
        } else {
          setError('Project not found or is not public')
        }
      } catch (err) {
        console.error('[v0] Error loading shared project:', err)
        setError('Failed to load project')
      } finally {
        setIsLoading(false)
      }
    }

    loadSharedProject()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground/60">Loading size chart...</p>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-6 text-center space-y-4">
          <h1 className="text-2xl font-bold text-foreground">Unable to Load</h1>
          <p className="text-foreground/60">{error || 'This size chart is not available'}</p>
          <Link href="/">
            <Button className="bg-primary hover:bg-primary/90 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <ArrowLeft className="h-4 w-4 text-foreground/60" />
            <span className="text-sm text-foreground/60">Back to Home</span>
          </Link>
          <h1 className="text-lg font-semibold text-foreground">{project.name}</h1>
          <div className="w-24" />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="space-y-6">
          {/* Project Info */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">{project.name}</h2>
            <p className="text-foreground/60 mb-4">
              {project.category} • {project.template}
            </p>
            <p className="text-sm text-foreground/60">
              Created on {new Date(project.createdAt?.toDate?.() || project.createdAt || Date.now()).toLocaleDateString()}
            </p>
          </div>

          <Card className="overflow-hidden">
            <div className="bg-muted/30 p-8 flex items-center justify-center min-h-96">
              <CanvasPreview width={600} height={800} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
