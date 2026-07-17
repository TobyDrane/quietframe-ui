import * as React from 'react'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'

import { cn } from '../../lib/cn'
import { IconButton } from './icon-button'

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  page: number
  totalPages: number
  onPageChange?: (page: number) => void
  siblingCount?: number
}

function paginationItems(page: number, total: number, siblingCount: number): Array<number | 'ellipsis-start' | 'ellipsis-end'> {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1)
  const start = Math.max(2, page - siblingCount)
  const end = Math.min(total - 1, page + siblingCount)
  const items: Array<number | 'ellipsis-start' | 'ellipsis-end'> = [1]
  if (start > 2) items.push('ellipsis-start')
  for (let value = start; value <= end; value += 1) items.push(value)
  if (end < total - 1) items.push('ellipsis-end')
  items.push(total)
  return items
}

export function Pagination({ page, totalPages, onPageChange, siblingCount = 1, className, 'aria-label': ariaLabel = 'Pagination', ...props }: PaginationProps) {
  const items = paginationItems(page, Math.max(1, totalPages), siblingCount)
  return (
    <nav aria-label={ariaLabel} className={cn('flex items-center gap-1', className)} {...props}>
      <IconButton label="Previous page" tooltip={false} size="icon-sm" className="size-8" disabled={page <= 1} onClick={() => onPageChange?.(page - 1)}>
        <ChevronLeft className="size-3.5" />
      </IconButton>
      {items.map((item) => item === 'ellipsis-start' || item === 'ellipsis-end' ? (
        <span key={item} className="inline-flex size-8 items-center justify-center text-subtle" aria-hidden="true">
          <MoreHorizontal className="size-3.5" />
        </span>
      ) : (
        <button
          key={item}
          type="button"
          aria-label={`Page ${item}`}
          aria-current={item === page ? 'page' : undefined}
          className={cn('qf-focus-ring inline-flex size-8 items-center justify-center rounded-md text-[11px] font-medium text-muted hover:bg-hover hover:text-foreground', item === page && 'bg-selected text-foreground shadow-card')}
          onClick={() => onPageChange?.(item)}
        >
          {item}
        </button>
      ))}
      <IconButton label="Next page" tooltip={false} size="icon-sm" className="size-8" disabled={page >= totalPages} onClick={() => onPageChange?.(page + 1)}>
        <ChevronRight className="size-3.5" />
      </IconButton>
    </nav>
  )
}
