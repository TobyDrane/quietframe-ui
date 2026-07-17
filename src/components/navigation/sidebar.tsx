import * as React from 'react'
import * as ScrollArea from '@radix-ui/react-scroll-area'
import { ChevronDown, ChevronRight, Folder, type LucideIcon } from 'lucide-react'

import { cn } from '../../lib/cn'
import { Badge } from '../primitives/badge'
import { WindowControls } from '../primitives/window-controls'

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  showWindowControls?: boolean
}

export function Sidebar({ children, className, showWindowControls = true, 'aria-label': ariaLabel = 'Library navigation', ...props }: SidebarProps) {
  return (
    <aside
      className={cn(
        'qf-sidebar-pane flex min-h-0 flex-col border-r border-border bg-panel text-foreground',
        className,
      )}
      aria-label={ariaLabel}
      {...props}
    >
      {showWindowControls ? (
        <div className="flex h-14 shrink-0 items-center px-5">
          <WindowControls />
        </div>
      ) : null}
      <ScrollArea.Root className="min-h-0 flex-1 overflow-hidden">
        <ScrollArea.Viewport className="qf-scrollbar h-full w-full px-3 pb-5">
          {children}
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" className="flex w-2.5 touch-none p-0.5">
          <ScrollArea.Thumb className="relative flex-1 rounded-full bg-border-strong" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </aside>
  )
}

export interface SidebarSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  action?: React.ReactNode
  spacing?: 'tight' | 'normal' | 'loose'
}

export function SidebarSection({ title, action, children, className, spacing = 'normal', ...props }: SidebarSectionProps) {
  return (
    <section
      className={cn(
        spacing === 'tight' && 'mt-1',
        spacing === 'normal' && 'mt-4',
        spacing === 'loose' && 'mt-6',
        className,
      )}
      {...props}
    >
      {title ? (
        <div className="mb-1.5 flex h-5 items-center justify-between px-1.5">
          <h2 className="text-[11px] font-medium tracking-[0.01em] text-subtle">{title}</h2>
          {action}
        </div>
      ) : null}
      <div className="space-y-0.5">{children}</div>
    </section>
  )
}

export interface SidebarItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label: string
  icon?: LucideIcon
  count?: number | string
  badge?: number | string
  active?: boolean
  depth?: 0 | 1 | 2
  trailing?: React.ReactNode
}

export const SidebarItem = React.forwardRef<HTMLButtonElement, SidebarItemProps>(
  ({ label, icon: Icon, count, badge, active = false, depth = 0, trailing, className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(
        'qf-focus-ring group flex h-8 w-full items-center gap-2 rounded-sm pr-2 text-left text-[12px] font-medium transition-colors',
        active ? 'bg-selected text-foreground' : 'text-muted hover:bg-hover hover:text-foreground',
        depth === 0 && 'pl-2',
        depth === 1 && 'pl-7',
        depth === 2 && 'pl-11',
        className,
      )}
      {...props}
    >
      {Icon ? <Icon className="size-4 shrink-0 text-subtle group-hover:text-muted" strokeWidth={1.8} /> : null}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {count !== undefined ? <span className="text-[10px] tabular-nums text-subtle">{count}</span> : null}
      {badge !== undefined ? <Badge tone="danger">{badge}</Badge> : null}
      {trailing}
    </button>
  ),
)
SidebarItem.displayName = 'SidebarItem'

export interface SidebarFolderProps extends Omit<SidebarItemProps, 'icon' | 'count' | 'badge'> {
  expanded?: boolean
  folderIcon?: LucideIcon
}

export const SidebarFolder = React.forwardRef<HTMLButtonElement, SidebarFolderProps>(
  ({ expanded = false, folderIcon: FolderIcon = Folder, active, label, className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-expanded={expanded}
      className={cn(
        'qf-focus-ring group flex h-8 w-full items-center gap-1.5 rounded-sm px-2 text-left text-[12px] font-medium transition-colors',
        active ? 'bg-selected text-foreground' : 'text-muted hover:bg-hover hover:text-foreground',
        className,
      )}
      {...props}
    >
      {expanded ? (
        <ChevronDown className="size-3 shrink-0 text-subtle" />
      ) : (
        <ChevronRight className="size-3 shrink-0 text-subtle" />
      )}
      <FolderIcon className="size-4 shrink-0 fill-folder text-folder" strokeWidth={1.6} />
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </button>
  ),
)
SidebarFolder.displayName = 'SidebarFolder'

export interface SidebarRecentProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: string
}

export function SidebarRecent({ title, className, ...props }: SidebarRecentProps) {
  return (
    <button
      type="button"
      className={cn(
        'qf-focus-ring block h-7 w-full truncate rounded-sm px-1.5 text-left text-[11px] text-muted hover:bg-hover hover:text-foreground',
        className,
      )}
      {...props}
    >
      {title}
    </button>
  )
}
