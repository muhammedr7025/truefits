'use client'

const testimonials = [
  {
    quote: 'TrueFit reduced our size chart creation time from days to hours. Game-changing!',
    author: 'Priya Kumar',
    role: 'Founder, FashionHub'
  },
  {
    quote: 'Our return rate dropped by 15% after implementing TrueFit size charts.',
    author: 'Rajesh Singh',
    role: 'Operations Manager, StyleStore'
  },
  {
    quote: 'The templates are beautifully designed and customization is incredibly easy.',
    author: 'Neha Patel',
    role: 'E-commerce Manager, BrandXYZ'
  }
]

export function Testimonials() {
  return (
    <section className="px-4 sm:px-6 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Loved by E-commerce Brands
          </h2>
          <p className="text-foreground/60 text-lg">
            See what our customers have to say
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="rounded-xl border border-border bg-card p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-primary">★</span>
                ))}
              </div>
              <p className="text-foreground/80 mb-6">{testimonial.quote}</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-foreground/60">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
