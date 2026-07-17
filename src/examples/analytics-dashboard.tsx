import * as React from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarDays,
  CreditCard,
  Download,
  Gauge,
  Home,
  MoreHorizontal,
  Plus,
  Settings,
  Sparkles,
  Users,
  WalletCards,
} from 'lucide-react'

import {
  Alert,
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
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  Pagination,
  Progress,
  SearchField,
  Sidebar,
  SidebarItem,
  SidebarSection,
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
  cn,
} from '../index'

const metrics = [
  { label: 'Monthly revenue', value: '$48,290', change: '+12.4%', trend: 'up', icon: WalletCards },
  { label: 'Active customers', value: '2,418', change: '+8.1%', trend: 'up', icon: Users },
  { label: 'Conversion rate', value: '4.6%', change: '-0.3%', trend: 'down', icon: Activity },
  { label: 'Open invoices', value: '$6,840', change: '14 invoices', trend: 'neutral', icon: CreditCard },
] as const

const transactions = [
  { customer: 'Olivia Martin', email: 'olivia@example.com', plan: 'Business', amount: '$1,200', status: 'Paid', date: 'Jul 16' },
  { customer: 'Jackson Lee', email: 'jackson@example.com', plan: 'Pro', amount: '$720', status: 'Paid', date: 'Jul 16' },
  { customer: 'Sophia Brown', email: 'sophia@example.com', plan: 'Business', amount: '$1,200', status: 'Pending', date: 'Jul 15' },
  { customer: 'Noah Williams', email: 'noah@example.com', plan: 'Starter', amount: '$240', status: 'Paid', date: 'Jul 15' },
  { customer: 'Ava Garcia', email: 'ava@example.com', plan: 'Pro', amount: '$720', status: 'Failed', date: 'Jul 14' },
]

const chartValues = [42, 58, 49, 71, 64, 78, 73, 88, 81, 94, 86, 100]

export interface AnalyticsDashboardProps {
  className?: string
}

function Brand() {
  return (
    <div className="flex h-16 items-center gap-2.5 px-2">
      <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-[12px] font-semibold text-background">N</span>
      <div className="min-w-0">
        <p className="truncate text-[12px] font-semibold text-foreground">Northstar</p>
        <p className="truncate text-[10px] text-subtle">Business workspace</p>
      </div>
    </div>
  )
}

