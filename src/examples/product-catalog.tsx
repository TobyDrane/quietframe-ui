import * as React from 'react'
import {
  Archive,
  Boxes,
  CircleDollarSign,
  ClipboardList,
  ImagePlus,
  MoreHorizontal,
  Package,
  Plus,
  Settings,
  ShoppingBag,
  SlidersHorizontal,
  Tag,
  Truck,
  Users,
} from 'lucide-react'

import {
  Alert,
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
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  IconButton,
  NumberStepper,
  Pagination,
  PillButton,
  PillGroup,
  SearchField,
  SelectField,
  Sidebar,
  SidebarItem,
  SidebarSection,
  Stepper,
  StepperItem,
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
  TextArea,
  TextField,
  Toast,
  cn,
} from '../index'

type Product = {
  name: string
  sku: string
  category: 'Accessories' | 'Apparel' | 'Home'
  price: string
  inventory: number
  status: 'Active' | 'Low stock' | 'Draft'
  color: string
}

const products: Product[] = [
  { name: 'Canvas Daypack', sku: 'BAG-1042', category: 'Accessories', price: '$84.00', inventory: 38, status: 'Active', color: 'bg-accent-soft text-accent' },
  { name: 'Everyday Overshirt', sku: 'APP-2091', category: 'Apparel', price: '$118.00', inventory: 7, status: 'Low stock', color: 'bg-success/10 text-success' },
  { name: 'Stoneware Mug', sku: 'HOM-0834', category: 'Home', price: '$28.00', inventory: 64, status: 'Active', color: 'bg-warning/10 text-warning' },
  { name: 'Merino Beanie', sku: 'APP-1740', category: 'Apparel', price: '$46.00', inventory: 12, status: 'Active', color: 'bg-danger/10 text-danger' },
  { name: 'Desk Tray', sku: 'HOM-1215', category: 'Home', price: '$52.00', inventory: 4, status: 'Low stock', color: 'bg-accent-soft text-accent' },
  { name: 'Utility Pouch', sku: 'BAG-1108', category: 'Accessories', price: '$34.00', inventory: 0, status: 'Draft', color: 'bg-selected text-muted' },
]

export interface ProductCatalogProps {
  className?: string
}

function CatalogSidebar() {
  return (
    <Sidebar showWindowControls={false} aria-label="Store navigation">
      <div className="flex h-16 items-center gap-2.5 px-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background"><ShoppingBag className="size-4" /></span>
        <div><p className="text-[12px] font-semibold">Storefront</p><p className="text-[10px] text-subtle">Online shop</p></div>
      </div>
      <SidebarSection spacing="tight">
        <SidebarItem label="Overview" icon={ClipboardList} />
        <SidebarItem label="Products" icon={Package} active />
        <SidebarItem label="Orders" icon={ShoppingBag} badge={9} />
        <SidebarItem label="Customers" icon={Users} />
      </SidebarSection>
      <SidebarSection title="Operations" spacing="loose">
        <SidebarItem label="Inventory" icon={Boxes} />
        <SidebarItem label="Shipping" icon={Truck} />
        <SidebarItem label="Discounts" icon={Tag} />
        <SidebarItem label="Settings" icon={Settings} />
      </SidebarSection>
      <Card className="mx-1 mt-7 bg-background shadow-none">
        <CardContent className="p-3.5">
          <p className="text-[10px] font-medium text-subtle">Today’s sales</p>
          <p className="mt-1.5 text-lg font-semibold tracking-[-0.03em]">$3,842.50</p>
          <Badge tone="success" className="mt-2">18 orders</Badge>
        </CardContent>
      </Card>
    </Sidebar>
  )
}

