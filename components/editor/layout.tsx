'use client'

interface EditorLayoutProps {
  children: React.ReactNode
}

export function EditorLayout({ children }: EditorLayoutProps) {
  return (
    <div className="flex flex-col h-screen w-full bg-background overflow-hidden">
      {children}
    </div>
  )
}
