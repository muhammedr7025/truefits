export interface User {
  id: string
  email: string
  displayName: string
  createdAt: string
}

export interface Project {
  id: string
  userId: string
  name: string
  category: string
  template: string
  data: Record<string, any>
  shareLink?: string
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

export interface Element {
  id: string
  type: 'text' | 'shape' | 'table' | 'image'
  x: number
  y: number
  width: number
  height: number
  content: string
  style: Record<string, any>
}
