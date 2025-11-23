'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { StatsCards } from './stats-cards'
import { ActivityChart } from './activity-chart'
import { RecentActivity } from './recent-activity'
import { PlanUsage } from './plan-usage'
import { Plus } from 'lucide-react'

interface DashboardContentProps {
  onCreateProject: () => void
}

export function DashboardContent({ onCreateProject }: DashboardContentProps) {
  return (
    <div className="p-6 md:p-8 max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-1">Analytics Dashboard</h1>
          <p className="text-foreground/60">Track your size charts performance</p>
        </div>
        <Button onClick={onCreateProject} className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          New Chart
        </Button>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityChart />
        </div>
        <div>
          <PlanUsage />
        </div>
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  )
}
