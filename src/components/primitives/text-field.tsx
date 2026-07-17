import * as React from 'react'

import { cn } from '../../lib/cn'
import { Field, FieldDescription, FieldError, FieldLabel } from './field'

type FieldSize = 'sm' | 'md' | 'lg'

const fieldSizeStyles: Record<FieldSize, string> = {
  sm: 'h-8 text-[12px]',
  md: 'h-9 text-[13px]',
  lg: 'h-11 text-[14px]',
}

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  leading?: React.ReactNode
  trailing?: React.ReactNode
  fieldSize?: FieldSize
  containerClassName?: string
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      id,
      label,
      description,
      error,
      leading,
      trailing,
      fieldSize = 'md',
      containerClassName,
      className,
      required,
      disabled,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const descriptionId = description ? `${inputId}-description` : undefined
    const errorId = error ? `${inputId}-error` : undefined
    const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(' ') || undefined

    return (
      <Field className={containerClassName}>
        {label ? <FieldLabel htmlFor={inputId} required={required}>{label}</FieldLabel> : null}
        <div
          className={cn(
            'flex items-center rounded-md border border-border bg-background shadow-card transition-colors focus-within:border-accent/60 focus-within:shadow-[0_0_0_2px_var(--qf-accent-soft)]',
            error && 'border-danger/70 focus-within:border-danger/80 focus-within:shadow-[0_0_0_2px_color-mix(in_srgb,var(--qf-danger)_18%,transparent)]',
            disabled && 'cursor-not-allowed bg-panel opacity-60',
          )}
        >
          {leading ? <span className="ml-3 flex shrink-0 items-center text-subtle [&_svg]:size-3.5">{leading}</span> : null}
          <input
            ref={ref}
            id={inputId}
            required={required}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              'min-w-0 flex-1 bg-transparent px-3 text-foreground outline-none placeholder:text-subtle disabled:cursor-not-allowed',
              leading && 'pl-2',
              trailing && 'pr-2',
              fieldSizeStyles[fieldSize],
              className,
            )}
            {...props}
          />
          {trailing ? <span className="mr-3 flex shrink-0 items-center text-subtle [&_svg]:size-3.5">{trailing}</span> : null}
        </div>
        {description ? <FieldDescription id={descriptionId}>{description}</FieldDescription> : null}
        {error ? <FieldError id={errorId}>{error}</FieldError> : null}
      </Field>
    )
  },
)
TextField.displayName = 'TextField'

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  containerClassName?: string
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ id, label, description, error, containerClassName, className, required, disabled, 'aria-describedby': ariaDescribedBy, ...props }, ref) => {
    const generatedId = React.useId()
    const textAreaId = id ?? generatedId
    const descriptionId = description ? `${textAreaId}-description` : undefined
    const errorId = error ? `${textAreaId}-error` : undefined
    const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(' ') || undefined

    return (
      <Field className={containerClassName}>
        {label ? <FieldLabel htmlFor={textAreaId} required={required}>{label}</FieldLabel> : null}
        <textarea
          ref={ref}
          id={textAreaId}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'qf-focus-ring min-h-24 w-full resize-y rounded-md border border-border bg-background px-3 py-2.5 text-[13px] leading-5 text-foreground shadow-card outline-none placeholder:text-subtle hover:border-border-strong focus:border-accent/60 focus:shadow-[0_0_0_2px_var(--qf-accent-soft)] disabled:cursor-not-allowed disabled:bg-panel disabled:opacity-60',
            error && 'border-danger/70 focus:border-danger/80',
            className,
          )}
          {...props}
        />
        {description ? <FieldDescription id={descriptionId}>{description}</FieldDescription> : null}
        {error ? <FieldError id={errorId}>{error}</FieldError> : null}
      </Field>
    )
  },
)
TextArea.displayName = 'TextArea'
