'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { createJournalEntry } from '../actions'
import { Button } from '@/components/ui/button'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Saving...' : 'Save Entry'}
    </Button>
  )
}

export function JournalEditor() {
  const [state, formAction] = useFormState(createJournalEntry, undefined)

  return (
    <form action={formAction} className="space-y-4">
      {state?.error?.general && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400">
          {state.error.general}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-white/80 mb-1.5">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          className="flex h-10 w-full rounded-lg border bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
          placeholder="What's on your mind?"
          required
        />
        {state?.error?.title && (
          <p className="mt-1 text-xs text-red-400">{state.error.title[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-white/80 mb-1.5">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          rows={12}
          className="flex w-full rounded-lg border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 border-white/10 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
          placeholder="Write your thoughts, reflections, and insights..."
          required
        />
        {state?.error?.content && (
          <p className="mt-1 text-xs text-red-400">{state.error.content[0]}</p>
        )}
      </div>

      <SubmitButton />
    </form>
  )
}
