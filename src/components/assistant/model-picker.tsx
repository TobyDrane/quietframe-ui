import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Check, ChevronDown, Sparkles } from 'lucide-react'

import { cn } from '../../lib/cn'

export interface ModelOption {
  id: string
  label: string
  description?: string
}

export interface ModelPickerProps {
  options: ModelOption[]
  value: string
  onValueChange?: (value: string) => void
  className?: string
}

export function ModelPicker({ options, value, onValueChange, className }: ModelPickerProps) {
  const selected = options.find((option) => option.id === value) ?? options[0]

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className={cn(
            'qf-focus-ring inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-panel px-2.5 text-[11px] font-medium text-muted shadow-card hover:bg-hover hover:text-foreground',
            className,
          )}
          aria-label="Select AI model"
        >
          <Sparkles className="size-3.5 text-warning-solid" />
          {selected?.label ?? value}
          <ChevronDown className="size-3 text-subtle" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={6}
          className="z-50 min-w-52 rounded-lg border border-border-strong bg-elevated p-1.5 shadow-menu"
        >
          <DropdownMenu.Label className="px-2 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-subtle">
            Model
          </DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={value} onValueChange={onValueChange}>
            {options.map((option) => (
              <DropdownMenu.RadioItem
                key={option.id}
                value={option.id}
                className="qf-focus-ring relative flex cursor-pointer select-none items-start gap-2 rounded-md py-2 pl-8 pr-3 text-[12px] text-muted outline-none data-[highlighted]:bg-hover data-[highlighted]:text-foreground"
              >
                <DropdownMenu.ItemIndicator className="absolute left-2.5 top-2.5 text-accent">
                  <Check className="size-3.5" />
                </DropdownMenu.ItemIndicator>
                <span>
                  <span className="block font-medium text-foreground">{option.label}</span>
                  {option.description ? <span className="mt-0.5 block text-[10px] text-subtle">{option.description}</span> : null}
                </span>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
