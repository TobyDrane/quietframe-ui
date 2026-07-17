import * as React from 'react'
import { FileText, Image, X } from 'lucide-react'

import { cn } from '../../lib/cn'

export interface AttachmentChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string
  type?: 'image' | 'file'
  onRemove?: () => void
}

export function AttachmentChip({ name, type = 'file', onRemove, className, ...props }: AttachmentChipProps) {
  const Icon = type === 'image' ? Image : FileText

  return (
    <span
      className={cn(
        'inline-flex h-7 max-w-44 items-center gap-1.5 rounded-full border border-border bg-panel px-2.5 text-[11px] font-medium text-muted',
        className,
      )}
      {...props}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{name}</span>
      {onRemove ? (
        <button
          type="button"
          aria-label={`Remove ${name}`}
          onClick={onRemove}
          className="qf-focus-ring -mr-1 inline-flex size-4 items-center justify-center rounded-full text-subtle hover:bg-hover hover:text-foreground"
        >
          <X className="size-3" />
        </button>
      ) : null}
    </span>
  )
}
