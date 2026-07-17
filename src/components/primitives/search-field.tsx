import * as React from 'react'
import { Search, Sparkles } from 'lucide-react'

import { cn } from '../../lib/cn'

export interface SearchFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  shortcut?: string
  intelligent?: boolean
}

export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(
  ({ className, shortcut, intelligent = false, ...props }, ref) => (
    <label className={cn('group relative flex h-9 items-center', className)}>
      <span className="pointer-events-none absolute left-3 text-subtle transition-colors group-focus-within:text-accent">
        {intelligent ? <Sparkles className="size-3.5" /> : <Search className="size-3.5" />}
      </span>
      <input
        ref={ref}
        className="qf-focus-ring h-full w-full rounded-md border border-border bg-background py-0 pl-9 pr-12 text-[13px] text-foreground shadow-card outline-none placeholder:text-subtle hover:border-border-strong focus:border-accent/55"
        {...props}
      />
      {shortcut ? (
        <kbd className="pointer-events-none absolute right-2.5 rounded border border-border bg-panel px-1.5 py-0.5 font-sans text-[9px] font-medium text-subtle">
          {shortcut}
        </kbd>
      ) : null}
    </label>
  ),
)
SearchField.displayName = 'SearchField'
