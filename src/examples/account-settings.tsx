import * as React from 'react'
import {
  Bell,
  Check,
  CreditCard,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Trash2,
  UserRound,
  WalletCards,
} from 'lucide-react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Avatar,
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
  Progress,
  RadioGroup,
  RadioItem,
  SelectField,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextArea,
  TextField,
  Toast,
  cn,
} from '../index'

export interface AccountSettingsProps {
  className?: string
}

function SettingsHeader() {
  return (
    <header className="flex h-16 items-center border-b border-border px-5 sm:px-7">
      <a href="#" className="qf-focus-ring flex items-center gap-2 rounded-md">
        <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-[12px] font-semibold text-background">N</span>
        <span className="text-[13px] font-semibold tracking-[-0.02em]">Northstar</span>
      </a>
      <nav className="ml-8 hidden items-center gap-5 text-[11px] text-muted sm:flex" aria-label="Primary navigation">
        <a href="#" className="hover:text-foreground">Dashboard</a>
        <a href="#" className="hover:text-foreground">Projects</a>
        <a href="#" className="font-medium text-foreground">Settings</a>
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <Badge tone="success"><Check className="size-3" /> Pro plan</Badge>
        <Avatar name="Morgan Chen" size="sm" status="online" />
      </div>
    </header>
  )
}

function ProfileSettings({ onSaved }: { onSaved: () => void }) {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Update your public name, contact details, and profile information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col gap-4 rounded-lg border border-border bg-panel/45 p-4 sm:flex-row sm:items-center">
            <Avatar name="Morgan Chen" size="lg" status="online" />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-medium">Profile photo</p>
              <p className="mt-0.5 text-[10px] leading-4 text-subtle">JPG or PNG. Up to 2 MB.</p>
            </div>
            <div className="flex gap-2"><Button variant="outline" size="sm">Change</Button><Button variant="ghost" size="sm">Remove</Button></div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="First name" defaultValue="Morgan" autoComplete="given-name" />
            <TextField label="Last name" defaultValue="Chen" autoComplete="family-name" />
            <TextField containerClassName="sm:col-span-2" label="Email address" type="email" leading={<Mail />} defaultValue="morgan@example.com" description="Used for account notifications and sign-in." />
            <TextField label="Job title" defaultValue="Product designer" />
            <SelectField label="Time zone" defaultValue="london">
              <option value="london">London (GMT+1)</option>
              <option value="new-york">New York (GMT-4)</option>
              <option value="san-francisco">San Francisco (GMT-7)</option>
              <option value="singapore">Singapore (GMT+8)</option>
            </SelectField>
            <TextArea containerClassName="sm:col-span-2" label="Bio" defaultValue="Product designer focused on calm, useful software for growing teams." description="A short description shown on your team profile." />
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button variant="ghost" size="sm">Cancel</Button>
          <Button variant="primary" size="sm" onClick={onSaved}>Save changes</Button>
        </CardFooter>
      </Card>

      <Card className="border-danger/30">
        <CardHeader>
          <CardTitle>Delete account</CardTitle>
          <CardDescription>Permanently remove your account and all personal data.</CardDescription>
        </CardHeader>
        <CardFooter className="justify-between">
          <p className="text-[10px] text-subtle">This action cannot be undone.</p>
          <Dialog>
            <DialogTrigger asChild><Button variant="destructive" size="sm"><Trash2 className="size-3.5" /> Delete account</Button></DialogTrigger>
            <DialogContent size="sm">
              <DialogHeader>
                <DialogTitle>Delete your account?</DialogTitle>
                <DialogDescription>This permanently deletes your profile, workspace memberships, and personal settings.</DialogDescription>
              </DialogHeader>
              <DialogBody className="space-y-4">
                <Alert tone="danger" title="This cannot be undone" description="Export anything you want to keep before continuing." />
                <TextField label="Type DELETE to confirm" placeholder="DELETE" />
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
                <Button variant="destructive">Delete permanently</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardFooter>
      </Card>
    </div>
  )
}

function NotificationSettings() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Email notifications</CardTitle>
          <CardDescription>Choose which activity should reach your inbox.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <Switch defaultChecked label="Project updates" description="Status changes, milestones, and weekly summaries." />
          <Separator />
          <Switch defaultChecked label="Comments and mentions" description="Replies and mentions from people you work with." />
          <Separator />
          <Switch label="Product announcements" description="Occasional updates about new features and improvements." />
          <Separator />
          <Switch defaultChecked label="Security alerts" description="Important sign-in and account security activity." />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Digest frequency</CardTitle>
          <CardDescription>Bundle lower-priority activity into a single email.</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup name="digest-frequency" defaultValue="weekly" orientation="horizontal">
            <RadioItem value="daily" label="Daily" description="Every weekday morning" />
            <RadioItem value="weekly" label="Weekly" description="Every Monday" />
            <RadioItem value="never" label="Never" description="Only direct alerts" />
          </RadioGroup>
          <Checkbox defaultChecked containerClassName="mt-6" label="Include activity metrics" description="Add a compact summary of projects, tasks, and response times." />
        </CardContent>
        <CardFooter className="justify-end"><Button variant="primary" size="sm">Save preferences</Button></CardFooter>
      </Card>
    </div>
  )
}

