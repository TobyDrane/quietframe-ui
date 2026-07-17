import * as React from 'react'
import * as ScrollArea from '@radix-ui/react-scroll-area'
import { Columns2, Grid2X2, List, MoreHorizontal, Share2 } from 'lucide-react'

import { cn } from '../../lib/cn'
import { Button } from '../primitives/button'
import { IconButton } from '../primitives/icon-button'

export interface WorkspaceShellProps extends React.HTMLAttributes<HTMLDivElement> {
  sidebar: React.ReactNode
  assistant?: React.ReactNode
}

export function WorkspaceShell({ sidebar, assistant, children, className, ...props }: WorkspaceShellProps) {
  return (
    <div className={cn('qf-workspace', className)} {...props}>
      {sidebar}
      {children}
      {assistant}
    </div>
  )
}

export interface WorkspaceToolbarProps extends React.HTMLAttributes<HTMLElement> {
  title: string
  view?: 'grid' | 'list' | 'columns'
  onViewChange?: (view: 'grid' | 'list' | 'columns') => void
  onShare?: () => void
  trailing?: React.ReactNode
}

export function WorkspaceToolbar({
  title,
  view = 'grid',
  onViewChange,
  onShare,
  trailing,
  className,
  ...props
}: WorkspaceToolbarProps) {
  const views = [
    { id: 'grid' as const, label: 'Grid view', icon: Grid2X2 },
    { id: 'list' as const, label: 'List view', icon: List },
    { id: 'columns' as const, label: 'Column view', icon: Columns2 },
  ]

  return (
    <header className={cn('flex h-14 shrink-0 items-center border-b border-border px-4', className)} {...props}>
      <h1 className="min-w-0 flex-1 truncate text-[13px] font-medium tracking-[-0.01em]">{title}</h1>
      {onShare ? (
        <Button variant="ghost" size="sm" onClick={onShare}>
          <Share2 className="size-3.5" />
          Share
        </Button>
      ) : null}
      <div className="ml-1 flex items-center rounded-md border border-transparent p-0.5">
        {views.map(({ id, label, icon: Icon }) => (
          <IconButton
            key={id}
            label={label}
            tooltip={false}
            size="icon-sm"
            className={cn('size-7', view === id && 'bg-selected text-foreground')}
            aria-pressed={view === id}
            onClick={() => onViewChange?.(id)}
          >
            <Icon className="size-3.5" />
          </IconButton>
        ))}
      </div>
      <IconButton label="More workspace actions" size="icon-sm" className="ml-1 size-7">
        <MoreHorizontal className="size-3.5" />
      </IconButton>
      {trailing}
    </header>
  )
}

export interface WorkspaceMainProps extends React.HTMLAttributes<HTMLElement> {
  toolbar: React.ReactNode
  search?: React.ReactNode
  contentClassName?: string
}

export function WorkspaceMain({ toolbar, search, children, className, contentClassName, ...props }: WorkspaceMainProps) {
  return (
    <main className={cn('flex min-h-0 min-w-0 flex-col bg-background', className)} {...props}>
      {toolbar}
      {search ? <div className="shrink-0 px-4 pt-3">{search}</div> : null}
      <ScrollArea.Root className="min-h-0 flex-1 overflow-hidden">
        <ScrollArea.Viewport className="qf-scrollbar h-full w-full">
          <div className={cn('space-y-5 px-4 pb-8 pt-3', contentClassName)}>{children}</div>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" className="flex w-2.5 touch-none p-0.5">
          <ScrollArea.Thumb className="relative flex-1 rounded-full bg-border-strong" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </main>
  )
}
