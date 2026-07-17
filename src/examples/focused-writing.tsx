import * as React from 'react'
import {
  Archive,
  FileCheck2,
  FileText,
  FolderOpen,
  History,
  Lightbulb,
  NotebookPen,
  Pin,
  Share2,
  Sparkles,
} from 'lucide-react'

import {
  AssistantComposer,
  AssistantPanel,
  AssistantPrompt,
  AssistantReference,
  AssistantResponse,
  AttachmentChip,
  Badge,
  Button,
  SearchField,
  Sidebar,
  SidebarFolder,
  SidebarItem,
  SidebarRecent,
  SidebarSection,
  WorkspaceMain,
  WorkspaceShell,
  WorkspaceToolbar,
} from '../index'

const models = [
  { id: 'fast', label: 'Fast', description: 'Tight edits and rewrites' },
  { id: 'reasoning', label: 'Reasoning', description: 'Structure and argument' },
]

export interface FocusedWritingProps {
  className?: string
}

export function FocusedWriting({ className }: FocusedWritingProps) {
  const [model, setModel] = React.useState('reasoning')

  const sidebar = (
    <Sidebar aria-label="Writing workspace navigation">
      <SidebarSection spacing="tight">
        <SidebarItem label="Pinned" icon={Pin} count={4} />
        <SidebarItem label="Drafts" icon={NotebookPen} count={8} active />
        <SidebarItem label="In review" icon={FileCheck2} count={2} />
        <SidebarItem label="Archive" icon={Archive} />
      </SidebarSection>
      <SidebarSection title="Launch narrative" spacing="loose">
        <SidebarFolder label="Launch narrative" expanded active />
        <SidebarItem label="Product brief" icon={FileText} depth={1} />
        <SidebarItem label="Audience notes" icon={Lightbulb} depth={1} />
        <SidebarItem label="Review history" icon={History} depth={1} />
        <SidebarFolder label="Website copy" />
        <SidebarFolder label="Press materials" />
        <SidebarItem label="Browse projects" icon={FolderOpen} />
      </SidebarSection>
      <SidebarSection title="Recent drafts" spacing="loose">
        <SidebarRecent title="Launch brief · v4" />
        <SidebarRecent title="Homepage narrative" />
        <SidebarRecent title="Founder announcement" />
        <SidebarRecent title="Customer proof points" />
      </SidebarSection>
    </Sidebar>
  )

  const assistant = (
    <AssistantPanel
      title="Writing assistant"
      onClear={() => undefined}
      composer={
        <AssistantComposer
          model={model}
          models={models}
          onModelChange={setModel}
          placeholder="Ask for an edit, rewrite or critique"
        />
      }
    >
      <AssistantPrompt>
        Tighten the selected paragraph in <AssistantReference>Launch brief · v4</AssistantReference>. Preserve the confident tone, but make the customer benefit concrete and remove the repeated setup language.
      </AssistantPrompt>
      <AssistantResponse label="Suggested rewrite" onCopy={() => undefined} onEdit={() => undefined}>
        <div className="rounded-lg border border-accent/25 bg-accent-soft/35 p-3.5 text-foreground">
          Quietframe turns scattered notes, interviews and decisions into a workspace your team can act on immediately. Start with the material you already have; the structure emerges as you work.
        </div>
        <p>This removes the second setup reference and leads with the transformation from scattered context to action.</p>
        <Button size="sm" variant="accent"><Sparkles className="size-3.5" /> Apply rewrite</Button>
      </AssistantResponse>
    </AssistantPanel>
  )

  return (
    <WorkspaceShell sidebar={sidebar} assistant={assistant} className={className}>
      <WorkspaceMain
        toolbar={
          <WorkspaceToolbar
            title="Launch brief · v4"
            view="columns"
            trailing={<Badge className="ml-2" tone="warning">Editing</Badge>}
          />
        }
        search={<SearchField placeholder="Find in document…" shortcut="⌘F" />}
        contentClassName="mx-auto w-full max-w-[760px] px-6 pb-16 pt-6"
      >
        <article className="rounded-xl border border-border bg-card px-8 py-9 shadow-card sm:px-12 sm:py-11">
          <div className="flex flex-wrap items-center gap-2 border-b border-border pb-5">
            <Badge tone="accent">Launch narrative</Badge>
            <Badge>Draft 4</Badge>
            <span className="ml-auto text-[10px] text-subtle">Edited 8 minutes ago</span>
          </div>

          <h2 className="mt-8 text-3xl font-semibold tracking-[-0.045em]">A calmer way to turn context into action</h2>
          <p className="mt-4 text-[14px] leading-7 text-muted">
            Knowledge work rarely begins with a blank page. It begins with fragments: meeting notes, customer conversations, screenshots, half-made decisions and the useful link someone shared last Tuesday.
          </p>

          <h3 className="mt-8 text-[15px] font-semibold tracking-[-0.02em]">Start with what your team already knows</h3>
          <p className="mt-3 text-[14px] leading-7 text-muted">
            Quietframe brings those fragments into one focused workspace. Search stays close to the source, related notes retain their shape, and the assistant works beside the material instead of hiding it behind a separate chat.
          </p>

          <div className="my-6 rounded-lg border border-accent/45 bg-accent-soft/30 px-4 py-3 shadow-[0_0_0_2px_var(--qf-accent-soft)]">
            <p className="text-[14px] leading-7 text-foreground">
              Quietframe turns scattered notes, interviews and decisions into a workspace your team can act on immediately. Start with the material you already have; the structure emerges as you work.
            </p>
          </div>

          <h3 className="mt-8 text-[15px] font-semibold tracking-[-0.02em]">Designed for the moment after capture</h3>
          <p className="mt-3 text-[14px] leading-7 text-muted">
            Capture is only useful when it changes what happens next. Quietframe helps teams identify the signal, shape a decision and return the result to the shared library without breaking their flow.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-2 border-t border-border pt-5">
            <AttachmentChip name="positioning-notes.md" />
            <AttachmentChip name="customer-quotes.pdf" />
            <span className="flex-1" />
            <Button size="sm" variant="outline"><Share2 className="size-3.5" /> Share draft</Button>
            <Button size="sm" variant="primary">Request review</Button>
          </div>
        </article>
      </WorkspaceMain>
    </WorkspaceShell>
  )
}
