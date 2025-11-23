'use client'

const categories = [
  {
    id: 'apparel',
    name: 'Apparel',
    description: 'T-shirts, Shirts, Dresses, and more',
    icon: '👕',
    count: 12
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Rings, Bangles, Necklaces, Bracelets',
    icon: '💍',
    count: 8
  },
  {
    id: 'footwear',
    name: 'Footwear',
    description: 'Sneakers, Formal Shoes, Sandals',
    icon: '👟',
    count: 6
  },
  {
    id: 'ethnicwear',
    name: 'Ethnicwear',
    description: 'Sarees, Kurtis, Lehengas, Sherwanis',
    icon: '🧵',
    count: 10
  },
]

interface TemplateCategoryGridProps {
  onSelectCategory: (categoryId: string) => void
}

export function TemplateCategoryGrid({ onSelectCategory }: TemplateCategoryGridProps) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-foreground mb-3">Choose a Category</h2>
        <p className="text-lg text-foreground/60">
          Browse templates organized by product type
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className="group relative rounded-xl border border-border bg-card p-8 hover:shadow-lg hover:border-primary/30 transition text-left"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-5xl group-hover:scale-110 transition">{category.icon}</div>
              <span className="text-xs font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">
                {category.count} templates
              </span>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">{category.name}</h3>
            <p className="text-foreground/60 mb-4">{category.description}</p>
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition">
              Browse Templates →
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
