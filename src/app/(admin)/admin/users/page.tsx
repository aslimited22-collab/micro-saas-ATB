import type { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getAdminUsers } from '@/features/admin/actions'

export const metadata: Metadata = { title: 'Users - Admin' }

export default async function AdminUsersPage() {
  const users = await getAdminUsers()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Users</h1>
        <p className="mt-1 text-white/60">Manage platform users ({users.length} total)</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="pb-3 text-left font-medium text-white/60">Name</th>
                  <th className="pb-3 text-left font-medium text-white/60">Email</th>
                  <th className="pb-3 text-left font-medium text-white/60">Plan</th>
                  <th className="pb-3 text-left font-medium text-white/60">Role</th>
                  <th className="pb-3 text-left font-medium text-white/60">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-white/40">
                      No users yet.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id} className="border-b border-white/5">
                      <td className="py-3 text-white">{user.name || 'No name'}</td>
                      <td className="py-3 text-white/70">{user.email}</td>
                      <td className="py-3">
                        <Badge>{user.subscription?.plan === 'premium' ? 'Premium' : 'Free'}</Badge>
                      </td>
                      <td className="py-3">
                        <Badge>{user.role}</Badge>
                      </td>
                      <td className="py-3 text-white/50">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
