import * as React from 'react'
import {
  Archive,
  BellRing,
  Bookmark,
  CheckCircle2,
  Clock3,
  Inbox,
  MessageSquareReply,
  Pin,
  Settings,
} from 'lucide-react'

import {
  AssistantComposer,
  AssistantPanel,
  AssistantPrompt,
  AssistantReference,
  AssistantResponse,
  Badge,
  NoteCard,
  NoteSection,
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
  { id: 'fast', label: 'Fast', description: 'Quick sorting and retrieval' },
  { id: 'reasoning', label: 'Reasoning', description: 'Prioritisation and drafting' },
]

export interface InboxTriageProps {
  className?: string
}

export function InboxTriage({ className }: InboxTriageProps) {
  const [view, setView] = React.useState<'grid' | 'list' | 'columns'>('grid')
  const [model, setModel] = React.useState('reasoning')

  const sidebar = (
    <Sidebar aria-label="Inbox navigation">
      <SidebarSection spacing="tight">
        <SidebarItem label="Inbox" icon={Inbox} badge={7} active />
        <SidebarItem label="Pinned" icon={Pin} count={3} />
        <SidebarItem label="Snoozed" icon={Clock3} count={5} />
        <SidebarItem label="Archived" icon={Archive} />
        <SidebarItem label="Settings" icon={Settings} />
      </SidebarSection>
      <SidebarSection title="Queues" spacing="loose">
        <SidebarFolder label="Needs reply" expanded />
        <SidebarItem label="Today" icon={MessageSquareReply} count={3} depth={1} />
        <SidebarItem label="This week" icon={BellRing} count={4} depth={1} />
        <SidebarFolder label="Review" />
        <SidebarItem label="Someday" icon={Bookmark} />
      </SidebarSection>
      <SidebarSection title="Recently handled" spacing="loose">
        <SidebarRecent title="Vendor security review" />
        <SidebarRecent title="Quarterly planning invite" />
        <SidebarRecent title="Research participant follow-up" />
        <SidebarRecent title="Workspace access request" />
      </SidebarSection>
    </Sidebar>
  )

  const assistant = (
    <AssistantPanel
      title="Triage assistant"
      onClear={() => undefined}
      composer={
        <AssistantComposer
          model={model}
          models={models}
          onModelChange={setModel}
          placeholder="Ask for a reply or reprioritise the queue"
        />
      }
    >
      <AssistantPrompt>
        Triage today’s inbox. Start with <AssistantReference>Contract renewal</AssistantReference> and <AssistantReference>Design review feedback</AssistantReference>. Tell me what needs a reply before noon.
      </AssistantPrompt>
      <AssistantResponse title="Three actions before noon" onSave={() => undefined} onCopy={() => undefined}>
        <div>
          <h4 className="mb-1 font-semibold text-foreground">1. Contract renewal</h4>
          <p>Reply first. Legal needs your confirmation on the liability cap before the 11:00 call.</p>
        </div>
        <div>
          <h4 className="mb-1 font-semibold text-foreground">2. Design review</h4>
          <p>Acknowledge the accessibility feedback and assign the two blocking changes.</p>
        </div>
        <p>The customer introduction can wait until this afternoon; the requested dates are next week.</p>
      </AssistantResponse>
    </AssistantPanel>
  )

  return (
    <WorkspaceShell sidebar={sidebar} assistant={assistant} className={className}>
      <WorkspaceMain
        toolbar={<WorkspaceToolbar title="Inbox" view={view} onViewChange={setView} />}
        search={<SearchField intelligent placeholder="Search or triage your inbox…" shortcut="⌘K" />}
      >
        <div className="grid gap-2 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-3 shadow-card">
            <p className="text-[10px] font-medium text-subtle">Open</p>
            <p className="mt-1 text-lg font-semibold tracking-[-0.03em]">7</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 shadow-card">
            <p className="text-[10px] font-medium text-subtle">Needs reply</p>
            <p className="mt-1 text-lg font-semibold tracking-[-0.03em] text-danger">3</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 shadow-card">
            <p className="text-[10px] font-medium text-subtle">Handled today</p>
            <div className="mt-1 flex items-center gap-2">
              <p className="text-lg font-semibold tracking-[-0.03em]">12</p>
              <Badge tone="success"><CheckCircle2 className="size-3" /> On track</Badge>
            </div>
          </div>
        </div>

        <NoteSection title="Needs attention" marker="accent" onAdd={() => undefined}>
          <NoteCard selected accent="danger" title="Contract renewal" timestamp="18 minutes ago" body={'Legal · Acme renewal\n\nCan you confirm the liability cap before our 11:00 call? The redline is attached.'} />
          <NoteCard accent="warning" title="Design review feedback" timestamp="42 minutes ago" body={'Two blocking comments remain:\n\n– Contrast in empty states\n– Keyboard order in the command menu'} />
          <NoteCard accent="accent" title="Customer introduction" timestamp="1 hour ago" body={'Maya introduced us to the Northstar team. They would like to meet next Tuesday or Wednesday.'} />
        </NoteSection>

        <NoteSection title="Can wait" marker="ring">
          <NoteCard title="Team offsite options" timestamp="Yesterday" body="Three venue options for September, with provisional pricing and travel notes." />
          <NoteCard title="Reading list suggestions" timestamp="Yesterday" body="Four new product strategy essays shared by the design team." />
          <NoteCard title="Workspace access" timestamp="2 days ago" body="A non-urgent request for archive access from the operations team." />
        </NoteSection>
      </WorkspaceMain>
    </WorkspaceShell>
  )
}
