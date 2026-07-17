import * as React from 'react'
import { Plus } from 'lucide-react'

import { cn } from '../../lib/cn'
import { IconButton } from '../primitives/icon-button'

export interface NoteGridProps extends React.HTMLAttributes<HTMLDivElement> {}

export function NoteGrid({ className, ...props }: NoteGridProps) {
  return <div className={cn('qf-note-grid', className)} {...props} />
}

export interface NoteSectionProps extends React.HTMLAttributes<HTMLElement> {
  title: string
  marker?: 'ring' | 'accent' | 'none'
  onAdd?: () => void
  addLabel?: string
}

export function NoteSection({
  title,
  marker = 'ring',
  onAdd,
  addLabel = `Add to ${title}`,
  children,
  className,
  ...props
}: NoteSectionProps) {
  return (
    <section className={cn('space-y-2.5', className)} {...props}>
      <header className="flex h-6 items-center gap-2">
        {marker === 'ring' ? <span className="size-3.5 rounded-full border border-border-strong" /> : null}
        {marker === 'accent' ? <span className="size-2 rounded-full bg-accent" /> : null}
        <h2 className="flex-1 text-[12px] font-medium text-muted">{title}</h2>
        {onAdd ? (
          <IconButton label={addLabel} size="icon-sm" className="size-6" onClick={onAdd}>
            <Plus className="size-3.5" />
          </IconButton>
        ) : null}
      </header>
      <NoteGrid>{children}</NoteGrid>
    </section>
  )
}
