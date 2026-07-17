import * as React from 'react'
import { Check } from 'lucide-react'

import { cn } from '../../lib/cn'

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode
  description?: React.ReactNode
  containerClassName?: string
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, containerClassName, className, disabled, ...props }, ref) => (
    <label className={cn('relative inline-flex items-start gap-2.5', disabled && 'cursor-not-allowed opacity-60', containerClassName)}>
      <input ref={ref} type="checkbox" disabled={disabled} className={cn('peer sr-only', className)} {...props} />
      <span className="mt-0.5 size-4 shrink-0 rounded-[5px] border border-border-strong bg-background shadow-card transition-colors peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:shadow-[0_0_0_2px_var(--qf-background),0_0_0_4px_var(--qf-accent)]" />
      <Check className="pointer-events-none absolute left-0.5 top-1 size-3 text-accent-foreground opacity-0 transition-opacity peer-checked:opacity-100" strokeWidth={3} />
      {label || description ? (
        <span className="min-w-0">
          {label ? <span className="block text-[12px] font-medium text-foreground">{label}</span> : null}
          {description ? <span className="mt-0.5 block text-[10px] leading-4 text-subtle">{description}</span> : null}
        </span>
      ) : null}
    </label>
  ),
)
Checkbox.displayName = 'Checkbox'

export interface RadioGroupProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  label?: React.ReactNode
  description?: React.ReactNode
  orientation?: 'horizontal' | 'vertical'
}

export function RadioGroup({ label, description, orientation = 'vertical', className, children, ...props }: RadioGroupProps) {
  return (
    <fieldset className={className} {...props}>
      {label ? <legend className="text-[11px] font-medium text-foreground">{label}</legend> : null}
      {description ? <p className="mt-1 text-[10px] leading-4 text-subtle">{description}</p> : null}
      <div className={cn('mt-2.5 flex gap-3', orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap')}>
        {children}
      </div>
    </fieldset>
  )
}

export interface RadioItemProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: React.ReactNode
  description?: React.ReactNode
}

export const RadioItem = React.forwardRef<HTMLInputElement, RadioItemProps>(
  ({ label, description, className, disabled, ...props }, ref) => (
    <label className={cn('relative inline-flex items-start gap-2.5', disabled && 'cursor-not-allowed opacity-60')}>
      <input ref={ref} type="radio" disabled={disabled} className={cn('peer sr-only', className)} {...props} />
      <span className="mt-0.5 size-4 shrink-0 rounded-full border border-border-strong bg-background shadow-card transition-colors peer-checked:border-accent peer-focus-visible:shadow-[0_0_0_2px_var(--qf-background),0_0_0_4px_var(--qf-accent)]" />
      <span className="pointer-events-none absolute left-1 top-1.5 size-2 rounded-full bg-accent opacity-0 transition-opacity peer-checked:opacity-100" />
      <span className="min-w-0">
        <span className="block text-[12px] font-medium text-foreground">{label}</span>
        {description ? <span className="mt-0.5 block text-[10px] leading-4 text-subtle">{description}</span> : null}
      </span>
    </label>
  ),
)
RadioItem.displayName = 'RadioItem'

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  label?: React.ReactNode
  description?: React.ReactNode
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ checked: checkedProp, defaultChecked = false, onCheckedChange, label, description, className, disabled, onClick, 'aria-label': ariaLabel, ...props }, ref) => {
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked)
    const checked = checkedProp ?? internalChecked

    const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      if (event.defaultPrevented) return
      if (disabled) return
      const next = !checked
      if (checkedProp === undefined) setInternalChecked(next)
      onCheckedChange?.(next)
    }

    const control = (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel ?? (typeof label === 'string' ? label : undefined)}
        disabled={disabled}
        className={cn(
          'qf-focus-ring relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-border-strong bg-selected p-0.5 transition-colors disabled:cursor-not-allowed disabled:opacity-60',
          checked && 'border-accent bg-accent',
          className,
        )}
        {...props}
        onClick={toggle}
      >
        <span className={cn('size-3.5 rounded-full bg-elevated shadow-card transition-transform', checked && 'translate-x-4 bg-accent-foreground')} />
      </button>
    )

    if (!label && !description) return control

    return (
      <div className="flex items-start justify-between gap-4">
        <div>
          {label ? <p className="text-[12px] font-medium text-foreground">{label}</p> : null}
          {description ? <p className="mt-0.5 text-[10px] leading-4 text-subtle">{description}</p> : null}
        </div>
        {control}
      </div>
    )
  },
)
Switch.displayName = 'Switch'
