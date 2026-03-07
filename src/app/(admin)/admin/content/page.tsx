import type { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Content - Admin' }

export default function AdminContentPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Content</h1>
          <p className="mt-1 text-white/60">Manage static content and pages</p>
        </div>
        <Button>Add Content</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>FAQ Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-white/50">6 entries</p>
            <Button variant="outline" size="sm" className="mt-3">Manage</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Landing Page</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-white/50">Hero, Features, CTA sections</p>
            <Button variant="outline" size="sm" className="mt-3">Edit</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