export function AnalyticsDashboard({ className }: AnalyticsDashboardProps) {
  const [page, setPage] = React.useState(1)

  const sidebar = (
    <Sidebar showWindowControls={false} aria-label="Dashboard navigation">
      <Brand />
      <SidebarSection spacing="tight">
        <SidebarItem label="Overview" icon={Home} active />
        <SidebarItem label="Analytics" icon={BarChart3} />
        <SidebarItem label="Customers" icon={Users} count="2.4k" />
        <SidebarItem label="Billing" icon={CreditCard} />
      </SidebarSection>
      <SidebarSection title="Workspace" spacing="loose">
        <SidebarItem label="Automations" icon={Sparkles} badge={3} />
        <SidebarItem label="Usage" icon={Gauge} />
        <SidebarItem label="Settings" icon={Settings} />
      </SidebarSection>
      <Card className="mx-1 mt-7 bg-background shadow-none">
        <CardHeader className="p-3.5">
          <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold text-foreground">Team plan</p>
            <Badge tone="accent">68%</Badge>
          </div>
          <CardDescription>34 of 50 seats are currently in use.</CardDescription>
        </CardHeader>
        <CardContent className="px-3.5 pb-3.5">
          <Progress value={68} aria-label="Team seats used" />
          <Button variant="outline" size="sm" className="mt-3 w-full">Manage plan</Button>
        </CardContent>
      </Card>
      <div className="mt-6 flex items-center gap-2.5 border-t border-border px-2 pt-4">
        <Avatar name="Morgan Chen" size="sm" status="online" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-medium">Morgan Chen</p>
          <p className="truncate text-[10px] text-subtle">morgan@example.com</p>
        </div>
        <IconButton label="Account menu" size="icon-sm"><MoreHorizontal className="size-3.5" /></IconButton>
      </div>
    </Sidebar>
  )

  return (
    <div
      className={cn(
        'grid min-h-[760px] overflow-hidden rounded-[var(--qf-radius-window)] border border-border bg-background text-foreground shadow-window min-[821px]:grid-cols-[232px_minmax(0,1fr)]',
        className,
      )}
    >
      {sidebar}
      <main className="flex min-h-0 min-w-0 flex-col bg-background">
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-5">
          <div className="min-w-0 flex-1 sm:max-w-sm"><SearchField placeholder="Search customers, invoices…" shortcut="⌘K" /></div>
          <div className="ml-auto flex items-center gap-1.5">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex"><CalendarDays className="size-3.5" /> Last 30 days</Button>
            <IconButton label="Notifications" size="icon-sm"><Bell className="size-4" /></IconButton>
            <Avatar name="Morgan Chen" size="sm" className="hidden sm:inline-flex" />
          </div>
        </header>

        <div className="qf-scrollbar min-h-0 flex-1 overflow-auto">
          <div className="mx-auto max-w-[1240px] space-y-5 px-5 py-6 lg:px-7">
            <Breadcrumbs>
              <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink href="#">Workspace</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbCurrent>Overview</BreadcrumbCurrent></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumbs>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-[-0.04em]">Business overview</h1>
                <p className="mt-1 text-[12px] text-muted">A current view of revenue, customers, and account activity.</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Download className="size-3.5" /> Export</Button>
                <Button variant="primary" size="sm"><Plus className="size-3.5" /> Add customer</Button>
              </div>
            </div>

            <h2 className="sr-only">Dashboard details</h2>

            <Alert
              tone="info"
              title="Quarterly report is ready"
              description="Revenue and retention metrics through June have finished processing."
              action={<Button variant="ghost" size="sm">View report</Button>}
            />

            <section aria-label="Key metrics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map((metric) => {
                const Icon = metric.icon
                return (
                  <Card key={metric.label}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-medium text-subtle">{metric.label}</p>
                          <p className="mt-2 text-xl font-semibold tracking-[-0.035em]">{metric.value}</p>
                        </div>
                        <span className="flex size-8 items-center justify-center rounded-lg bg-panel text-muted"><Icon className="size-4" /></span>
                      </div>
                      <div className="mt-3 flex items-center gap-1.5 text-[10px]">
                        {metric.trend === 'up' ? <ArrowUpRight className="size-3.5 text-success" /> : null}
                        {metric.trend === 'down' ? <ArrowDownRight className="size-3.5 text-danger" /> : null}
                        <span className={metric.trend === 'up' ? 'text-success' : metric.trend === 'down' ? 'text-danger' : 'text-subtle'}>{metric.change}</span>
                        <span className="text-subtle">from last month</span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </section>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(260px,0.75fr)]">
              <Card>
                <CardHeader className="flex-row items-start justify-between space-y-0">
                  <div>
                    <CardTitle>Revenue</CardTitle>
                    <CardDescription>Gross volume across all active subscriptions.</CardDescription>
                  </div>
                  <Badge tone="success"><ArrowUpRight className="size-3" /> 12.4%</Badge>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="revenue">
                    <TabsList>
                      <TabsTrigger value="revenue">Revenue</TabsTrigger>
                      <TabsTrigger value="customers">Customers</TabsTrigger>
                    </TabsList>
                    <TabsContent value="revenue" className="pt-3">
                      <div className="flex h-44 items-end gap-2 rounded-lg border border-border bg-panel/40 px-4 pb-4 pt-7" aria-label="Monthly revenue chart">
                        {chartValues.map((value, index) => (
                          <div key={index} className="flex min-w-0 flex-1 items-end" style={{ height: '100%' }}>
                            <div className="w-full rounded-t-sm bg-accent/75 transition-colors hover:bg-accent" style={{ height: `${value}%` }} title={`Period ${index + 1}: ${value}%`} />
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex justify-between text-[9px] text-subtle"><span>Aug</span><span>Nov</span><span>Feb</span><span>May</span><span>Jul</span></div>
                    </TabsContent>
                    <TabsContent value="customers" className="pt-3">
                      <div className="flex h-44 items-center justify-center rounded-lg border border-dashed border-border-strong bg-panel/40 text-[11px] text-muted">Customer growth follows the same steady upward trend.</div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Goal progress</CardTitle>
                  <CardDescription>Team targets for the current quarter.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <Progress label="Revenue" value={78} showValue />
                  <Progress label="New customers" value={64} showValue />
                  <Progress label="Annual upgrades" value={51} showValue />
                  <div className="rounded-lg border border-border bg-panel/50 p-3.5">
                    <p className="text-[10px] font-medium text-subtle">Collaborators</p>
                    <div className="mt-2 flex items-center justify-between">
                      <AvatarGroup>
                        <Avatar name="Morgan Chen" size="sm" />
                        <Avatar name="Jamie Wilson" size="sm" />
                        <Avatar name="Sam Patel" size="sm" />
                        <Avatar name="Taylor Reed" size="sm" />
                      </AvatarGroup>
                      <Button variant="ghost" size="sm">View team</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <div>
                  <CardTitle>Recent transactions</CardTitle>
                  <CardDescription>Payments received across customer plans.</CardDescription>
                </div>
                <Button variant="outline" size="sm">View all</Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="w-12"><span className="sr-only">Actions</span></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.email}>
                        <TableCell>
                          <div className="flex items-center gap-2.5">
                            <Avatar name={transaction.customer} size="sm" />
                            <div><p className="font-medium text-foreground">{transaction.customer}</p><p className="text-[10px] text-subtle">{transaction.email}</p></div>
                          </div>
                        </TableCell>
                        <TableCell>{transaction.plan}</TableCell>
                        <TableCell><Badge tone={transaction.status === 'Paid' ? 'success' : transaction.status === 'Pending' ? 'warning' : 'danger'}>{transaction.status}</Badge></TableCell>
                        <TableCell>{transaction.date}</TableCell>
                        <TableCell className="text-right font-medium tabular-nums text-foreground">{transaction.amount}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild><IconButton label={`Actions for ${transaction.customer}`} tooltip={false} size="icon-sm"><MoreHorizontal className="size-3.5" /></IconButton></DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Transaction</DropdownMenuLabel>
                              <DropdownMenuItem>View details</DropdownMenuItem>
                              <DropdownMenuItem>Download receipt</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>Contact customer</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[10px] text-subtle">Showing 1–5 of 48 transactions</p>
                  <Pagination page={page} totalPages={10} onPageChange={setPage} />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
