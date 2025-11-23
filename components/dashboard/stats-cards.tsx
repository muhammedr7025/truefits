'use client'

import { Card } from '@/components/ui/card'
import { TrendingUp, FileText, Share2, Download } from 'lucide-react'

interface StatsCardsProps {
  totalCharts?: number
  sharedCharts?: number
  totalExports?: number
  thisMonth?: number
}

export function StatsCards({ 
  totalCharts = 12, 
  sharedCharts = 5, 
  totalExports = 28,
  thisMonth = 3
}: StatsCardsProps) {
  const stats = [
    {
      label: 'Total Charts',
      value: totalCharts,
      icon: <FileText className="h-5 w-5" />,
      color: 'bg-blue-500/10 text-blue-600',
      trend: '+2 this week'
    },
    {
      label: 'Shared Charts',
      value: sharedCharts,
      icon: <Share2 className="h-5 w-5" />,
      color: 'bg-purple-500/10 text-purple-600',
      trend: '+1 new share'
    },
    {
      label: 'Total Exports',
      value: totalExports,
      icon: <Download className="h-5 w-5" />,
      color: 'bg-green-500/10 text-green-600',
      trend: '+8 this month'
    },
    {
      label: 'Created This Month',
      value: thisMonth,
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'bg-orange-500/10 text-orange-600',
      trend: '25% of total'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <Card key={idx} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.color}`}>
              {stat.icon}
            </div>
          </div>
          <h3 className="text-sm text-foreground/60 mb-1">{stat.label}</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{stat.value}</span>
          </div>
          <p className="text-xs text-foreground/50 mt-2">{stat.trend}</p>
        </Card>
      ))}
    </div>
  )
}
