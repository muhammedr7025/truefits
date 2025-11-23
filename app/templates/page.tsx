'use client'

import { useState } from 'react'
import { TemplateLayout } from '@/components/templates/layout'
import { TemplateCategoryGrid } from '@/components/templates/category-grid'
import { TemplateSubcategoryGrid } from '@/components/templates/subcategory-grid'

type TemplateStep = 'categories' | 'subcategories'

export default function TemplatesPage() {
  const [step, setStep] = useState<TemplateStep>('categories')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId)
    setStep('subcategories')
  }

  const handleBack = () => {
    setSelectedCategory(null)
    setStep('categories')
  }

  return (
    <TemplateLayout>
      {step === 'categories' ? (
        <TemplateCategoryGrid onSelectCategory={handleCategorySelect} />
      ) : (
        <TemplateSubcategoryGrid 
          categoryId={selectedCategory!}
          onBack={handleBack}
        />
      )}
    </TemplateLayout>
  )
}
