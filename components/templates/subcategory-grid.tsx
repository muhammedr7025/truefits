'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ChevronLeft, Loader2 } from 'lucide-react'
import { useApp } from '@/lib/context'
import { db } from '@/lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

interface TemplateSubcategoryGridProps {
  categoryId: string
  onBack: () => void
}

const subcategories: Record<string, Array<{ id: string; name: string; icon: string; description: string }>> = {
  apparel: [
    { id: 't-shirt', name: 'T-shirt', icon: '👕', description: 'Casual t-shirt sizing' },
    { id: 'shirt', name: 'Shirt', icon: '👔', description: 'Formal and casual shirts' },
    { id: 'dress', name: 'Dress', icon: '👗', description: 'Dresses and gowns' },
    { id: 'jeans', name: 'Jeans', icon: '👖', description: 'Denims and trousers' },
  ],
  accessories: [
    { id: 'rings', name: 'Rings', icon: '💍', description: 'Ring sizes and fit guide' },
    { id: 'bangles', name: 'Bangles', icon: '✨', description: 'Bangle sizing' },
    { id: 'necklace', name: 'Necklace', icon: '⛓️', description: 'Chain and pendant lengths' },
    { id: 'bracelets', name: 'Bracelets', icon: '🎀', description: 'Wrist bracelets' },
  ],
  footwear: [
    { id: 'sneakers', name: 'Sneakers', icon: '👟', description: 'Casual sneaker sizing' },
    { id: 'formal-shoes', name: 'Formal Shoes', icon: '👞', description: 'Formal shoe sizing' },
    { id: 'sandals', name: 'Sandals', icon: '🩴', description: 'Sandal and flip-flop sizing' },
  ],
  ethnicwear: [
    { id: 'saree', name: 'Saree', icon: '🧵', description: 'Saree blouse and drape guide' },
    { id: 'kurti', name: 'Kurti', icon: '👗', description: 'Kurti and tunic sizing' },
    { id: 'lehenga', name: 'Lehenga', icon: '👯', description: 'Lehenga choli sizing' },
    { id: 'sherwani', name: 'Sherwani', icon: '🎩', description: 'Sherwani and traditional wear' },
  ],
}

export function TemplateSubcategoryGrid({ categoryId, onBack }: TemplateSubcategoryGridProps) {
  const templates = subcategories[categoryId] || []
  const categoryName = {
    apparel: 'Apparel',
    accessories: 'Accessories',
    footwear: 'Footwear',
    ethnicwear: 'Ethnicwear',
  }[categoryId]

  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { user, loadProjects, setCurrentProject } = useApp()

  const handleSelectTemplate = async () => {
    if (!user || !selectedTemplate) return

    setIsLoading(true)
    try {
      const templateName = templates.find(t => t.id === selectedTemplate)?.name || 'Unknown'
      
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

      console.log('[v0] Project created from template:', newProject.id)
      
      await loadProjects()
      setCurrentProject({
        id: newProject.id,
        userId: user.id,
        name: `My ${templateName}`,
        category: categoryName || '',
        template: selectedTemplate,
        data: { elements: [], canvas: { width: 1200, height: 800 } },
        isPublic: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      
      router.push(`/editor?projectId=${newProject.id}`)
    } catch (error) {
      console.error('[v0] Error creating project:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-primary hover:underline mb-4 font-semibold"
            disabled={isLoading}
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Categories
          </button>
          <h2 className="text-4xl font-bold text-foreground">{categoryName}</h2>
          <p className="text-lg text-foreground/60 mt-2">
            Select a template to get started
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => !isLoading && setSelectedTemplate(template.id)}
            disabled={isLoading}
            className={`group relative rounded-xl border-2 transition p-6 text-left ${
              selectedTemplate === template.id
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/30 bg-card'
            }`}
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition">{template.icon}</div>
            <h3 className="text-xl font-bold text-foreground mb-1">{template.name}</h3>
            <p className="text-sm text-foreground/60 mb-6">{template.description}</p>

            {selectedTemplate === template.id && (
              <div className="inline-flex items-center gap-2 text-primary font-semibold text-xs bg-primary/10 px-2 py-1 rounded">
                ✓ Selected
              </div>
            )}
          </button>
        ))}
      </div>

      {selectedTemplate && (
        <div className="flex gap-3 justify-end pt-6 border-t border-border">
          <Button 
            variant="outline" 
            onClick={onBack}
            disabled={isLoading}
          >
            Choose Different Category
          </Button>
          <Button 
            onClick={handleSelectTemplate}
            disabled={isLoading}
            className="bg-primary hover:bg-primary/90"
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
        </div>
      )}
    </div>
  )
}
