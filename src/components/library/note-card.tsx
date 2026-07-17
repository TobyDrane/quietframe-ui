import * as React from 'react'
import { MoreHorizontal, Plus } from 'lucide-react'

import { cn } from '../../lib/cn'
import { IconButton } from '../primitives/icon-button'

export type NoteAccent = 'none' | 'warning' | 'accent' | 'success' | 'danger'

export interface NoteCardProps extends React.HTMLAttributes<HTMLElement> {
  title: string
  body?: React.ReactNode
  timestamp?: string
  accent?: NoteAccent
  selected?: boolean
  menuLabel?: string
  onMenuClick?: () => void
}

const accentStyles: Record<NoteAccent, string> = {
  none: 'bg-transparent',
  warning: 'bg-warning-solid',
  accent: 'bg-accent',
  success: 'bg-success',
  danger: 'bg-danger',
}

export function NoteCard({
  title,
  body,
  timestamp,
  accent = 'none',
  selected = false,
  menuLabel = 'Note actions',
  onMenuClick,
  className,
  ...props
}: NoteCardProps) {
  return (
    <article
      className={cn(
        'group flex min-h-48 flex-col rounded-lg border bg-card p-3.5 text-foreground shadow-card transition-[border-color,box-shadow,transform] duration-150 hover:-translate-y-px hover:border-border-strong',
        selected && 'border-accent/70 shadow-[0_0_0_2px_var(--qf-accent-soft)]',
        className,
      )}
      {...props}
    >
      <header className="relative flex min-h-5 items-start gap-2">
        {accent !== 'none' ? <span className={cn('mt-0.5 h-5 w-0.5 rounded-full', accentStyles[accent])} /> : null}
        <h3 className="min-w-0 flex-1 truncate text-[13px] font-medium tracking-[-0.01em]">{title}</h3>
      </header>
      {body ? (
        <div className="mt-2 flex-1 whitespace-pre-line text-[12px] leading-[1.55] text-muted">{body}</div>
      ) : (
        <div className="flex-1" />
      )}
      <footer className="mt-3 flex min-h-6 items-end justify-between border-t border-border pt-2">
        <span className="text-[10px] text-subtle">{timestamp}</span>
        <IconButton
          label={menuLabel}
          tooltip={false}
          size="icon-sm"
          className="-mb-1 -mr-1 size-6 opacity-45 group-hover:opacity-100"
          onClick={onMenuClick}
        >
          <MoreHorizontal className="size-3.5" />
        </IconButton>
      </footer>
    </article>
  )
}

export interface NewNoteCardProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string
}

export function NewNoteCard({ label = 'New note', className, ...props }: NewNoteCardProps) {
  return (
    <button
      type="button"
      className={cn(
        'qf-focus-ring group flex min-h-48 items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong bg-transparent text-[12px] font-medium text-subtle transition-colors hover:border-accent/55 hover:bg-accent-soft/50 hover:text-accent',
        className,
      )}
      {...props}
    >
      <Plus className="size-4 transition-transform group-hover:rotate-90" />
      {label}
    </button>
  )
}
