import * as React from 'react'
import {
  Bell,
  Cloud,
  FileText,
  FolderOpen,
  HeartPulse,
  Inbox,
  Lightbulb,
  NotebookPen,
  Pin,
  Plus,
  Settings,
  Star,
  Trash2,
} from 'lucide-react'

import { AssistantComposer, AssistantPanel, AssistantPrompt, AssistantReference, AssistantResponse } from '../components/assistant/assistant-panel'
import { NewNoteCard, NoteCard } from '../components/library/note-card'
import { NoteSection } from '../components/library/note-section'
import { Sidebar, SidebarFolder, SidebarItem, SidebarRecent, SidebarSection } from '../components/navigation/sidebar'
import { SearchField } from '../components/primitives/search-field'
import { WorkspaceMain, WorkspaceShell, WorkspaceToolbar } from '../components/shell/workspace-shell'

const models = [
  { id: 'fast', label: 'Fast', description: 'Quick library retrieval' },
  { id: 'reasoning', label: 'Reasoning', description: 'Planning and synthesis' },
  { id: 'private', label: 'On-device', description: 'Private local tasks' },
]

const attachments = [
  { id: 'tokyo', name: 'tokyo.jpg', type: 'image' as const },
  { id: 'itinerary', name: 'itinerary.pdf', type: 'file' as const },
]

export interface DashboardProps {
  className?: string
}

