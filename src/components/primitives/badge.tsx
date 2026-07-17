import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '../../lib/cn'

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center gap-1 rounded-full border px-2 font-medium leading-none',
  {
    variants: {
      tone: {
        neutral: 'border-border bg-hover text-muted',
        accent: 'border-transparent bg-accent-soft text-accent',
        warning: 'border-transparent bg-warning/15 text-warning',
        danger: 'border-transparent bg-danger text-white',
        success: 'border-transparent bg-success/15 text-success',
      },
      size: {
        sm: 'h-5 text-[10px]',
        md: 'h-6 text-[11px]',
      },
    },
    defaultVariants: {
      tone: 'neutral',
      size: 'sm',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone, size }), className)} {...props} />
}
