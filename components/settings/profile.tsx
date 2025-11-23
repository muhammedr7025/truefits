'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { LogOut } from 'lucide-react'

export function ProfileSettings() {
  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Profile Settings</h2>
        <p className="text-foreground/60">Manage your account information</p>
      </div>

      <div className="space-y-6">
        {/* Avatar */}
        <Card className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Profile Picture</h3>
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-lg bg-primary/20 text-primary flex items-center justify-center text-2xl font-bold">
              A
            </div>
            <Button variant="outline" className="text-sm">
              Upload Photo
            </Button>
          </div>
        </Card>

        {/* Personal Info */}
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Personal Information</h3>
          
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Full Name</label>
            <Input
              defaultValue="Ananya Sharma"
              className="bg-muted border-0"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Email</label>
            <Input
              type="email"
              defaultValue="ananya@example.com"
              className="bg-muted border-0"
              disabled
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Company Name</label>
            <Input
              defaultValue="Fashion Brands Co."
              className="bg-muted border-0"
            />
          </div>

          <Button className="bg-primary hover:bg-primary/90">
            Save Changes
          </Button>
        </Card>

        {/* Password */}
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Password</h3>
          <Button variant="outline" className="text-sm">
            Change Password
          </Button>
        </Card>
      </div>
    </div>
  )
}
