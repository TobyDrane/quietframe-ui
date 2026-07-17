import * as React from 'react'

import { cn } from '../../lib/cn'

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg'
  status?: 'online' | 'away' | 'offline'
}

const sizeStyles = {
  sm: 'size-7 text-[9px]',
  md: 'size-9 text-[11px]',
  lg: 'size-11 text-[13px]',
}

export function Avatar({ name, src, alt, size = 'md', status, className, ...props }: AvatarProps) {
  const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  return (
    <span className={cn('relative inline-flex shrink-0', className)} {...props}>
      <span className={cn('inline-flex items-center justify-center overflow-hidden rounded-full border border-border-strong bg-accent-soft font-semibold text-accent shadow-card', sizeStyles[size])}>
        {src ? <img src={src} alt={alt ?? name} className="size-full object-cover" /> : <span aria-label={name}>{initials}</span>}
      </span>
      {status ? (
        <span
          aria-hidden="true"
          className={cn(
            'absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-background',
            status === 'online' && 'bg-success',
            status === 'away' && 'bg-warning-solid',
            status === 'offline' && 'bg-subtle',
          )}
        />
      ) : null}
    </span>
  )
}

export function AvatarGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex -space-x-2 [&>span]:ring-2 [&>span]:ring-background', className)} {...props} />
}
