'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { DashboardContent } from '@/components/dashboard/content'
import { CreateProjectModal } from '@/components/dashboard/create-project-modal'

export default function Dashboard() {
  const [showCreateProject, setShowCreateProject] = useState(false)

  return (
    <>
      <DashboardLayout onCreateProject={() => setShowCreateProject(true)}>
        <DashboardContent onCreateProject={() => setShowCreateProject(true)} />
      </DashboardLayout>
      <CreateProjectModal 
        isOpen={showCreateProject}
        onClose={() => setShowCreateProject(false)}
      />
    </>
  )
}