export function Dashboard({ className }: DashboardProps) {
  const [view, setView] = React.useState<'grid' | 'list' | 'columns'>('grid')
  const [model, setModel] = React.useState('reasoning')
  const [files, setFiles] = React.useState(attachments)

  const sidebar = (
    <Sidebar>
      <SidebarSection spacing="tight">
        <SidebarItem label="Pinned" icon={Pin} count={7} />
        <SidebarItem label="All Cloud" icon={Cloud} count={6} />
        <SidebarItem label="Recently Deleted" icon={Trash2} count={9} />
        <SidebarItem label="Notifications" icon={Bell} badge={6} />
        <SidebarItem label="Settings" icon={Settings} />
      </SidebarSection>

      <SidebarSection title="Folders" spacing="loose">
        <SidebarFolder label="Cloud" active />
        <SidebarFolder label="Personal" expanded />
        <SidebarItem label="Journal" icon={NotebookPen} depth={1} trailing={<Star className="size-3.5 fill-warning-solid text-warning-solid" />} />
        <SidebarItem label="Health & Fitness" icon={HeartPulse} depth={1} />
        <SidebarFolder label="Work" expanded />
        <SidebarItem label="Meeting Notes" icon={FileText} depth={1} trailing={<Star className="size-3.5 fill-warning-solid text-warning-solid" />} />
        <SidebarItem label="Project Ideas" icon={Lightbulb} depth={1} trailing={<Star className="size-3.5 fill-warning-solid text-warning-solid" />} />
        <SidebarItem label="Inbox" icon={Inbox} depth={1} />
        <SidebarFolder label="Travel" />
        <SidebarItem label="Browse All" icon={FolderOpen} />
        <SidebarItem label="New Folder" icon={Plus} />
      </SidebarSection>

      <SidebarSection title="Recents" spacing="loose">
        <SidebarRecent title="Morning Routine — Week 3" />
        <SidebarRecent title="Tokyo Trip Packing List" />
        <SidebarRecent title="Book Club — October Picks" />
        <SidebarRecent title="Sourdough Starter Notes" />
        <SidebarRecent title="Home Renovation Ideas" />
        <SidebarRecent title="Gratitude Journal · Nov" />
        <SidebarRecent title="Weekly Review Template" />
      </SidebarSection>
    </Sidebar>
  )

  const assistant = (
    <AssistantPanel
      onClear={() => undefined}
      composer={
        <AssistantComposer
          attachments={files}
          models={models}
          model={model}
          onModelChange={setModel}
          onRemoveAttachment={(id) => setFiles((current) => current.filter((file) => file.id !== id))}
          placeholder="Generate a trip plan from these files"
        />
      }
    >
      <AssistantPrompt>
        Summarise my <AssistantReference>Tokyo Trip · May</AssistantReference> note and turn it into a day-by-day itinerary. Pull in any relevant items from <AssistantReference>Grocery List</AssistantReference>. Keep the tone casual and easy to scan.
      </AssistantPrompt>
      <AssistantResponse
        title="Tokyo Trip · May 3–14 — Quick Itinerary"
        onSave={() => undefined}
        onCopy={() => undefined}
        onEdit={() => undefined}
      >
        <div>
          <h4 className="mb-1 font-semibold text-foreground">Arrival & Shinjuku Base</h4>
          <p>Land on May 3, check into Shinjuku Granbell, and decompress with a bowl at Ichiran Ramen just around the corner. First evening is for jet lag—don’t fight it.</p>
        </div>
        <p>Day 2 starts with a Tsukiji morning breakfast, then teamLab Planets in the afternoon. Pocket WiFi pickup is at the airport counter on arrival.</p>
      </AssistantResponse>
    </AssistantPanel>
  )

  return (
    <WorkspaceShell sidebar={sidebar} assistant={assistant} className={className}>
      <WorkspaceMain
        toolbar={
          <WorkspaceToolbar
            title="All Notes"
            view={view}
            onViewChange={setView}
            onShare={() => undefined}
          />
        }
        search={<SearchField intelligent placeholder="Search notes or ask your library…" shortcut="⌘K" />}
      >
        <NoteSection title="Quick Notes" marker="ring" onAdd={() => undefined}>
          <NewNoteCard />
          <NoteCard
            title="Grocery List"
            accent="warning"
            timestamp="2 minutes ago"
            body={"Pick up before Saturday’s dinner party.\n\n– Sourdough loaf (bakery)\n– Gruyère & aged cheddar\n– Heirloom tomatoes\n– Sparkling water ×4\n\nCheck pantry for olive oil and sea salt first."}
          />
          <NoteCard
            title="Book Recommendations"
            timestamp="3 hours ago"
            body={"– Atomic Habits · James Clear\n– Deep Work · Cal Newport\n– The Creative Act · Rick Rubin\n– Four Thousand Weeks\n\nAsk Maya if she’s finished Piranesi—swap copies after the weekend."}
          />
        </NoteSection>

        <NoteSection title="Personal" marker="ring" onAdd={() => undefined}>
          <NoteCard
            title="Morning Routine"
            timestamp="5 hours ago"
            body={"Current streak: 14 days in a row.\n\n– 6:00 am wake, no phone first 30 min\n– 10 min meditation\n– Journal 3 gratitudes\n– 20 min walk before coffee\n\nTweak: move stretching before journaling."}
          />
          <NoteCard
            title="Tokyo Trip · May"
            timestamp="12 hours ago"
            selected
            accent="accent"
            body={"– Flights booked: May 3–14\n– Hotel: Shinjuku Granbell ✓\n– JR Pass ordered\n– Pocket WiFi—compare prices\n\nMust-try: Ichiran Ramen, Tsukiji breakfast, teamLab Planets tickets.\n\nBudget target: ¥180,000"}
          />
          <NoteCard
            title="Home Renovation"
            timestamp="1 day ago"
            body={"Living room refresh—spring timeline.\n\nPaint shortlist: Farrow & Ball Elephant’s Breath, Dulux Warm Pewter.\n\n– Get 3 quotes by end of month\n– Order paint samples this week\n– Measure wall for gallery shelf"}
          />
        </NoteSection>

        <NoteSection title="Work" marker="ring" onAdd={() => undefined}>
          <NoteCard title="Product planning" accent="success" timestamp="2 days ago" body={"Shape the Q3 planning brief.\n\nOpen questions: onboarding, search quality, and the export workflow."} />
          <NoteCard title="Research inbox" timestamp="4 days ago" body={"Sort the latest customer interviews into themes and pull representative quotes."} />
          <NoteCard title="Library cleanup" timestamp="1 week ago" body={"Archive duplicate references and consolidate the UI pattern folders."} />
        </NoteSection>
      </WorkspaceMain>
    </WorkspaceShell>
  )
}
