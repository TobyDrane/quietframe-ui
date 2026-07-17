import * as React from 'react'
import * as ScrollArea from '@radix-ui/react-scroll-area'
import { ArrowUp, Copy, FilePlus2, PanelRight, Paperclip, Pencil, Trash2 } from 'lucide-react'

import { cn } from '../../lib/cn'
import { AttachmentChip } from '../primitives/attachment-chip'
import { Button } from '../primitives/button'
import { IconButton } from '../primitives/icon-button'
import { ModelPicker, type ModelOption } from './model-picker'

export interface AssistantPanelProps extends React.HTMLAttributes<AsideElement> {
  title?: string
  onClear?: () => void
  composer?: React.ReactNode
}

type AsideElement = HTMLElement

export function AssistantPanel({
  title = 'Assistant',
  onClear,
  composer,
  children,
  className,
  'aria-label': ariaLabel,
  ...props
}: AssistantPanelProps) {
  return (
    <aside
      className={cn(
        'qf-assistant-pane flex min-h-0 flex-col border-l border-border bg-background text-foreground',
        className,
      )}
      aria-label={ariaLabel ?? title}
      {...props}
    >
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-3">
        <PanelRight className="size-4 text-muted" />
        <h2 className="flex-1 text-[12px] font-medium text-muted">{title}</h2>
        {onClear ? (
          <Button variant="ghost" size="sm" onClick={onClear} className="text-subtle">
            <Trash2 className="size-3.5" />
            Clear
          </Button>
        ) : null}
      </header>
      <ScrollArea.Root className="min-h-0 flex-1 overflow-hidden">
        <ScrollArea.Viewport className="qf-scrollbar h-full w-full">
          <div className="min-h-full px-3.5 py-4">{children}</div>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" className="flex w-2.5 touch-none p-0.5">
          <ScrollArea.Thumb className="relative flex-1 rounded-full bg-border-strong" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
      {composer}
    </aside>
  )
}

export interface AssistantPromptProps extends React.HTMLAttributes<HTMLDivElement> {}

export function AssistantPrompt({ className, ...props }: AssistantPromptProps) {
  return (
    <div
      className={cn('rounded-lg border border-border bg-card px-3.5 py-3 text-[12px] leading-[1.55] text-foreground shadow-card', className)}
      {...props}
    />
  )
}

export interface AssistantReferenceProps extends React.HTMLAttributes<HTMLSpanElement> {}

export function AssistantReference({ className, ...props }: AssistantReferenceProps) {
  return <span className={cn('font-medium text-accent underline decoration-accent/35 underline-offset-2', className)} {...props} />
}

export interface AssistantResponseProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  label?: string
  onSave?: () => void
  onCopy?: () => void
  onEdit?: () => void
}

export function AssistantResponse({
  title,
  label = 'Answer',
  onSave,
  onCopy,
  onEdit,
  children,
  className,
  ...props
}: AssistantResponseProps) {
  return (
    <section className={cn('mt-4', className)} {...props}>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-medium text-subtle">{label}</span>
        {onEdit ? (
          <IconButton label="Edit response" tooltip={false} size="icon-sm" className="size-6" onClick={onEdit}>
            <Pencil className="size-3" />
          </IconButton>
        ) : null}
      </div>
      {title ? <h3 className="mb-3 text-[12px] font-semibold tracking-[-0.01em]">{title}</h3> : null}
      <div className="space-y-3 text-[12px] leading-[1.6] text-muted">{children}</div>
      {onSave || onCopy ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {onSave ? (
            <Button size="sm" variant="secondary" onClick={onSave}>
              <FilePlus2 className="size-3.5" />
              Save as note
            </Button>
          ) : null}
          {onCopy ? (
            <Button size="sm" variant="secondary" onClick={onCopy}>
              <Copy className="size-3.5" />
              Copy
            </Button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

export interface ComposerAttachment {
  id: string
  name: string
  type?: 'image' | 'file'
}

export interface AssistantComposerProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onSubmit'> {
  attachments?: ComposerAttachment[]
  models?: ModelOption[]
  model?: string
  onModelChange?: (model: string) => void
  onRemoveAttachment?: (id: string) => void
  onAttach?: () => void
  onSubmit?: () => void
}

const defaultModels: ModelOption[] = [
  { id: 'fast', label: 'Fast', description: 'Quick edits and retrieval' },
  { id: 'reasoning', label: 'Reasoning', description: 'Complex synthesis and planning' },
]

export const AssistantComposer = React.forwardRef<HTMLTextAreaElement, AssistantComposerProps>(
  (
    {
      attachments = [],
      models = defaultModels,
      model = models[0]?.id ?? '',
      onModelChange,
      onRemoveAttachment,
      onAttach,
      onSubmit,
      className,
      placeholder = 'Ask about your library…',
      ...props
    },
    ref,
  ) => (
    <div className={cn('shrink-0 border-t border-border bg-background p-3', className)}>
      <div className="rounded-lg border border-border bg-card p-2.5 shadow-card focus-within:border-accent/50 focus-within:shadow-[0_0_0_2px_var(--qf-accent-soft)]">
        {attachments.length ? (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {attachments.map((attachment) => (
              <AttachmentChip
                key={attachment.id}
                name={attachment.name}
                type={attachment.type}
                onRemove={onRemoveAttachment ? () => onRemoveAttachment(attachment.id) : undefined}
              />
            ))}
          </div>
        ) : null}
        <textarea
          ref={ref}
          rows={2}
          placeholder={placeholder}
          className="block min-h-14 w-full resize-none bg-transparent px-1 text-[12px] leading-[1.5] text-foreground outline-none placeholder:text-subtle"
          {...props}
        />
        <div className="mt-2 flex items-center gap-2">
          <IconButton label="Attach files" tooltip={false} size="icon-sm" className="size-7" onClick={onAttach}>
            <Paperclip className="size-3.5" />
          </IconButton>
          <ModelPicker options={models} value={model} onValueChange={onModelChange} />
          <span className="flex-1" />
          <Button variant="accent" size="icon-sm" aria-label="Send message" className="rounded-full" onClick={onSubmit}>
            <ArrowUp className="size-3.5" />
          </Button>
        </div>
      </div>
    </div>
  ),
)
AssistantComposer.displayName = 'AssistantComposer'
