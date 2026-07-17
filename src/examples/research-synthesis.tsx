import * as React from 'react'
import {
  BookOpen,
  FileSearch,
  FolderSearch,
  Highlighter,
  Library,
  MessageSquareText,
  Quote,
  SearchCheck,
  Shapes,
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
  { id: 'fast', label: 'Fast', description: 'Find quotes and references' },
  { id: 'reasoning', label: 'Reasoning', description: 'Cross-source synthesis' },
]

const sourceFiles = [
  { id: 'alpha', name: 'alpha-transcript.md', type: 'file' as const },
  { id: 'beta', name: 'beta-transcript.md', type: 'file' as const },
  { id: 'journey', name: 'journey-map.png', type: 'image' as const },
]

export interface ResearchSynthesisProps {
  className?: string
}

export function ResearchSynthesis({ className }: ResearchSynthesisProps) {
  const [view, setView] = React.useState<'grid' | 'list' | 'columns'>('grid')
  const [model, setModel] = React.useState('reasoning')
  const [attachments, setAttachments] = React.useState(sourceFiles)

  const sidebar = (
    <Sidebar aria-label="Research navigation">
      <SidebarSection spacing="tight">
        <SidebarItem label="Research home" icon={Library} />
        <SidebarItem label="Interviews" icon={MessageSquareText} count={12} active />
        <SidebarItem label="Sources" icon={BookOpen} count={27} />
        <SidebarItem label="Highlights" icon={Highlighter} count={41} />
        <SidebarItem label="Findings" icon={SearchCheck} count={6} />
      </SidebarSection>
      <SidebarSection title="Studies" spacing="loose">
        <SidebarFolder label="Onboarding" expanded active />
        <SidebarItem label="Activation interviews" icon={MessageSquareText} depth={1} />
        <SidebarItem label="Journey mapping" icon={Shapes} depth={1} />
        <SidebarFolder label="Search quality" />
        <SidebarFolder label="Mobile capture" />
        <SidebarItem label="Browse all studies" icon={FolderSearch} />
      </SidebarSection>
      <SidebarSection title="Recent sources" spacing="loose">
        <SidebarRecent title="Interview 12 · Priya" />
        <SidebarRecent title="Interview 11 · Marcus" />
        <SidebarRecent title="Activation funnel notes" />
        <SidebarRecent title="Onboarding journey map" />
      </SidebarSection>
    </Sidebar>
  )

  const assistant = (
    <AssistantPanel
      title="Research assistant"
      onClear={() => undefined}
      composer={
        <AssistantComposer
          attachments={attachments}
          model={model}
          models={models}
          onModelChange={setModel}
          onRemoveAttachment={(id) => setAttachments((current) => current.filter((item) => item.id !== id))}
          placeholder="Ask across these research sources"
        />
      }
    >
      <AssistantPrompt>
        Compare <AssistantReference>Interview 12 · Priya</AssistantReference> with <AssistantReference>Interview 11 · Marcus</AssistantReference>. What is the strongest shared signal about first-session activation?
      </AssistantPrompt>
      <AssistantResponse title="Shared signal · confidence before configuration" onSave={() => undefined} onCopy={() => undefined} onEdit={() => undefined}>
        <p>Both participants understood the product’s value quickly, but hesitated when asked to configure a workspace before seeing a useful result.</p>
        <div>
          <h4 className="mb-1 font-semibold text-foreground">Design implication</h4>
          <p>Generate one useful artefact from sample content first, then introduce workspace setup as a way to preserve and extend it.</p>
        </div>
        <div className="rounded-md border border-border bg-card p-3 text-foreground">
          <Quote className="mb-2 size-3.5 text-accent" />
          “I wanted to see what good looked like before choosing all those settings.”
        </div>
      </AssistantResponse>
    </AssistantPanel>
  )

  return (
    <WorkspaceShell sidebar={sidebar} assistant={assistant} className={className}>
      <WorkspaceMain
        toolbar={<WorkspaceToolbar title="Onboarding research" view={view} onViewChange={setView} onShare={() => undefined} />}
        search={<SearchField intelligent placeholder="Search interviews, themes or ask a question…" shortcut="⌘K" />}
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 shadow-card">
          <FileSearch className="size-4 text-accent" />
          <span className="mr-auto text-[12px] font-medium">Activation interviews</span>
          <Badge>12 interviews</Badge>
          <Badge tone="accent">41 highlights</Badge>
          <Badge tone="success">6 findings</Badge>
        </div>

        <NoteSection title="Emerging themes" marker="accent" onAdd={() => undefined}>
          <NoteCard selected accent="accent" title="Value before setup" timestamp="8 supporting quotes" body={'Participants want one useful output before committing to workspace configuration.\n\nConfidence rises after the first generated artefact.'} />
          <NoteCard accent="warning" title="Import anxiety" timestamp="5 supporting quotes" body={'People worry that connecting existing tools will create duplicates or expose unfinished work.'} />
          <NoteCard accent="success" title="Templates create momentum" timestamp="7 supporting quotes" body={'A relevant starting structure reduces blank-page anxiety and clarifies the expected workflow.'} />
        </NoteSection>

        <NoteSection title="Source interviews" marker="ring">
          <NoteCard title="Interview 12 · Priya" timestamp="Today · 38 min" body={'Product lead at a 60-person startup.\n\nStrong signal: wanted to preview the outcome before inviting her team.'} />
          <NoteCard title="Interview 11 · Marcus" timestamp="Yesterday · 44 min" body={'Independent consultant.\n\nStrong signal: skipped configuration and returned after watching the sample workflow.'} />
          <NoteCard title="Interview 09 · Hana" timestamp="Monday · 31 min" body={'Operations manager.\n\nStrong signal: templates made the product feel opinionated in a useful way.'} />
        </NoteSection>
      </WorkspaceMain>
    </WorkspaceShell>
  )
}
