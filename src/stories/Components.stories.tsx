import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import {
  ArrowRight,
  Archive,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Download,
  FileText,
  FolderInput,
  Grid2X2,
  Inbox,
  Layers3,
  Mail,
  MoreHorizontal,
  NotebookPen,
  PanelTop,
  Pin,
  Plus,
  Settings,
  Sparkles,
  Star,
  Trash2,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AssistantComposer,
  AssistantPanel,
  AssistantPrompt,
  AssistantReference,
  AssistantResponse,
  AttachmentChip,
  Avatar,
  AvatarGroup,
  Badge,
  BreadcrumbCurrent,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  EmptyState,
  Eyebrow,
  Heading,
  IconButton,
  InlineCode,
  KeyboardKey,
  ModelPicker,
  NewNoteCard,
  NoteCard,
  NoteSection,
  NumberStepper,
  Pagination,
  Pill,
  PillButton,
  PillGroup,
  Progress,
  RadioGroup,
  RadioItem,
  SearchField,
  SelectField,
  Separator,
  Sidebar,
  SidebarFolder,
  SidebarItem,
  SidebarRecent,
  SidebarSection,
  Skeleton,
  Stepper,
  StepperItem,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  TextArea,
  TextField,
  Toast,
  WindowControls,
  WorkspaceToolbar,
} from '../index'

const meta = {
  title: 'Components',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const models = [
  { id: 'fast', label: 'Fast', description: 'Quick retrieval and edits' },
  { id: 'reasoning', label: 'Reasoning', description: 'Planning and synthesis' },
]

function CatalogueSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="border-t border-border pt-8">
      <div className="mb-5 max-w-2xl">
        <h2 className="text-[15px] font-semibold tracking-[-0.02em]">{title}</h2>
        <p className="mt-1 text-[12px] leading-5 text-muted">{description}</p>
      </div>
      {children}
    </section>
  )
}