function SecuritySettings() {
  return (
    <div className="space-y-4">
      <Alert tone="success" title="Your account is protected" description="Two-factor authentication is enabled and your recovery details are current." />
      <Card>
        <CardHeader>
          <CardTitle>Password</CardTitle>
          <CardDescription>Use a strong password that you do not reuse elsewhere.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <TextField containerClassName="sm:col-span-2" label="Current password" type="password" leading={<Lock />} defaultValue="quietframe-password" />
          <TextField label="New password" type="password" leading={<KeyRound />} placeholder="Enter a new password" />
          <TextField label="Confirm password" type="password" leading={<KeyRound />} placeholder="Repeat the new password" />
        </CardContent>
        <CardFooter className="justify-end"><Button variant="primary" size="sm">Update password</Button></CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security questions</CardTitle>
          <CardDescription>Common questions about account access and protection.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion>
            <AccordionItem open>
              <AccordionTrigger>How does two-factor authentication work?</AccordionTrigger>
              <AccordionContent>After entering your password, you will confirm sign-in with an authenticator app or a recovery code.</AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>Where can I review active sessions?</AccordionTrigger>
              <AccordionContent>Open the sessions panel to see each signed-in browser and revoke access you no longer recognise.</AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>What happens if I lose my device?</AccordionTrigger>
              <AccordionContent>Use one of your recovery codes, then generate a fresh set after you regain access.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  )
}

function BillingSettings() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex-row items-start justify-between space-y-0">
          <div><CardTitle>Pro plan</CardTitle><CardDescription>Your plan renews on August 17, 2026.</CardDescription></div>
          <Badge tone="success">Active</Badge>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-lg border border-border bg-panel/50 p-4">
            <div className="flex items-baseline gap-1"><span className="text-2xl font-semibold tracking-[-0.04em]">$24</span><span className="text-[11px] text-subtle">/ month</span></div>
            <p className="mt-1 text-[11px] text-muted">Includes 20 team members and 100 GB of storage.</p>
          </div>
          <Progress value={64} label="64 GB of 100 GB used" showValue />
          <div className="flex flex-wrap gap-2"><Button variant="primary" size="sm">Change plan</Button><Button variant="outline" size="sm">View invoices</Button></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment method</CardTitle>
          <CardDescription>The card used for subscription renewals.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 rounded-lg border border-border bg-panel/45 p-4">
            <span className="flex size-10 items-center justify-center rounded-lg bg-background shadow-card"><CreditCard className="size-4 text-muted" /></span>
            <div className="min-w-0 flex-1"><p className="text-[12px] font-medium">Visa ending in 4242</p><p className="mt-0.5 text-[10px] text-subtle">Expires 08/29</p></div>
            <Button variant="outline" size="sm">Update</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function AccountSettings({ className }: AccountSettingsProps) {
  const [showToast, setShowToast] = React.useState(false)

  return (
    <div className={cn('relative min-h-[760px] overflow-hidden rounded-[var(--qf-radius-window)] border border-border bg-background text-foreground shadow-window', className)}>
      <SettingsHeader />
      <div className="qf-scrollbar h-[calc(100%-4rem)] overflow-auto">
        <div className="mx-auto max-w-[1060px] px-5 py-6 sm:px-7 lg:py-8">
          <Breadcrumbs>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink href="#">Home</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbCurrent>Account settings</BreadcrumbCurrent></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumbs>

          <div className="mt-4">
            <h1 className="text-2xl font-semibold tracking-[-0.04em]">Account settings</h1>
            <p className="mt-1 text-[12px] text-muted">Manage your profile, preferences, security, and subscription.</p>
          </div>

          <h2 className="sr-only">Settings panels</h2>
          <Tabs defaultValue="profile" orientation="vertical" className="mt-7 items-start max-md:flex-col">
            <TabsList className="max-md:w-full max-md:flex-row max-md:overflow-x-auto md:sticky md:top-0">
              <TabsTrigger value="profile" className="justify-start gap-2"><UserRound className="size-3.5" /> Profile</TabsTrigger>
              <TabsTrigger value="notifications" className="justify-start gap-2"><Bell className="size-3.5" /> Notifications</TabsTrigger>
              <TabsTrigger value="security" className="justify-start gap-2"><ShieldCheck className="size-3.5" /> Security</TabsTrigger>
              <TabsTrigger value="billing" className="justify-start gap-2"><WalletCards className="size-3.5" /> Billing</TabsTrigger>
            </TabsList>
            <div className="min-w-0 flex-1 max-md:w-full">
              <TabsContent value="profile" className="mt-0"><ProfileSettings onSaved={() => setShowToast(true)} /></TabsContent>
              <TabsContent value="notifications" className="mt-0"><NotificationSettings /></TabsContent>
              <TabsContent value="security" className="mt-0"><SecuritySettings /></TabsContent>
              <TabsContent value="billing" className="mt-0"><BillingSettings /></TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
      {showToast ? (
        <div className="absolute bottom-5 right-5 z-40 w-[calc(100%-40px)] max-w-sm">
          <Toast tone="success" title="Profile updated" description="Your changes have been saved." onDismiss={() => setShowToast(false)} />
        </div>
      ) : null}
    </div>
  )
}
