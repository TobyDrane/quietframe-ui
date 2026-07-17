import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'qf-focus-ring inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-transparent text-[13px] font-medium leading-none transition-[color,background-color,border-color,box-shadow,transform] duration-150 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:translate-y-px',
  {
    variants: {
      variant: {
        primary: 'bg-foreground text-background hover:opacity-88',
        accent: 'bg-accent text-accent-foreground hover:brightness-95',
        secondary: 'border-border bg-elevated text-foreground shadow-card hover:bg-hover',
        outline: 'border-border-strong bg-transparent text-foreground hover:bg-hover',
        ghost: 'text-muted hover:bg-hover hover:text-foreground',
        destructive: 'bg-danger text-white hover:brightness-95',
      },
      size: {
        sm: 'h-7 px-2.5 text-[12px]',
        md: 'h-8 px-3',
        lg: 'h-10 rounded-lg px-4 text-[14px]',
        icon: 'size-8 p-0',
        'icon-sm': 'size-7 p-0',
      },
    },
    defaultVariants: {
      variant: 'secondary',
      size: 'md',
    },
  },
)
