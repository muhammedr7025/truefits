'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User as FirebaseUser, onAuthStateChanged, signOut } from 'firebase/auth'
import { auth, db } from './firebase'
import { User, Project } from './types'
import { collection, query, where, getDocs } from 'firebase/firestore'

interface AppContextType {
  user: User | null
  projects: Project[]
  currentProject: Project | null
  isLoading: boolean
  logout: () => Promise<void>
  loadProjects: () => Promise<void>
  setCurrentProject: (project: Project | null) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [currentProject, setCurrentProject] = useState<Project | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: firebaseUser.displayName || 'User',
          createdAt: new Date().toISOString(),
        })
        await loadProjects()
      } else {
        setUser(null)
        setProjects([])
      }
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const loadProjects = async () => {
    try {
      const currentUser = auth.currentUser
      if (!currentUser) return

      const projectsRef = collection(db, 'projects')
      const q = query(projectsRef, where('userId', '==', currentUser.uid))
      const snapshot = await getDocs(q)
      
      const loadedProjects = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      })) as Project[]
      
      setProjects(loadedProjects)
    } catch (error) {
      console.error('[v0] Error loading projects:', error)
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
      setUser(null)
      setProjects([])
      setCurrentProject(null)
    } catch (error) {
      console.error('[v0] Error logging out:', error)
    }
  }

  return (
    <AppContext.Provider value={{ user, projects, currentProject, isLoading, logout, loadProjects, setCurrentProject }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
