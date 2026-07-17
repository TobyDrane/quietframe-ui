import * as React from 'react'

import { Button, type ButtonProps } from './button'
import { TooltipContent, TooltipProvider, TooltipRoot, TooltipTrigger } from './tooltip'

export interface IconButtonProps extends Omit<ButtonProps, 'children'> {
  label: string
  children: React.ReactNode
  tooltip?: boolean
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ label, children, tooltip = true, ...props }, ref) => {
    const button = (
      <Button ref={ref} aria-label={label} size="icon" variant="ghost" {...props}>
        {children}
      </Button>
    )

    if (!tooltip) return button

    return (
      <TooltipProvider delayDuration={450}>
        <TooltipRoot>
          <TooltipTrigger asChild>{button}</TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </TooltipRoot>
      </TooltipProvider>
    )
  },
)
IconButton.displayName = 'IconButton'
