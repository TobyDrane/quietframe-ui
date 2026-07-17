import './styles/quietframe.css'

export { cn } from './lib/cn'

export { Button, type ButtonProps } from './components/primitives/button'
export { buttonVariants } from './components/primitives/button-variants'
export { IconButton, type IconButtonProps } from './components/primitives/icon-button'
export { Badge, type BadgeProps } from './components/primitives/badge'
export { SearchField, type SearchFieldProps } from './components/primitives/search-field'
export { AttachmentChip, type AttachmentChipProps } from './components/primitives/attachment-chip'
export { WindowControls, type WindowControlsProps } from './components/primitives/window-controls'
export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  type FieldLabelProps,
} from './components/primitives/field'
export {
  TextField,
  TextArea,
  type TextFieldProps,
  type TextAreaProps,
} from './components/primitives/text-field'
export { SelectField, type SelectFieldProps } from './components/primitives/select-field'
export {
  Checkbox,
  RadioGroup,
  RadioItem,
  Switch,
  type CheckboxProps,
  type RadioGroupProps,
  type RadioItemProps,
  type SwitchProps,
} from './components/primitives/choice-controls'
export { NumberStepper, type NumberStepperProps } from './components/primitives/number-stepper'
export {
  Heading,
  Text,
  Eyebrow,
  InlineCode,
  KeyboardKey,
  type HeadingProps,
  type HeadingSize,
  type TextProps,
  type TextSize,
  type TextTone,
} from './components/primitives/typography'
export {
  Pill,
  PillButton,
  PillGroup,
  type PillProps,
  type PillButtonProps,
  type PillTone,
} from './components/primitives/pill'
export {
  Stepper,
  StepperItem,
  type StepperProps,
  type StepperItemProps,
  type StepStatus,
} from './components/primitives/stepper'
export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  type TabsProps,
  type TabsTriggerProps,
  type TabsContentProps,
} from './components/primitives/tabs'
export {
  Breadcrumbs,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbCurrent,
} from './components/primitives/breadcrumbs'
export { Pagination, type PaginationProps } from './components/primitives/pagination'
export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './components/primitives/accordion'
export { Avatar, AvatarGroup, type AvatarProps } from './components/primitives/avatar'
export {
  Alert,
  Toast,
  Progress,
  Skeleton,
  EmptyState,
  Separator,
  type AlertProps,
  type ToastProps,
  type ProgressProps,
  type EmptyStateProps,
  type SeparatorProps,
  type FeedbackTone,
} from './components/primitives/feedback'
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './components/primitives/card'
export {
  Table,
  TableCaption,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
} from './components/primitives/table'
export {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
  type DialogContentProps,
} from './components/primitives/dialog'
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuSub,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  type DropdownMenuItemProps,
} from './components/primitives/dropdown-menu'
export {
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
  TooltipContent,
} from './components/primitives/tooltip'

export {
  Sidebar,
  SidebarSection,
  SidebarItem,
  SidebarFolder,
  SidebarRecent,
  type SidebarProps,
  type SidebarSectionProps,
  type SidebarItemProps,
  type SidebarFolderProps,
  type SidebarRecentProps,
} from './components/navigation/sidebar'

export {
  NoteCard,
  NewNoteCard,
  type NoteCardProps,
  type NewNoteCardProps,
  type NoteAccent,
} from './components/library/note-card'
export {
  NoteGrid,
  NoteSection,
  type NoteGridProps,
  type NoteSectionProps,
} from './components/library/note-section'

export { ModelPicker, type ModelPickerProps, type ModelOption } from './components/assistant/model-picker'
export {
  AssistantPanel,
  AssistantPrompt,
  AssistantReference,
  AssistantResponse,
  AssistantComposer,
  type AssistantPanelProps,
  type AssistantPromptProps,
  type AssistantReferenceProps,
  type AssistantResponseProps,
  type AssistantComposerProps,
  type ComposerAttachment,
} from './components/assistant/assistant-panel'

export {
  WorkspaceShell,
  WorkspaceToolbar,
  WorkspaceMain,
  type WorkspaceShellProps,
  type WorkspaceToolbarProps,
  type WorkspaceMainProps,
} from './components/shell/workspace-shell'

export {
  ThemeProvider,
  type ThemeProviderProps,
} from './components/theme/theme-provider'
export { useTheme, type QuietframeTheme, type ThemeContextValue } from './components/theme/theme-context'
export { ThemeToggle, type ThemeToggleProps } from './components/theme/theme-toggle'
