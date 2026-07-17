import * as React from 'react'

import { cn } from '../../lib/cn'

export interface WindowControlsProps extends React.HTMLAttributes<HTMLDivElement> {}

export function WindowControls({ className, ...props }: WindowControlsProps) {
  return (
    <div className={cn('flex items-center gap-2', className)} aria-hidden="true" {...props}>
      <span className="size-3 rounded-full bg-[#ff5f57] ring-1 ring-black/5" />
      <span className="size-3 rounded-full bg-[#febc2e] ring-1 ring-black/5" />
      <span className="size-3 rounded-full bg-[#28c840] ring-1 ring-black/5" />
    </div>
  )
}
