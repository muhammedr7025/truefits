'use client'

import { Card } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const activityData = [
  { day: 'Mon', charts: 2, exports: 4 },
  { day: 'Tue', charts: 3, exports: 6 },
  { day: 'Wed', charts: 1, exports: 2 },
  { day: 'Thu', charts: 4, exports: 8 },
  { day: 'Fri', charts: 5, exports: 12 },
  { day: 'Sat', charts: 2, exports: 3 },
  { day: 'Sun', charts: 1, exports: 1 },
]

export function ActivityChart() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Weekly Activity</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={activityData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="day" stroke="var(--muted-foreground)" />
          <YAxis stroke="var(--muted-foreground)" />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px'
            }}
          />
          <Bar dataKey="charts" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
          <Bar dataKey="exports" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
