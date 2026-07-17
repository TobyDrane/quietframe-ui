import * as React from 'react'
import { Minus, Plus } from 'lucide-react'

import { Field, FieldDescription, FieldLabel } from './field'
import { IconButton } from './icon-button'

export interface NumberStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  onValueChange?: (value: number) => void
  label?: React.ReactNode
  description?: React.ReactNode
  disabled?: boolean
}

export function NumberStepper({
  value: valueProp,
  defaultValue = 0,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  step = 1,
  onValueChange,
  label,
  description,
  disabled,
  className,
  ...props
}: NumberStepperProps) {
  const id = React.useId()
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const value = valueProp ?? internalValue

  const commit = (nextValue: number) => {
    const next = Math.min(max, Math.max(min, nextValue))
    if (valueProp === undefined) setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <Field className={className} {...props}>
      {label ? <FieldLabel htmlFor={id}>{label}</FieldLabel> : null}
      <div className="inline-flex h-9 items-center rounded-md border border-border bg-background p-0.5 shadow-card">
        <IconButton label="Decrease value" tooltip={false} size="icon-sm" className="size-7" disabled={disabled || value <= min} onClick={() => commit(value - step)}>
          <Minus className="size-3.5" />
        </IconButton>
        <input
          id={id}
          type="number"
          value={value}
          min={Number.isFinite(min) ? min : undefined}
          max={Number.isFinite(max) ? max : undefined}
          step={step}
          disabled={disabled}
          aria-label={label ? undefined : 'Value'}
          onChange={(event) => commit(Number(event.target.value))}
          className="h-7 w-14 appearance-none bg-transparent text-center text-[12px] font-medium tabular-nums text-foreground outline-none disabled:cursor-not-allowed"
        />
        <IconButton label="Increase value" tooltip={false} size="icon-sm" className="size-7" disabled={disabled || value >= max} onClick={() => commit(value + step)}>
          <Plus className="size-3.5" />
        </IconButton>
      </div>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
    </Field>
  )
}
