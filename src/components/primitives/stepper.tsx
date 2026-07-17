import * as React from 'react'
import { Check } from 'lucide-react'

import { cn } from '../../lib/cn'

type StepperOrientation = 'horizontal' | 'vertical'
export type StepStatus = 'complete' | 'current' | 'upcoming'

const StepperContext = React.createContext<StepperOrientation>('horizontal')

export interface StepperProps extends React.OlHTMLAttributes<HTMLOListElement> {
  orientation?: StepperOrientation
}

export function Stepper({ orientation = 'horizontal', className, ...props }: StepperProps) {
  return (
    <StepperContext.Provider value={orientation}>
      <ol className={cn(orientation === 'horizontal' ? 'flex w-full' : 'flex flex-col', className)} {...props} />
    </StepperContext.Provider>
  )
}

export interface StepperItemProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
  step: number | string
  title: React.ReactNode
  description?: React.ReactNode
  status?: StepStatus
}

export function StepperItem({ step, title, description, status = 'upcoming', className, ...props }: StepperItemProps) {
  const orientation = React.useContext(StepperContext)
  const marker = (
    <span
      className={cn(
        'relative z-10 inline-flex size-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums',
        status === 'complete' && 'border-success bg-success text-white',
        status === 'current' && 'border-accent bg-accent text-accent-foreground shadow-[0_0_0_3px_var(--qf-accent-soft)]',
        status === 'upcoming' && 'border-border-strong bg-background text-subtle',
      )}
    >
      {status === 'complete' ? <Check className="size-3.5" strokeWidth={2.5} /> : step}
    </span>
  )

  if (orientation === 'vertical') {
    return (
      <li className={cn('relative flex gap-3 pb-6 last:pb-0 last:[&_.qf-stepper-connector]:hidden', className)} aria-current={status === 'current' ? 'step' : undefined} {...props}>
        {marker}
        <span className="qf-stepper-connector absolute bottom-0 left-[13px] top-7 w-px bg-border" aria-hidden="true" />
        <div className="pt-0.5">
          <p className="text-[12px] font-medium text-foreground">{title}</p>
          {description ? <p className="mt-0.5 text-[10px] leading-4 text-subtle">{description}</p> : null}
        </div>
      </li>
    )
  }

  return (
    <li className={cn('min-w-0 flex-1 last:flex-none last:[&_.qf-stepper-connector]:hidden', className)} aria-current={status === 'current' ? 'step' : undefined} {...props}>
      <div className="flex items-center">
        {marker}
        <span className={cn('qf-stepper-connector h-px min-w-5 flex-1 bg-border', status === 'complete' && 'bg-success/40')} aria-hidden="true" />
      </div>
      <div className="mt-2 max-w-40 pr-4">
        <p className="text-[11px] font-medium text-foreground">{title}</p>
        {description ? <p className="mt-0.5 text-[10px] leading-4 text-subtle">{description}</p> : null}
      </div>
    </li>
  )
}