function ComponentCatalogue() {
  const [model, setModel] = React.useState('reasoning')
  const [attachments, setAttachments] = React.useState([
    { id: 'image', name: 'brand-mark.png', type: 'image' as const },
    { id: 'file', name: 'project-brief.pdf', type: 'file' as const },
  ])
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true)
  const [compactDensity, setCompactDensity] = React.useState(false)
  const [page, setPage] = React.useState(3)

  return (
    <main className="min-h-screen bg-canvas px-6 py-10 text-foreground lg:px-10 lg:py-14">
      <div className="mx-auto max-w-[1380px]">
        <header className="flex flex-col gap-5 pb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">Quietframe UI</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.045em]">Components</h1>
            <p className="mt-2 max-w-xl text-[13px] leading-5 text-muted">
              Every reusable building block used across the generic example workflows, shown together in one catalogue.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-border bg-panel px-4 py-3 shadow-card">
            <WindowControls />
            <span className="h-4 w-px bg-border" />
            <Badge tone="success"><CheckCircle2 className="size-3" /> Ready</Badge>
          </div>
        </header>

        <CatalogueSection title="Actions, status & inputs" description="Compact controls keep the interface calm while preserving clear hierarchy and interaction states.">
          <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-card">
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">Buttons</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button variant="primary">Primary <ArrowRight /></Button>
                  <Button variant="accent"><Sparkles /> Ask assistant</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Delete</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </div>
              <div className="grid gap-5 border-t border-border pt-5 md:grid-cols-2">
                <div>
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">Icon actions</p>
                  <div className="flex items-center gap-2">
                    <IconButton label="Create item"><Plus /></IconButton>
                    <IconButton label="Browse resources"><BookOpen /></IconButton>
                    <IconButton label="Grid view"><Grid2X2 /></IconButton>
                    <IconButton label="More actions"><MoreHorizontal /></IconButton>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">Model</p>
                  <ModelPicker options={models} value={model} onValueChange={setModel} />
                </div>
              </div>
            </div>

            <div className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-card">
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">Status</p>
                <div className="flex flex-wrap gap-2">
                  <Badge>Neutral</Badge>
                  <Badge tone="accent">Assistant</Badge>
                  <Badge tone="warning">Needs review</Badge>
                  <Badge tone="success">Synced</Badge>
                  <Badge tone="danger">6</Badge>
                </div>
              </div>
              <div className="border-t border-border pt-5">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">Attachments</p>
                <div className="flex flex-wrap gap-2">
                  <AttachmentChip name="brand-mark.png" type="image" onRemove={() => undefined} />
                  <AttachmentChip name="project-brief.pdf" onRemove={() => undefined} />
                  <AttachmentChip name="requirements.md" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 grid gap-4 rounded-xl border border-border bg-card p-6 shadow-card md:grid-cols-2">
            <SearchField placeholder="Search your workspace…" shortcut="⌘K" />
            <SearchField intelligent placeholder="Search or ask a question…" shortcut="⌘K" />
          </div>
        </CatalogueSection>

        <CatalogueSection title="Typography" description="A small semantic type system covers display copy, product headings, body text, labels, code and keyboard affordances.">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Card>
              <CardContent className="space-y-6 pt-6">
                <div>
                  <Eyebrow>Display</Eyebrow>
                  <Heading as="h3" size="display" className="mt-2">Quiet clarity.</Heading>
                </div>
                <Separator />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-3">
                    <Heading as="h3" size="xl">Heading XL</Heading>
                    <Heading as="h4" size="lg">Heading large</Heading>
                    <Heading as="h5" size="md">Heading medium</Heading>
                    <Heading as="h6" size="sm">Heading small</Heading>
                  </div>
                  <div className="space-y-3">
                    <Text size="lg">Large body text for high-emphasis introductions.</Text>
                    <Text size="md" tone="muted">Default reading text balances density and comfort.</Text>
                    <Text size="sm" tone="subtle">Secondary descriptions stay present without competing.</Text>
                    <Text size="xs" tone="accent" weight="semibold">ACCENT LABEL</Text>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Inline conventions</CardTitle>
                <CardDescription>Technical and shortcut treatments share the same quiet surface language.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <Text tone="muted">Import <InlineCode>{'Button'}</InlineCode> from <InlineCode>@quietframe/ui</InlineCode>.</Text>
                <div className="flex flex-wrap items-center gap-2">
                  <KeyboardKey>⌘</KeyboardKey><KeyboardKey>K</KeyboardKey>
                  <Text as="span" size="xs" tone="subtle">opens global search</Text>
                </div>
                <div className="space-y-2 border-t border-border pt-4">
                  <Text tone="success" weight="medium">Success text</Text>
                  <Text tone="danger" weight="medium">Destructive text</Text>
                  <Text tone="accent" weight="medium">Linked or intelligent text</Text>
                </div>
              </CardContent>
            </Card>
          </div>
        </CatalogueSection>

        <CatalogueSection title="Forms & selection" description="Field anatomy, validation and selection controls share labels, descriptions, focus treatment and disabled states.">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Text fields</CardTitle>
                <CardDescription>Labels, helper copy, icons, validation and multiline input.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <TextField label="Email address" type="email" leading={<Mail />} placeholder="you@example.com" description="Used for account notifications." />
                <TextField label="Workspace slug" defaultValue="quietframe-design" trailing={<KeyboardKey>⌘K</KeyboardKey>} />
                <TextField label="Project name" defaultValue="Website redesign" error="A project with this name already exists." />
                <SelectField label="Default view" defaultValue="grid" description="Applied when the workspace opens.">
                  <option value="grid">Grid</option>
                  <option value="list">List</option>
                  <option value="columns">Columns</option>
                </SelectField>
                <TextArea containerClassName="sm:col-span-2" label="Description" placeholder="Describe what this workspace is for…" description="Markdown is supported." defaultValue="A shared place for project briefs, customer feedback, and delivery decisions." />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Choice controls</CardTitle>
                <CardDescription>Binary, exclusive and quantitative selection patterns.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Checkbox defaultChecked label="Email summaries" description="Send a concise daily digest." />
                  <Checkbox label="Product updates" description="Occasional release notes." />
                </div>
                <Separator />
                <RadioGroup label="Workspace visibility" description="Choose who can discover this workspace." orientation="horizontal">
                  <RadioItem name="visibility" value="private" label="Private" defaultChecked />
                  <RadioItem name="visibility" value="team" label="Team" />
                  <RadioItem name="visibility" value="public" label="Public" />
                </RadioGroup>
                <Separator />
                <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} label="Assistant notifications" description="Notify me when a long-running synthesis is ready." />
                <div className="flex flex-wrap items-end gap-6">
                  <NumberStepper label="Seats" defaultValue={4} min={1} max={20} description="Team members" />
                  <NumberStepper label="Reminder" defaultValue={15} min={5} max={60} step={5} description="Minutes before" />
                </div>
              </CardContent>
            </Card>
          </div>
        </CatalogueSection>

        <CatalogueSection title="Modals & nested menus" description="Portalled overlays preserve focus, keyboard navigation and theme context while keeping complex actions out of the main canvas.">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Modal dialog</CardTitle>
                <CardDescription>Focus-trapped, dismissible and sized for confirmation or structured input.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border border-dashed border-border-strong bg-panel/50 p-6 text-center">
                  <PanelTop className="mx-auto size-5 text-subtle" />
                  <Text className="mt-3" weight="medium">Create a workspace</Text>
                  <Text className="mt-1" size="xs" tone="subtle">Open the live modal to inspect its form, actions and focus behavior.</Text>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="mt-4" variant="primary">Open modal</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create workspace</DialogTitle>
                        <DialogDescription>Set up a focused place for related notes, sources and decisions.</DialogDescription>
                      </DialogHeader>
                      <DialogBody className="space-y-4">
                        <TextField autoFocus label="Workspace name" placeholder="e.g. Product launch" required />
                        <SelectField label="Template" defaultValue="research">
                          <option value="research">Research project</option>
                          <option value="planning">Planning workspace</option>
                          <option value="blank">Blank workspace</option>
                        </SelectField>
                        <Checkbox defaultChecked label="Invite collaborators after creation" />
                      </DialogBody>
                      <DialogFooter>
                        <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
                        <DialogClose asChild><Button variant="accent">Create workspace</Button></DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dropdown menus</CardTitle>
                <CardDescription>Standard actions, checkable state, shortcuts and deeply nested destinations.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center gap-3 rounded-lg border border-dashed border-border-strong bg-panel/50 p-6">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline">Workspace actions <ChevronDown className="size-3.5" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      <DropdownMenuLabel>Workspace</DropdownMenuLabel>
                      <DropdownMenuItem><Plus className="size-3.5" /> New note <DropdownMenuShortcut>⌘N</DropdownMenuShortcut></DropdownMenuItem>
                      <DropdownMenuItem><UserPlus className="size-3.5" /> Invite people</DropdownMenuItem>
                      <DropdownMenuItem><Download className="size-3.5" /> Export <DropdownMenuShortcut>⇧⌘E</DropdownMenuShortcut></DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuCheckboxItem checked={compactDensity} onCheckedChange={(checked) => setCompactDensity(Boolean(checked))}>Compact density</DropdownMenuCheckboxItem>
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger><FolderInput className="size-3.5" /> Move to</DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                          <DropdownMenuItem>Personal</DropdownMenuItem>
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger>Work</DropdownMenuSubTrigger>
                            <DropdownMenuSubContent>
                              <DropdownMenuItem>Research</DropdownMenuItem>
                              <DropdownMenuItem>Planning</DropdownMenuItem>
                              <DropdownMenuItem>Archive</DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                          <DropdownMenuItem>Travel</DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem destructive><Trash2 className="size-3.5" /> Delete workspace</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Text as="span" size="xs" tone="subtle">Nested: Move to → Work → destination</Text>
                </div>
              </CardContent>
            </Card>
          </div>
        </CatalogueSection>

        <CatalogueSection title="Pills, steppers & navigation" description="Compact filters, progress indicators and local navigation help users understand scope and move through multi-step work.">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Pills & filters</CardTitle>
                <CardDescription>Static tags, removable values and pressed filter states.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <PillGroup>
                  <Pill>Neutral</Pill>
                  <Pill tone="accent">Assistant</Pill>
                  <Pill tone="warning">Needs review</Pill>
                  <Pill tone="success">Approved</Pill>
                  <Pill tone="danger" onRemove={() => undefined}>Blocked</Pill>
                </PillGroup>
                <Separator />
                <PillGroup aria-label="Filter notes">
                  <PillButton selected>All notes</PillButton>
                  <PillButton>Mine</PillButton>
                  <PillButton>Shared</PillButton>
                  <PillButton>Archived</PillButton>
                </PillGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Workflow stepper</CardTitle>
                <CardDescription>Completed, current and upcoming states for guided work.</CardDescription>
              </CardHeader>
              <CardContent>
                <Stepper>
                  <StepperItem step={1} status="complete" title="Details" description="Basics saved" />
                  <StepperItem step={2} status="complete" title="Sources" description="3 connected" />
                  <StepperItem step={3} status="current" title="Collaborators" description="Invite team" />
                  <StepperItem step={4} title="Review" description="Confirm setup" />
                </Stepper>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Tabs, breadcrumbs & pagination</CardTitle>
                <CardDescription>Context at three scales: hierarchy, local views and larger result sets.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <Breadcrumbs>
                  <BreadcrumbList>
                    <BreadcrumbItem><BreadcrumbLink href="#">Workspaces</BreadcrumbLink></BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem><BreadcrumbLink href="#">Website redesign</BreadcrumbLink></BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem><BreadcrumbCurrent>Research</BreadcrumbCurrent></BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumbs>
                <Tabs defaultValue="overview">
                  <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="activity">Activity</TabsTrigger>
                    <TabsTrigger value="permissions">Permissions</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview" className="rounded-lg border border-border bg-panel/50 p-4">
                    <Text weight="medium">Workspace overview</Text>
                    <Text className="mt-1" size="xs" tone="subtle">Twelve tasks, three milestones and four collaborators are active.</Text>
                  </TabsContent>
                  <TabsContent value="activity" className="rounded-lg border border-border bg-panel/50 p-4">
                    <Text weight="medium">Recent activity</Text>
                    <Text className="mt-1" size="xs" tone="subtle">Maya updated the project brief eight minutes ago.</Text>
                  </TabsContent>
                  <TabsContent value="permissions" className="rounded-lg border border-border bg-panel/50 p-4">
                    <Text weight="medium">Permissions</Text>
                    <Text className="mt-1" size="xs" tone="subtle">The design and research teams can edit this workspace.</Text>
                  </TabsContent>
                </Tabs>
                <div className="flex justify-center border-t border-border pt-5">
                  <Pagination page={page} totalPages={12} onPageChange={setPage} />
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Accordion & disclosure</CardTitle>
                <CardDescription>Native disclosure behavior for dense secondary information.</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion>
                  <AccordionItem open>
                    <AccordionTrigger>What can the assistant access?</AccordionTrigger>
                    <AccordionContent>Only notes, sources and attachments explicitly available in the current workspace.</AccordionContent>
                  </AccordionItem>
                  <AccordionItem>
                    <AccordionTrigger>How are changes saved?</AccordionTrigger>
                    <AccordionContent>Local edits are saved continuously and synced when a connection is available.</AccordionContent>
                  </AccordionItem>
                  <AccordionItem>
                    <AccordionTrigger>Can I export this workspace?</AccordionTrigger>
                    <AccordionContent>Yes. Export notes as Markdown, PDF or a structured JSON archive.</AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </CatalogueSection>

        <CatalogueSection title="Navigation & workspace controls" description="The library rail and toolbar provide the persistent frame shared by larger application patterns.">
          <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
            <div className="h-[620px] overflow-hidden rounded-window border border-border shadow-window">
              <Sidebar aria-label="Component catalogue navigation" className="h-full border-r-0">
                <SidebarSection spacing="tight">
                  <SidebarItem label="Overview" icon={Pin} count={7} />
                  <SidebarItem label="Projects" icon={Cloud} count={6} />
                  <SidebarItem label="Archive" icon={Trash2} count={9} />
                  <SidebarItem label="Notifications" icon={Bell} badge={6} />
                  <SidebarItem label="Settings" icon={Settings} />
                </SidebarSection>
                <SidebarSection title="Workspace" spacing="loose">
                  <SidebarFolder label="Company" active />
                  <SidebarFolder label="Website redesign" expanded />
                  <SidebarItem label="Project brief" icon={NotebookPen} depth={1} trailing={<Star className="size-3.5 fill-warning-solid text-warning-solid" />} />
                  <SidebarFolder label="Mobile app" expanded />
                  <SidebarItem label="Release plan" icon={FileText} depth={1} />
                  <SidebarItem label="Inbox" icon={Inbox} depth={1} />
                </SidebarSection>
                <SidebarSection title="Recents" spacing="loose">
                  <SidebarRecent title="Q3 planning brief" />
                  <SidebarRecent title="Customer feedback" />
                  <SidebarRecent title="Weekly team update" />
                </SidebarSection>
              </Sidebar>
            </div>
            <div className="overflow-hidden rounded-window border border-border bg-background shadow-window">
              <WorkspaceToolbar title="Projects" view="grid" onViewChange={() => undefined} onShare={() => undefined} />
              <div className="space-y-4 p-5">
                <SearchField intelligent placeholder="Search projects or ask a question…" shortcut="⌘K" />
                <div className="rounded-lg border border-dashed border-border-strong bg-panel/40 px-5 py-16 text-center">
                  <Grid2X2 className="mx-auto size-5 text-subtle" />
                  <p className="mt-3 text-[12px] font-medium">Workspace content area</p>
                  <p className="mt-1 text-[11px] text-subtle">Toolbar, search and scrollable content compose independently.</p>
                </div>
              </div>
            </div>
          </div>
        </CatalogueSection>

        <CatalogueSection title="Cards, identity & data" description="General surfaces, people and structured data complement the library-specific note components.">
          <div className="grid gap-4 lg:grid-cols-[0.75fr_1.25fr]">
            <Card>
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent"><Layers3 className="size-4" /></div>
                  <div className="min-w-0 flex-1">
                    <CardTitle>Website redesign</CardTitle>
                    <CardDescription>A reusable card surface with structured regions.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Text size="xs" tone="subtle">Collaborators</Text>
                  <AvatarGroup>
                    <Avatar name="Maya Chen" size="sm" status="online" />
                    <Avatar name="Toby Drane" size="sm" status="away" />
                    <Avatar name="Sam Rivera" size="sm" status="offline" />
                  </AvatarGroup>
                </div>
                <Progress value={72} label="Workspace setup" showValue />
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="ghost">Open</Button>
                <Button size="sm" variant="outline" className="ml-auto"><Users className="size-3.5" /> Manage access</Button>
              </CardFooter>
            </Card>

            <div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium text-foreground">Project brief</TableCell>
                    <TableCell>Maya Chen</TableCell>
                    <TableCell><Badge tone="success">Ready</Badge></TableCell>
                    <TableCell className="text-right">8 min ago</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-foreground">Customer feedback</TableCell>
                    <TableCell>Toby Drane</TableCell>
                    <TableCell><Badge tone="warning">Review</Badge></TableCell>
                    <TableCell className="text-right">Yesterday</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-foreground">Press kit</TableCell>
                    <TableCell>Sam Rivera</TableCell>
                    <TableCell><Badge>Draft</Badge></TableCell>
                    <TableCell className="text-right">Monday</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </CatalogueSection>

        <CatalogueSection title="Feedback, loading & empty states" description="System feedback communicates outcomes, background work and the next useful action without breaking spatial context.">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Alerts</CardTitle>
                <CardDescription>Inline information, success, warning and error messages.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Alert tone="info" title="A new version is available" description="Refresh when convenient to use the latest components." action={<Button size="sm" variant="ghost">Refresh</Button>} />
                <Alert tone="success" title="Workspace synced" description="All local changes are safely stored." />
                <Alert tone="warning" title="Two sources need attention" description="Reconnect them before the next synthesis." />
                <Alert tone="danger" title="Export failed" description="The archive could not be generated. Try again." />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Toast & progress</CardTitle>
                <CardDescription>Transient confirmation and determinate background work.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <Toast tone="success" title="Changes saved" description="The project settings are up to date." onDismiss={() => undefined} />
                <Progress value={68} label="Importing customer records" showValue />
                <div className="space-y-2 rounded-lg border border-border bg-panel/45 p-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-9 rounded-full" />
                    <div className="flex-1 space-y-2"><Skeleton className="h-3 w-32" /><Skeleton className="h-2.5 w-48" /></div>
                  </div>
                  <Skeleton className="h-2.5 w-full" />
                  <Skeleton className="h-2.5 w-4/5" />
                </div>
              </CardContent>
            </Card>

            <EmptyState
              className="lg:col-span-2"
              icon={<Archive />}
              title="No archived projects"
              description="Projects you archive will stay searchable here. You can restore them at any time."
              action={<Button size="sm" variant="outline"><Upload className="size-3.5" /> Import projects</Button>}
            />
          </div>
        </CatalogueSection>

        <CatalogueSection title="Cards & collections" description="Cards support creation, selection, semantic accents and grouped note collections.">
          <div className="rounded-xl border border-border bg-background p-5 shadow-card">
            <NoteSection title="Recent items" marker="ring" onAdd={() => undefined}>
              <NewNoteCard />
              <NoteCard title="Project checklist" accent="warning" timestamp="2 minutes ago" body={'Before kickoff:\n\n– Confirm scope\n– Assign owners\n– Share the timeline'} />
              <NoteCard selected title="Selected note" accent="accent" timestamp="12 hours ago" body={'Selection uses a quiet accent ring while keeping the content hierarchy stable.'} />
            </NoteSection>
            <NoteSection className="mt-5" title="Project notes" marker="accent" onAdd={() => undefined}>
              <NoteCard title="Planning brief" accent="success" timestamp="Yesterday" body="Scope the next milestone and capture the remaining decisions." />
              <NoteCard title="Open questions" accent="danger" timestamp="2 days ago" body="Three unresolved dependencies need an owner before kickoff." />
              <NoteCard title="Research summary" timestamp="Last week" body="A neutral reference card for synthesis, links and supporting context." />
            </NoteSection>
          </div>
        </CatalogueSection>

        <CatalogueSection title="Assistant sidecar" description="Prompt, references, response actions, attachments and model controls form a persistent AI workspace.">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_420px]">
            <div className="rounded-xl border border-border bg-card p-7 shadow-card">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">Composition notes</p>
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em]">A context-aware companion, not a modal.</h3>
              <p className="mt-3 max-w-xl text-[13px] leading-6 text-muted">
                The assistant remains beside the user’s source material. References connect the prompt back to library objects, while save and copy actions return useful output to the workflow.
              </p>
            </div>
            <div className="h-[650px] overflow-hidden rounded-window border border-border shadow-window">
              <AssistantPanel
                aria-label="Component catalogue assistant"
                className="h-full border-l-0"
                onClear={() => undefined}
                composer={
                  <AssistantComposer
                    attachments={attachments}
                    models={models}
                    model={model}
                    onModelChange={setModel}
                    onRemoveAttachment={(id) => setAttachments((current) => current.filter((item) => item.id !== id))}
                    placeholder="Generate a plan from these files"
                  />
                }
              >
                <AssistantPrompt>
                  Summarise <AssistantReference>Q3 planning brief</AssistantReference> and pull in open risks from <AssistantReference>Project tracker</AssistantReference>.
                </AssistantPrompt>
                <AssistantResponse title="Q3 plan · Executive summary" onSave={() => undefined} onCopy={() => undefined} onEdit={() => undefined}>
                  <div>
                    <h4 className="mb-1 font-semibold text-foreground">Primary objective</h4>
                    <p>Improve activation by simplifying setup and making the first useful result visible sooner.</p>
                  </div>
                  <p>The main delivery risk is the analytics migration; assign an owner before the planning review.</p>
                </AssistantResponse>
              </AssistantPanel>
            </div>
          </div>
        </CatalogueSection>
      </div>
    </main>
  )
}

export const AllComponents: Story = {
  name: 'All components',
  render: () => <ComponentCatalogue />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const documentBody = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }))
    await expect(documentBody.getByRole('dialog', { name: 'Create workspace' })).toBeVisible()
    await userEvent.click(documentBody.getByRole('button', { name: 'Cancel' }))

    await userEvent.click(canvas.getByRole('button', { name: /Workspace actions/ }))
    await expect(documentBody.getByRole('menu')).toBeVisible()
    await expect(documentBody.getByRole('menuitem', { name: /Move to/ })).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
}
