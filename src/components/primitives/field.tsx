import * as React from 'react'

import { cn } from '../../lib/cn'

export function Field({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('space-y-1.5', className)} {...props} />
}

export interface FieldLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
}

export function FieldLabel({ className, required, children, ...props }: FieldLabelProps) {
  return (
    <label className={cn('block text-[11px] font-medium text-foreground', className)} {...props}>
      {children}
      {required ? <span className="ml-1 text-danger" aria-hidden="true">*</span> : null}
    </label>
  )
}

export function FieldDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-[10px] leading-4 text-subtle', className)} {...props} />
}

export function FieldError({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-[10px] leading-4 text-danger', className)} {...props} />
}
