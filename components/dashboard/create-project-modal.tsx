'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { X, Loader2 } from 'lucide-react'
import { useApp } from '@/lib/context'
import { db } from '@/lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

interface CreateProjectModalProps {
  isOpen: boolean
  onClose: () => void
}

const categories = [
  { id: 'apparel', name: 'Apparel' },
  { id: 'ethnicwear', name: 'Ethnicwear' },
  { id: 'footwear', name: 'Footwear' },
  { id: 'accessories', name: 'Accessories' },
]

const templates: Record<string, Array<{ id: string; name: string; icon: string }>> = {
  apparel: [
    { id: 't-shirt', name: 'T-shirt', icon: '👕' },
    { id: 'shirt', name: 'Shirt', icon: '👔' },
  ],
  ethnicwear: [
    { id: 'kurti', name: 'Kurti', icon: '👗' },
    { id: 'saree', name: 'Saree', icon: '🧵' },
  ],
  footwear: [
    { id: 'sneakers', name: 'Sneakers', icon: '👟' },
    { id: 'formal-shoes', name: 'Formal Shoes', icon: '👞' },
  ],
  accessories: [
    { id: 'rings', name: 'Rings', icon: '💍' },
    { id: 'bangles', name: 'Bangles', icon: '✨' },
  ],
}

export function CreateProjectModal({ isOpen, onClose }: CreateProjectModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { user, loadProjects, setCurrentProject } = useApp()

  if (!isOpen) return null

  const handleCreateProject = async () => {
    if (!user || !selectedCategory || !selectedTemplate) {
      console.log('[v0] Missing required fields')
      return
    }

    setIsLoading(true)
    try {
      const categoryName = categories.find(c => c.id === selectedCategory)?.name || 'Unknown'
      const templateName = templates[selectedCategory]?.find(t => t.id === selectedTemplate)?.name || 'Unknown'
      
      const projectRef = collection(db, 'projects')
      const newProject = await addDoc(projectRef, {
        userId: user.id,
        name: `My ${templateName}`,
        category: categoryName,
        template: selectedTemplate,
        data: {
          elements: [],
          canvas: { width: 1200, height: 800 },
        },
        isPublic: false,
        shareLink: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })

      console.log('[v0] Project created:', newProject.id)
      
      // Reload projects and navigate to editor
      await loadProjects()
      setCurrentProject({
        id: newProject.id,
        userId: user.id,
        name: `My ${templateName}`,
        category: categoryName,
        template: selectedTemplate,
        data: { elements: [], canvas: { width: 1200, height: 800 } },
        isPublic: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      
      onClose()
      router.push(`/editor?projectId=${newProject.id}`)
    } catch (error) {
      console.error('[v0] Error creating project:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
        <div className="sticky top-0 bg-background border-b border-border flex items-center justify-between p-6 z-10">
          <h2 className="text-2xl font-bold text-foreground">Create Size Chart</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-lg transition"
            disabled={isLoading}
          >
            <X className="h-5 w-5 text-foreground/60" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {!selectedCategory ? (
            <>
              <div>
                <label className="text-sm font-semibold text-foreground mb-3 block">
                  Select Category
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className="p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition text-center font-medium text-foreground"
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  setSelectedCategory(null)
                  setSelectedTemplate(null)
                }}
                className="text-sm text-primary hover:underline flex items-center gap-1"
                disabled={isLoading}
              >
                ← Back to categories
              </button>

              <div>
                <label className="text-sm font-semibold text-foreground mb-3 block">
                  Select Template
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {templates[selectedCategory]?.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      disabled={isLoading}
                      className={`p-4 rounded-lg border transition text-center ${
                        selectedTemplate === template.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary hover:bg-primary/5'
                      }`}
                    >
                      <div className="text-3xl mb-2">{template.icon}</div>
                      <div className="font-medium text-foreground text-sm">{template.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {selectedTemplate && (
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={handleCreateProject}
                    disabled={isLoading}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Creating...
                      </>
                    ) : (
                      'Start Editing'
                    )}
                  </Button>
                  <Button
                    onClick={() => setSelectedTemplate(null)}
                    variant="outline"
                    className="flex-1"
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </Card>
    </div>
  )
}
