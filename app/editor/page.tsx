'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { EditorLayout } from '@/components/editor/layout'
import { EditorCanvas } from '@/components/editor/canvas'
import { LeftToolbar } from '@/components/editor/left-toolbar'
import { RightProperties } from '@/components/editor/right-properties'
import { EditorTopBar } from '@/components/editor/top-bar'
import { SignupModal } from '@/components/auth/signup-modal'
import { useApp } from '@/lib/context'
import { db } from '@/lib/firebase'
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { Project } from '@/lib/types'

type EditorTool = 'text' | 'shapes' | 'table' | 'colors' | 'fonts' | 'logo' | 'background'
type SelectedElement = { id: string; type: string } | null

export default function EditorPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const projectId = searchParams.get('projectId')
  const { user, isLoading: authLoading } = useApp()
  
  const [projectName, setProjectName] = useState('My Size Chart')
  const [selectedTool, setSelectedTool] = useState<EditorTool>('text')
  const [selectedElement, setSelectedElement] = useState<SelectedElement>(null)
  const [zoom, setZoom] = useState(100)
  const [isLoading, setIsLoading] = useState(true)
  const [project, setProject] = useState<Project | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)

  useEffect(() => {
    const loadProject = async () => {
      if (!projectId) {
        setIsLoading(false)
        return
      }

      try {
        const projectRef = doc(db, 'projects', projectId)
        const projectSnap = await getDoc(projectRef)
        
        if (projectSnap.exists()) {
          const projectData = {
            id: projectSnap.id,
            ...projectSnap.data(),
          } as Project
          setProject(projectData)
          setProjectName(projectData.name)
        }
      } catch (error) {
        console.error('[v0] Error loading project:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadProject()
  }, [projectId])

  const handleProjectNameChange = async (newName: string) => {
    setProjectName(newName)
    
    if (projectId && project) {
      try {
        const projectRef = doc(db, 'projects', projectId)
        await updateDoc(projectRef, {
          name: newName,
          updatedAt: serverTimestamp(),
        })
      } catch (error) {
        console.error('[v0] Error updating project:', error)
      }
    }
  }

  const handleExportClick = () => {
    if (!user) {
      setShowAuthModal(true)
      return
    }
  }

  const handleShareClick = () => {
    if (!user) {
      setShowAuthModal(true)
      return
    }
  }

  if (isLoading || authLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-foreground/60">Loading...</p>
      </div>
    )
  }

  return (
    <>
      <EditorLayout>
        <EditorTopBar
          projectName={projectName}
          onProjectNameChange={handleProjectNameChange}
          zoom={zoom}
          onZoomChange={setZoom}
          isLoggedIn={!!user}
          projectId={projectId || undefined}
          onExportClick={handleExportClick}
          onShareClick={handleShareClick}
        />

        <div className="flex flex-1 overflow-hidden">
          <LeftToolbar
            selectedTool={selectedTool}
            onToolSelect={setSelectedTool}
            isLoggedIn={!!user}
          />

          <EditorCanvas
            zoom={zoom}
            selectedElement={selectedElement}
            onElementSelect={setSelectedElement}
          />

          <RightProperties
            selectedElement={selectedElement}
            selectedTool={selectedTool}
          />
        </div>

        <div className="border-t border-border bg-background h-12 flex items-center px-4 gap-4">
          <span className="text-xs font-medium text-foreground/60">Preview:</span>
          <button className="px-3 py-1 text-xs rounded hover:bg-muted transition">Website</button>
          <button className="px-3 py-1 text-xs rounded hover:bg-muted transition">Instagram (9:16)</button>
          <button className="px-3 py-1 text-xs rounded hover:bg-muted transition">WhatsApp (1:1)</button>
        </div>
      </EditorLayout>

      {showAuthModal && (
        <SignupModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      )}
    </>
  )
}
