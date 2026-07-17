import * as React from 'react'
import { ChevronDown } from 'lucide-react'

import { cn } from '../../lib/cn'

export function Accordion({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('divide-y divide-border overflow-hidden rounded-lg border border-border bg-card', className)} {...props} />
}

export const AccordionItem = React.forwardRef<HTMLDetailsElement, React.DetailsHTMLAttributes<HTMLDetailsElement>>(
  ({ className, ...props }, ref) => <details ref={ref} className={cn('group', className)} {...props} />,
)
AccordionItem.displayName = 'AccordionItem'

export function AccordionTrigger({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <summary className={cn('qf-focus-ring flex min-h-11 cursor-pointer list-none items-center gap-3 px-4 py-3 text-[12px] font-medium text-foreground hover:bg-hover [&::-webkit-details-marker]:hidden', className)} {...props}>
      <span className="min-w-0 flex-1">{children}</span>
      <ChevronDown className="size-3.5 shrink-0 text-subtle transition-transform group-open:rotate-180" />
    </summary>
  )
}

export function AccordionContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-4 pb-4 text-[12px] leading-5 text-muted', className)} {...props} />
}
