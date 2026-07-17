import * as React from 'react'
import { ChevronDown } from 'lucide-react'

import { cn } from '../../lib/cn'
import { Field, FieldDescription, FieldError, FieldLabel } from './field'

export interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  placeholder?: string
  containerClassName?: string
}

export const SelectField = React.forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ id, label, description, error, placeholder, containerClassName, className, required, disabled, children, 'aria-describedby': ariaDescribedBy, ...props }, ref) => {
    const generatedId = React.useId()
    const selectId = id ?? generatedId
    const descriptionId = description ? `${selectId}-description` : undefined
    const errorId = error ? `${selectId}-error` : undefined
    const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(' ') || undefined

    return (
      <Field className={containerClassName}>
        {label ? <FieldLabel htmlFor={selectId} required={required}>{label}</FieldLabel> : null}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            required={required}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              'qf-focus-ring h-9 w-full appearance-none rounded-md border border-border bg-background pl-3 pr-9 text-[13px] text-foreground shadow-card outline-none hover:border-border-strong focus:border-accent/60 focus:shadow-[0_0_0_2px_var(--qf-accent-soft)] disabled:cursor-not-allowed disabled:bg-panel disabled:opacity-60',
              error && 'border-danger/70 focus:border-danger/80',
              className,
            )}
            {...props}
          >
            {placeholder ? <option value="" disabled>{placeholder}</option> : null}
            {children}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-subtle" />
        </div>
        {description ? <FieldDescription id={descriptionId}>{description}</FieldDescription> : null}
        {error ? <FieldError id={errorId}>{error}</FieldError> : null}
      </Field>
    )
  },
)
SelectField.displayName = 'SelectField'
