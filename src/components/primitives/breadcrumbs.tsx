import * as React from 'react'
import { ChevronRight } from 'lucide-react'

import { cn } from '../../lib/cn'

export function Breadcrumbs({ className, 'aria-label': ariaLabel = 'Breadcrumb', ...props }: React.HTMLAttributes<HTMLElement>) {
  return <nav aria-label={ariaLabel} className={className} {...props} />
}

export function BreadcrumbList({ className, ...props }: React.OlHTMLAttributes<HTMLOListElement>) {
  return <ol className={cn('flex flex-wrap items-center gap-1.5 text-[11px] text-subtle', className)} {...props} />
}

export function BreadcrumbItem({ className, ...props }: React.LiHTMLAttributes<HTMLLIElement>) {
  return <li className={cn('inline-flex items-center gap-1.5', className)} {...props} />
}

export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ className, ...props }, ref) => (
    <a ref={ref} className={cn('qf-focus-ring rounded-sm text-muted hover:text-foreground hover:underline hover:underline-offset-2', className)} {...props} />
  ),
)
BreadcrumbLink.displayName = 'BreadcrumbLink'

export function BreadcrumbSeparator({ className, children, ...props }: React.LiHTMLAttributes<HTMLLIElement>) {
  return (
    <li aria-hidden="true" className={cn('inline-flex items-center text-subtle', className)} {...props}>
      {children ?? <ChevronRight className="size-3" />}
    </li>
  )
}

export function BreadcrumbCurrent({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span aria-current="page" className={cn('font-medium text-foreground', className)} {...props} />
}
