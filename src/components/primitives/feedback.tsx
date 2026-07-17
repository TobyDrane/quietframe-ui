import * as React from 'react'
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'

import { cn } from '../../lib/cn'
import { IconButton } from './icon-button'

export type FeedbackTone = 'info' | 'success' | 'warning' | 'danger'

const feedbackStyles: Record<FeedbackTone, string> = {
  info: 'border-accent/25 bg-accent-soft/55 text-accent',
  success: 'border-success/25 bg-success/10 text-success',
  warning: 'border-warning/25 bg-warning/10 text-warning',
  danger: 'border-danger/25 bg-danger/10 text-danger',
}

const feedbackIcons = {
  info: Info,
  success: CheckCircle2,
  warning: TriangleAlert,
  danger: AlertCircle,
}

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: FeedbackTone
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}

export function Alert({ tone = 'info', title, description, action, className, role, ...props }: AlertProps) {
  const Icon = feedbackIcons[tone]
  return (
    <div role={role ?? (tone === 'danger' ? 'alert' : 'status')} className={cn('flex items-start gap-3 rounded-lg border p-3.5', feedbackStyles[tone], className)} {...props}>
      <Icon className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-semibold text-foreground">{title}</p>
        {description ? <p className="mt-1 text-[11px] leading-4 text-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: FeedbackTone
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  onDismiss?: () => void
}

export function Toast({ tone = 'info', title, description, action, onDismiss, className, ...props }: ToastProps) {
  const Icon = feedbackIcons[tone]
  return (
    <div role="status" className={cn('flex w-full max-w-sm items-start gap-3 rounded-lg border border-border-strong bg-elevated p-3.5 text-foreground shadow-menu', className)} {...props}>
      <span className={cn('mt-0.5', feedbackStyles[tone].split(' ')[2])}><Icon className="size-4" /></span>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-semibold">{title}</p>
        {description ? <p className="mt-1 text-[11px] leading-4 text-muted">{description}</p> : null}
        {action ? <div className="mt-2">{action}</div> : null}
      </div>
      {onDismiss ? (
        <IconButton label="Dismiss notification" tooltip={false} size="icon-sm" className="-mr-1 -mt-1 size-6" onClick={onDismiss}>
          <X className="size-3.5" />
        </IconButton>
      ) : null}
    </div>
  )
}

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  label?: React.ReactNode
  showValue?: boolean
}

export function Progress({ value, max = 100, label, showValue = false, className, ...props }: ProgressProps) {
  const safeMax = max > 0 ? max : 100
  const percentage = Math.min(100, Math.max(0, (value / safeMax) * 100))
  return (
    <div className={cn('space-y-2', className)} {...props}>
      {label || showValue ? (
        <div className="flex items-center gap-3 text-[10px]">
          {label ? <span className="min-w-0 flex-1 font-medium text-muted">{label}</span> : <span className="flex-1" />}
          {showValue ? <span className="tabular-nums text-subtle">{Math.round(percentage)}%</span> : null}
        </div>
      ) : null}
      <div role="progressbar" aria-label={typeof label === 'string' ? label : 'Progress'} aria-valuemin={0} aria-valuemax={safeMax} aria-valuenow={value} className="h-1.5 overflow-hidden rounded-full bg-selected">
        <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn('animate-pulse rounded-md bg-selected', className)} {...props} />
}

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}

export function EmptyState({ icon, title, description, action, className, ...props }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center rounded-xl border border-dashed border-border-strong bg-panel/40 px-6 py-10 text-center', className)} {...props}>
      {icon ? <div className="flex size-10 items-center justify-center rounded-full border border-border bg-background text-subtle shadow-card [&_svg]:size-4">{icon}</div> : null}
      <h3 className="mt-4 text-[13px] font-semibold tracking-[-0.01em] text-foreground">{title}</h3>
      {description ? <p className="mt-1.5 max-w-sm text-[11px] leading-5 text-muted">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical'
}

export function Separator({ orientation = 'horizontal', className, ...props }: SeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn('shrink-0 bg-border', orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px', className)}
      {...props}
    />
  )
}
