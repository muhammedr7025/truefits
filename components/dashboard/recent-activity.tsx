'use client'

import { Card } from '@/components/ui/card'
import { FileText, Share2, Download, Plus } from 'lucide-react'

const activities = [
  { id: 1, type: 'created', title: 'Summer Collection T-shirts', time: '2 hours ago', icon: Plus },
  { id: 2, type: 'shared', title: 'Festival Kurti Sizes shared with 3 people', time: '5 hours ago', icon: Share2 },
  { id: 3, type: 'exported', title: 'Sneaker Size Guide exported as PNG', time: '1 day ago', icon: Download },
  { id: 4, type: 'created', title: 'Wedding Saree Sizes', time: '2 days ago', icon: Plus },
  { id: 5, type: 'shared', title: 'Bangles Chart shared', time: '3 days ago', icon: Share2 },
]

export function RecentActivity() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon
          let iconBg = 'bg-blue-500/10 text-blue-600'
          
          if (activity.type === 'shared') iconBg = 'bg-purple-500/10 text-purple-600'
          if (activity.type === 'exported') iconBg = 'bg-green-500/10 text-green-600'
          
          return (
            <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-border last:pb-0 last:border-0">
              <div className={`p-2 rounded-lg ${iconBg} flex-shrink-0 mt-1`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground font-medium truncate">{activity.title}</p>
                <p className="text-xs text-foreground/50">{activity.time}</p>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
