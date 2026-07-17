import * as React from 'react'

import { cn } from '../../lib/cn'

export type HeadingSize = 'display' | 'xl' | 'lg' | 'md' | 'sm'

const headingStyles: Record<HeadingSize, string> = {
  display: 'text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-5xl',
  xl: 'text-3xl font-semibold leading-[1.12] tracking-[-0.045em]',
  lg: 'text-2xl font-semibold leading-[1.2] tracking-[-0.035em]',
  md: 'text-lg font-semibold leading-[1.3] tracking-[-0.025em]',
  sm: 'text-sm font-semibold leading-5 tracking-[-0.015em]',
}

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: HeadingSize
}

export function Heading({ as: Component = 'h2', size = 'md', className, ...props }: HeadingProps) {
  return <Component className={cn('text-foreground', headingStyles[size], className)} {...props} />
}

export type TextTone = 'default' | 'muted' | 'subtle' | 'accent' | 'danger' | 'success'
export type TextSize = 'xs' | 'sm' | 'md' | 'lg'

const textToneStyles: Record<TextTone, string> = {
  default: 'text-foreground',
  muted: 'text-muted',
  subtle: 'text-subtle',
  accent: 'text-accent',
  danger: 'text-danger',
  success: 'text-success',
}

const textSizeStyles: Record<TextSize, string> = {
  xs: 'text-[10px] leading-4',
  sm: 'text-[12px] leading-5',
  md: 'text-[14px] leading-6',
  lg: 'text-[16px] leading-7',
}

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'p' | 'span' | 'div'
  tone?: TextTone
  size?: TextSize
  weight?: 'regular' | 'medium' | 'semibold'
}

export function Text({ as: Component = 'p', tone = 'default', size = 'sm', weight = 'regular', className, ...props }: TextProps) {
  return (
    <Component
      className={cn(
        textToneStyles[tone],
        textSizeStyles[size],
        weight === 'medium' && 'font-medium',
        weight === 'semibold' && 'font-semibold',
        className,
      )}
      {...props}
    />
  )
}

export function Eyebrow({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle', className)} {...props} />
}

export function InlineCode({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return <code className={cn('rounded border border-border bg-panel px-1.5 py-0.5 font-mono text-[11px] text-foreground', className)} {...props} />
}

export function KeyboardKey({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return <kbd className={cn('inline-flex min-w-5 items-center justify-center rounded border border-border-strong bg-panel px-1.5 py-0.5 font-sans text-[9px] font-medium text-subtle shadow-card', className)} {...props} />
}
