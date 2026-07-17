import * as React from 'react'
import { X } from 'lucide-react'

import { cn } from '../../lib/cn'

export type PillTone = 'neutral' | 'accent' | 'warning' | 'success' | 'danger'

const toneStyles: Record<PillTone, string> = {
  neutral: 'border-border bg-panel text-muted',
  accent: 'border-accent/20 bg-accent-soft text-accent',
  warning: 'border-warning/20 bg-warning/10 text-warning',
  success: 'border-success/20 bg-success/10 text-success',
  danger: 'border-danger/20 bg-danger/10 text-danger',
}

export interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: PillTone
  selected?: boolean
  onRemove?: () => void
  removeLabel?: string
}

export function Pill({ tone = 'neutral', selected, onRemove, removeLabel, className, children, ...props }: PillProps) {
  const inferredRemoveLabel = typeof children === 'string' ? `Remove ${children}` : 'Remove item'

  return (
    <span
      className={cn(
        'inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium shadow-card',
        toneStyles[tone],
        selected && 'border-accent/60 bg-accent-soft text-accent shadow-[0_0_0_1px_var(--qf-accent-soft)]',
        className,
      )}
      {...props}
    >
      {children}
      {onRemove ? (
        <button type="button" aria-label={removeLabel ?? inferredRemoveLabel} onClick={onRemove} className="qf-focus-ring -mr-1 inline-flex size-4 items-center justify-center rounded-full hover:bg-hover">
          <X className="size-3" />
        </button>
      ) : null}
    </span>
  )
}

export interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: PillTone
  selected?: boolean
}

export const PillButton = React.forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ tone = 'neutral', selected, className, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      className={cn(
        'qf-focus-ring inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium shadow-card transition-colors hover:bg-hover',
        toneStyles[tone],
        selected && 'border-accent/60 bg-accent-soft text-accent shadow-[0_0_0_1px_var(--qf-accent-soft)]',
        className,
      )}
      {...props}
    />
  ),
)
PillButton.displayName = 'PillButton'

export function PillGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-wrap items-center gap-2', className)} {...props} />
}
