'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { deleteJournalEntry, updateJournalEntry } from '../actions'

interface JournalEntryActionsProps {
  id: string
  initialTitle: string
  initialContent: string
}

export function JournalEntryActions({ id, initialTitle, initialContent }: JournalEntryActionsProps) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(initialTitle)
  const [content, setContent] = useState(initialContent)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const router = useRouter()

  async function handleSave() {
    setSaving(true)
    const formData = new FormData()
    formData.set('title', title)
    formData.set('content', content)
    const result = await updateJournalEntry(id, undefined, formData)
    setSaving(false)
    if (result.success) {
      setEditing(false)
      router.refresh()
    }
  }

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this entry?')) return
    setDeleting(true)
    await deleteJournalEntry(id)
  }

  if (editing) {
    return (
      <div className="space-y-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex h-10 w-full rounded-lg border bg-white/5 px-4 py-2 text-sm text-white border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={12}
          className="flex w-full rounded-lg border bg-white/5 px-4 py-3 text-sm text-white border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
        />
        <div className="flex gap-3">
          <Button size="sm" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => { setEditing(false); setTitle(initialTitle); setContent(initialContent) }}>
            Cancel
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3">
      <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
        Edit
      </Button>
      <Button variant="destructive" size="sm" onClick={handleDelete} disabled={deleting}>
        {deleting ? 'Deleting...' : 'Delete'}
      </Button>
    </div>
  )
}