function ProductRows({ rows }: { rows: Product[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-11"><Checkbox aria-label="Select all products" /></TableHead>
          <TableHead>Product</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Inventory</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="w-12"><span className="sr-only">Actions</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((product) => (
          <TableRow key={product.sku}>
            <TableCell><Checkbox aria-label={`Select ${product.name}`} /></TableCell>
            <TableCell>
              <div className="flex items-center gap-3">
                <span className={cn('flex size-10 items-center justify-center rounded-lg border border-border', product.color)}><Package className="size-4" /></span>
                <div><p className="font-medium text-foreground">{product.name}</p><p className="text-[10px] text-subtle">{product.sku}</p></div>
              </div>
            </TableCell>
            <TableCell>{product.category}</TableCell>
            <TableCell><Badge tone={product.status === 'Active' ? 'success' : product.status === 'Low stock' ? 'warning' : 'neutral'}>{product.status}</Badge></TableCell>
            <TableCell className={cn('text-right tabular-nums', product.inventory <= 7 && 'font-medium text-warning')}>{product.inventory}</TableCell>
            <TableCell className="text-right font-medium tabular-nums text-foreground">{product.price}</TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><IconButton label={`Actions for ${product.name}`} tooltip={false} size="icon-sm"><MoreHorizontal className="size-3.5" /></IconButton></DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Product actions</DropdownMenuLabel>
                  <DropdownMenuItem>Edit product</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuItem>Adjust inventory</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem destructive>Archive product</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function AddProductDialog({ onCreated }: { onCreated: () => void }) {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="primary" size="sm"><Plus className="size-3.5" /> Add product</Button></DialogTrigger>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>Add a product</DialogTitle>
          <DialogDescription>Create a draft listing. You can add variants, images, and shipping rules later.</DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-6">
          <Stepper>
            <StepperItem step={1} title="Details" description="Name and description" status="current" />
            <StepperItem step={2} title="Pricing" description="Price and inventory" />
            <StepperItem step={3} title="Publish" description="Review listing" />
          </Stepper>
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField containerClassName="sm:col-span-2" label="Product name" required placeholder="e.g. Canvas tote" />
            <SelectField label="Category" defaultValue="accessories">
              <option value="accessories">Accessories</option>
              <option value="apparel">Apparel</option>
              <option value="home">Home</option>
            </SelectField>
            <TextField label="SKU" placeholder="e.g. BAG-1043" description="Leave blank to generate automatically." />
            <TextArea containerClassName="sm:col-span-2" label="Description" placeholder="Describe the materials, fit, or intended use…" />
            <TextField label="Price" type="number" leading={<CircleDollarSign />} placeholder="0.00" />
            <NumberStepper label="Starting inventory" defaultValue={10} min={0} max={999} />
          </div>
          <button type="button" className="qf-focus-ring flex w-full flex-col items-center rounded-lg border border-dashed border-border-strong bg-panel/45 px-5 py-7 text-center hover:bg-hover">
            <span className="flex size-9 items-center justify-center rounded-full border border-border bg-background text-subtle shadow-card"><ImagePlus className="size-4" /></span>
            <span className="mt-3 text-[12px] font-medium">Add product images</span>
            <span className="mt-1 text-[10px] text-subtle">PNG, JPG, or WebP up to 8 MB</span>
          </button>
          <Checkbox defaultChecked label="Track inventory" description="Automatically mark the product unavailable when stock reaches zero." />
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
          <DialogClose asChild><Button variant="primary" onClick={onCreated}>Create draft</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function ProductCatalog({ className }: ProductCatalogProps) {
  const [category, setCategory] = React.useState('All')
  const [page, setPage] = React.useState(1)
  const [showToast, setShowToast] = React.useState(false)
  const filteredProducts = category === 'All' ? products : products.filter((product) => product.category === category)
  const lowStock = products.filter((product) => product.status === 'Low stock')

  return (
    <div className={cn('relative grid min-h-[760px] overflow-hidden rounded-[var(--qf-radius-window)] border border-border bg-background text-foreground shadow-window min-[821px]:grid-cols-[224px_minmax(0,1fr)]', className)}>
      <CatalogSidebar />
      <main className="flex min-h-0 min-w-0 flex-col bg-background">
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-5">
          <div className="min-w-0 flex-1 sm:max-w-sm"><SearchField placeholder="Search products, orders…" shortcut="⌘K" /></div>
          <div className="ml-auto flex items-center gap-2"><Button variant="outline" size="sm" className="hidden sm:inline-flex">View store</Button><IconButton label="Store settings" size="icon-sm"><Settings className="size-4" /></IconButton></div>
        </header>
        <div className="qf-scrollbar min-h-0 flex-1 overflow-auto">
          <div className="mx-auto max-w-[1240px] space-y-5 px-5 py-6 lg:px-7">
            <Breadcrumbs>
              <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink href="#">Store</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbCurrent>Products</BreadcrumbCurrent></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumbs>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div><h1 className="text-2xl font-semibold tracking-[-0.04em]">Products</h1><p className="mt-1 text-[12px] text-muted">Manage listings, pricing, and inventory in one place.</p></div>
              <div className="flex items-center gap-2"><Button variant="outline" size="sm"><Archive className="size-3.5" /> Import</Button><AddProductDialog onCreated={() => setShowToast(true)} /></div>
            </div>

            <h2 className="sr-only">Catalogue details</h2>

            <section aria-label="Catalogue summary" className="grid gap-3 sm:grid-cols-3">
              <Card><CardContent className="p-4"><p className="text-[10px] text-subtle">Active products</p><div className="mt-2 flex items-end justify-between"><p className="text-xl font-semibold tracking-[-0.03em]">128</p><Badge tone="success">+6 this month</Badge></div></CardContent></Card>
              <Card><CardContent className="p-4"><p className="text-[10px] text-subtle">Inventory value</p><div className="mt-2 flex items-end justify-between"><p className="text-xl font-semibold tracking-[-0.03em]">$42,680</p><Badge>1,204 units</Badge></div></CardContent></Card>
              <Card><CardContent className="p-4"><p className="text-[10px] text-subtle">Needs attention</p><div className="mt-2 flex items-end justify-between"><p className="text-xl font-semibold tracking-[-0.03em] text-warning">5</p><Badge tone="warning">Low stock</Badge></div></CardContent></Card>
            </section>

            <Alert tone="warning" title="Five products are running low" description="Review current stock levels before the weekend promotion begins." action={<Button variant="ghost" size="sm">Review inventory</Button>} />

            <Card>
              <CardHeader className="gap-4 space-y-0 xl:flex-row xl:items-end xl:justify-between">
                <div><CardTitle>Product catalogue</CardTitle><CardDescription>Search, filter, and manage every listing.</CardDescription></div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                  <SelectField aria-label="Sort products" defaultValue="updated" className="sm:w-44">
                    <option value="updated">Recently updated</option>
                    <option value="name">Name</option>
                    <option value="inventory">Inventory</option>
                    <option value="price">Price</option>
                  </SelectField>
                  <Button variant="outline" size="sm"><SlidersHorizontal className="size-3.5" /> Filters</Button>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all">
                  <div className="flex flex-col gap-3 border-b border-border pb-4 lg:flex-row lg:items-center lg:justify-between">
                    <TabsList>
                      <TabsTrigger value="all">All products</TabsTrigger>
                      <TabsTrigger value="low">Low stock</TabsTrigger>
                      <TabsTrigger value="archived">Archived</TabsTrigger>
                    </TabsList>
                    <PillGroup>
                      {['All', 'Accessories', 'Apparel', 'Home'].map((item) => <PillButton key={item} selected={category === item} onClick={() => setCategory(item)}>{item}</PillButton>)}
                    </PillGroup>
                  </div>

                  <TabsContent value="all" className="pt-2">
                    <ProductRows rows={filteredProducts} />
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-[10px] text-subtle">Showing {filteredProducts.length} of 128 products</p><Pagination page={page} totalPages={22} onPageChange={setPage} /></div>
                  </TabsContent>
                  <TabsContent value="low" className="pt-2"><ProductRows rows={lowStock} /></TabsContent>
                  <TabsContent value="archived" className="pt-2">
                    <EmptyState icon={<Archive />} title="No archived products" description="Products you archive will stay here until you restore or permanently delete them." action={<Button variant="outline" size="sm">Learn about archiving</Button>} />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      {showToast ? <div className="absolute bottom-5 right-5 z-40 w-[calc(100%-40px)] max-w-sm"><Toast tone="success" title="Draft product created" description="Add images and variants whenever you are ready." onDismiss={() => setShowToast(false)} /></div> : null}
    </div>
  )
}
