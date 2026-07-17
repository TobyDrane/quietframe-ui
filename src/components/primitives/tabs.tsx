import * as React from 'react'

import { cn } from '../../lib/cn'

interface TabsContextValue {
  value: string
  setValue: (value: string) => void
  baseId: string
  orientation: 'horizontal' | 'vertical'
}

const TabsContext = React.createContext<TabsContextValue | null>(null)

function useTabs() {
  const context = React.useContext(TabsContext)
  if (!context) throw new Error('Tabs components must be used inside Tabs')
  return context
}

function valueId(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  defaultValue: string
  onValueChange?: (value: string) => void
  orientation?: 'horizontal' | 'vertical'
}

export function Tabs({ value: valueProp, defaultValue, onValueChange, orientation = 'horizontal', className, ...props }: TabsProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const value = valueProp ?? internalValue
  const baseId = React.useId()
  const setValue = React.useCallback((next: string) => {
    if (valueProp === undefined) setInternalValue(next)
    onValueChange?.(next)
  }, [onValueChange, valueProp])

  return (
    <TabsContext.Provider value={{ value, setValue, baseId, orientation }}>
      <div className={cn(orientation === 'vertical' && 'flex gap-5', className)} {...props} />
    </TabsContext.Provider>
  )
}

export const TabsList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, onKeyDown, ...props }, ref) => {
    const { orientation } = useTabs()
    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented) return
      const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'))
      const currentIndex = tabs.indexOf(document.activeElement as HTMLButtonElement)
      if (currentIndex < 0) return
      const previousKey = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'
      const nextKey = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
      let nextIndex: number | undefined
      if (event.key === previousKey) nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
      if (event.key === nextKey) nextIndex = (currentIndex + 1) % tabs.length
      if (event.key === 'Home') nextIndex = 0
      if (event.key === 'End') nextIndex = tabs.length - 1
      if (nextIndex !== undefined) {
        event.preventDefault()
        tabs[nextIndex]?.focus()
        tabs[nextIndex]?.click()
      }
    }

    return (
      <div
        ref={ref}
        role="tablist"
        aria-orientation={orientation}
        className={cn(
          'flex gap-1 rounded-lg border border-border bg-panel p-1',
          orientation === 'vertical' ? 'w-44 shrink-0 flex-col' : 'w-fit items-center',
          className,
        )}
        onKeyDown={handleKeyDown}
        {...props}
      />
    )
  },
)
TabsList.displayName = 'TabsList'

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, className, onClick, ...props }, ref) => {
    const { value: activeValue, setValue, baseId } = useTabs()
    const active = activeValue === value
    const id = valueId(value)
    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        id={`${baseId}-tab-${id}`}
        aria-controls={`${baseId}-panel-${id}`}
        aria-selected={active}
        tabIndex={active ? 0 : -1}
        className={cn('qf-focus-ring h-8 rounded-md px-3 text-[11px] font-medium text-muted transition-colors hover:text-foreground', active && 'bg-background text-foreground shadow-card', className)}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) setValue(value)
        }}
        {...props}
      />
    )
  },
)
TabsTrigger.displayName = 'TabsTrigger'

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, className, ...props }, ref) => {
    const { value: activeValue, baseId } = useTabs()
    const id = valueId(value)
    if (activeValue !== value) return null
    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${baseId}-panel-${id}`}
        aria-labelledby={`${baseId}-tab-${id}`}
        tabIndex={0}
        className={cn('qf-focus-ring mt-3 outline-none', className)}
        {...props}
      />
    )
  },
)
TabsContent.displayName = 'TabsContent'
