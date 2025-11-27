/**
 * Component Registry
 *
 * Central catalog of all UI components with their status and metadata.
 * Used to power the design system pages.
 */

export type ComponentStatus = 'skeleton' | 'draft' | 'ready'

export interface ComponentMeta {
  name: string
  slug: string
  status: ComponentStatus
  path: string
  description: string
  category: string
  props?: ComponentProp[]
}

export interface ComponentProp {
  name: string
  type: string
  required: boolean
  default?: string
  description: string
}

// Component categories
export const CATEGORIES = [
  { id: 'primitives', name: 'Primitives', description: 'Basic building blocks' },
  { id: 'forms', name: 'Forms', description: 'Form inputs and controls' },
  { id: 'feedback', name: 'Feedback', description: 'Feedback and status indicators' },
  { id: 'layout', name: 'Layout', description: 'Layout and structure' },
  { id: 'navigation', name: 'Navigation', description: 'Navigation components' },
  { id: 'data', name: 'Data Display', description: 'Data presentation' },
  { id: 'overlay', name: 'Overlays', description: 'Dialogs and popovers' },
] as const

// Component registry
export const COMPONENT_REGISTRY: ComponentMeta[] = [
  // Primitives - from shadcn/ui (ready)
  {
    name: 'Button',
    slug: 'button',
    status: 'ready',
    path: '@/components/ui/button',
    description: 'Trigger actions and events with customizable styles.',
    category: 'primitives',
    props: [
      {
        name: 'variant',
        type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"',
        required: false,
        default: '"default"',
        description: 'Visual style variant',
      },
      {
        name: 'size',
        type: '"default" | "sm" | "lg" | "icon"',
        required: false,
        default: '"default"',
        description: 'Button size',
      },
      {
        name: 'asChild',
        type: 'boolean',
        required: false,
        default: 'false',
        description: 'Render as child element',
      },
    ],
  },
  {
    name: 'Card',
    slug: 'card',
    status: 'ready',
    path: '@/components/ui/card',
    description: 'Container for related content and actions.',
    category: 'primitives',
    props: [
      { name: 'className', type: 'string', required: false, description: 'Additional CSS classes' },
    ],
  },
  {
    name: 'Badge',
    slug: 'badge',
    status: 'ready',
    path: '@/components/ui/badge',
    description: 'Small labels for status, categories, or counts.',
    category: 'primitives',
    props: [
      {
        name: 'variant',
        type: '"default" | "secondary" | "destructive" | "outline"',
        required: false,
        default: '"default"',
        description: 'Badge style variant',
      },
    ],
  },
  {
    name: 'Skeleton',
    slug: 'skeleton',
    status: 'ready',
    path: '@/components/ui/skeleton',
    description: 'Placeholder loading state for content.',
    category: 'primitives',
    props: [
      { name: 'className', type: 'string', required: false, description: 'Dimensions and styling' },
    ],
  },

  // Forms
  {
    name: 'Input',
    slug: 'input',
    status: 'ready',
    path: '@/components/ui/input',
    description: 'Text input field for forms.',
    category: 'forms',
    props: [
      {
        name: 'type',
        type: 'string',
        required: false,
        default: '"text"',
        description: 'HTML input type',
      },
      { name: 'placeholder', type: 'string', required: false, description: 'Placeholder text' },
    ],
  },
  {
    name: 'Label',
    slug: 'label',
    status: 'ready',
    path: '@/components/ui/label',
    description: 'Accessible label for form controls.',
    category: 'forms',
    props: [
      { name: 'htmlFor', type: 'string', required: false, description: 'Associated input ID' },
    ],
  },
  {
    name: 'Form Field',
    slug: 'form-field',
    status: 'ready',
    path: '@/components/ui/form',
    description: 'Integrated form fields with React Hook Form and Zod validation.',
    category: 'forms',
    props: [
      {
        name: 'control',
        type: 'Control',
        required: true,
        description: 'Form control from useForm',
      },
      { name: 'name', type: 'string', required: true, description: 'Field name' },
      {
        name: 'render',
        type: '({ field }) => ReactNode',
        required: true,
        description: 'Render function',
      },
    ],
  },
  {
    name: 'Multi-Step Form',
    slug: 'multi-step-form',
    status: 'ready',
    path: '@/components/forms/multi-step-form',
    description: 'Wizard-style form with progress tracking, step validation, and navigation.',
    category: 'forms',
    props: [
      { name: 'steps', type: 'FormStep[]', required: true, description: 'Form steps array' },
      {
        name: 'form',
        type: 'UseFormReturn',
        required: true,
        description: 'React Hook Form instance',
      },
      {
        name: 'onSubmit',
        type: '(data: any) => void | Promise<void>',
        required: true,
        description: 'Submit handler',
      },
      {
        name: 'isSubmitting',
        type: 'boolean',
        required: false,
        default: 'false',
        description: 'Loading state',
      },
    ],
  },

  // Feedback
  {
    name: 'Theme Toggle',
    slug: 'theme-toggle',
    status: 'ready',
    path: '@/components/theme-toggle',
    description: 'Switch between light and dark modes.',
    category: 'feedback',
    props: [],
  },

  // Data Display
  {
    name: 'Table',
    slug: 'table',
    status: 'ready',
    path: '@/components/ui/table',
    description: 'Display tabular data with headers and rows.',
    category: 'data',
    props: [],
  },
  {
    name: 'Data Table',
    slug: 'data-table',
    status: 'ready',
    path: '@/components/ui/data-table',
    description: 'Advanced table with sorting, filtering, pagination, and row selection.',
    category: 'data',
    props: [
      {
        name: 'columns',
        type: 'ColumnDef[]',
        required: true,
        description: 'Column definitions',
      },
      { name: 'data', type: 'TData[]', required: true, description: 'Data array' },
      { name: 'searchKey', type: 'string', required: false, description: 'Column for search' },
      {
        name: 'loading',
        type: 'boolean',
        required: false,
        default: 'false',
        description: 'Show loading state',
      },
      {
        name: 'pageSize',
        type: 'number',
        required: false,
        default: '10',
        description: 'Initial page size',
      },
    ],
  },

  // Overlays
  {
    name: 'Dialog',
    slug: 'dialog',
    status: 'ready',
    path: '@/components/ui/dialog',
    description: 'Modal dialog for important content or actions.',
    category: 'overlay',
    props: [
      { name: 'open', type: 'boolean', required: false, description: 'Controlled open state' },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        required: false,
        description: 'Callback when open state changes',
      },
    ],
  },
  {
    name: 'Alert Dialog',
    slug: 'alert-dialog',
    status: 'ready',
    path: '@/components/ui/alert-dialog',
    description: 'Alert dialog requiring explicit user action to dismiss.',
    category: 'overlay',
    props: [
      { name: 'open', type: 'boolean', required: false, description: 'Controlled open state' },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        required: false,
        description: 'Callback when open state changes',
      },
    ],
  },
  {
    name: 'Modal System',
    slug: 'modals',
    status: 'ready',
    path: '@/components/modals',
    description:
      'Complete modal system with confirmation dialogs, form modals, and full-screen modals.',
    category: 'overlay',
    props: [
      { name: 'open', type: 'boolean', required: true, description: 'Open state' },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        required: true,
        description: 'State change handler',
      },
      { name: 'title', type: 'string', required: true, description: 'Modal title' },
      {
        name: 'variant',
        type: '"default" | "destructive" | "warning"',
        required: false,
        description: 'Confirmation variant',
      },
      {
        name: 'isLoading',
        type: 'boolean',
        required: false,
        description: 'Loading state',
      },
    ],
  },
  {
    name: 'Dropdown Menu',
    slug: 'dropdown-menu',
    status: 'ready',
    path: '@/components/ui/dropdown-menu',
    description: 'Menu that appears on click with a list of actions.',
    category: 'overlay',
    props: [],
  },

  // Custom Components
  {
    name: 'Deal Card',
    slug: 'deal-card',
    status: 'ready',
    path: '@/components/cards/deal-card',
    description: 'Card displaying deal summary with alignment score, status, and actions.',
    category: 'data',
    props: [
      { name: 'deal', type: 'Deal', required: true, description: 'Deal data object' },
      {
        name: 'onClick',
        type: '() => void',
        required: false,
        description: 'Card click callback',
      },
      { name: 'skeleton', type: 'boolean', required: false, description: 'Show loading state' },
    ],
  },
  {
    name: 'Startup Card',
    slug: 'startup-card',
    status: 'ready',
    path: '@/components/cards/startup-card',
    description: 'Card displaying startup profile with logo, metrics, and actions.',
    category: 'data',
    props: [
      {
        name: 'startup',
        type: 'Organization',
        required: true,
        description: 'Startup organization',
      },
      { name: 'teamSize', type: 'number', required: false, description: 'Team member count' },
      { name: 'foundingYear', type: 'number', required: false, description: 'Year founded' },
      { name: 'onClick', type: '() => void', required: false, description: 'Card click callback' },
      { name: 'skeleton', type: 'boolean', required: false, description: 'Show loading state' },
    ],
  },
  {
    name: 'Investment Card',
    slug: 'investment-card',
    status: 'ready',
    path: '@/components/cards/investment-card',
    description: 'Card displaying investment details with amount, valuation, and status.',
    category: 'data',
    props: [
      { name: 'investment', type: 'Investment', required: true, description: 'Investment data' },
      { name: 'startupName', type: 'string', required: false, description: 'Startup name' },
      { name: 'onClick', type: '() => void', required: false, description: 'Card click callback' },
      { name: 'skeleton', type: 'boolean', required: false, description: 'Show loading state' },
    ],
  },
  {
    name: 'Status Badge',
    slug: 'status-badge',
    status: 'skeleton',
    path: '@/components/status-badge',
    description: 'Badge showing deal or investment status with appropriate colors.',
    category: 'feedback',
    props: [
      { name: 'status', type: 'DealStatus', required: true, description: 'Deal status value' },
    ],
  },
  {
    name: 'Alignment Score',
    slug: 'alignment-score',
    status: 'skeleton',
    path: '@/components/alignment-score',
    description: 'Visual indicator of deal-fund alignment score.',
    category: 'data',
    props: [
      { name: 'score', type: 'number', required: true, description: 'Score 0-100' },
      {
        name: 'breakdown',
        type: 'object',
        required: false,
        description: 'Score breakdown by category',
      },
    ],
  },
  {
    name: 'User Avatar',
    slug: 'user-avatar',
    status: 'skeleton',
    path: '@/components/user-avatar',
    description: 'User profile avatar with fallback initials.',
    category: 'primitives',
    props: [
      { name: 'user', type: 'UserProfile', required: true, description: 'User profile data' },
      {
        name: 'size',
        type: '"sm" | "md" | "lg"',
        required: false,
        default: '"md"',
        description: 'Avatar size',
      },
    ],
  },
  {
    name: 'Navigation Sidebar',
    slug: 'nav-sidebar',
    status: 'skeleton',
    path: '@/components/nav-sidebar',
    description: 'Main navigation sidebar with links and user menu.',
    category: 'navigation',
    props: [
      { name: 'currentPath', type: 'string', required: true, description: 'Current route path' },
    ],
  },
  {
    name: 'Page Header',
    slug: 'page-header',
    status: 'skeleton',
    path: '@/components/page-header',
    description: 'Page header with title, description, and actions.',
    category: 'layout',
    props: [
      { name: 'title', type: 'string', required: true, description: 'Page title' },
      { name: 'description', type: 'string', required: false, description: 'Page description' },
      { name: 'actions', type: 'ReactNode', required: false, description: 'Action buttons' },
    ],
  },
  {
    name: 'Empty State',
    slug: 'empty-state',
    status: 'ready',
    path: '@/components/ui/empty-state',
    description: 'Placeholder when no content is available.',
    category: 'feedback',
    props: [
      { name: 'icon', type: 'LucideIcon', required: true, description: 'Icon to display' },
      { name: 'title', type: 'string', required: true, description: 'Empty state title' },
      { name: 'description', type: 'string', required: true, description: 'Helpful description' },
      { name: 'actionLabel', type: 'string', required: false, description: 'CTA button label' },
      { name: 'onAction', type: '() => void', required: false, description: 'Action callback' },
    ],
  },
  {
    name: 'Page Loader',
    slug: 'page-loader',
    status: 'ready',
    path: '@/components/ui/page-loader',
    description: 'Full-screen or inline loading spinner with optional message.',
    category: 'feedback',
    props: [
      { name: 'message', type: 'string', required: false, description: 'Loading message' },
      {
        name: 'fullScreen',
        type: 'boolean',
        required: false,
        default: 'true',
        description: 'Full screen vs inline',
      },
    ],
  },
  {
    name: 'Error Boundary',
    slug: 'error-boundary',
    status: 'ready',
    path: '@/components/ui/error-boundary',
    description: 'Catches React errors and displays fallback UI with retry option.',
    category: 'feedback',
    props: [
      { name: 'children', type: 'ReactNode', required: true, description: 'Children to wrap' },
      { name: 'fallback', type: 'ReactNode', required: false, description: 'Custom fallback UI' },
    ],
  },
  {
    name: 'Toaster',
    slug: 'toaster',
    status: 'ready',
    path: '@/components/ui/toaster',
    description: 'Toast notification system for success/error/info messages.',
    category: 'feedback',
    props: [],
  },
  {
    name: 'Skeleton Variants',
    slug: 'skeleton-variants',
    status: 'ready',
    path: '@/components/ui/skeleton-variants',
    description: 'Pre-built skeleton components for cards, tables, forms, and lists.',
    category: 'feedback',
    props: [
      {
        name: 'rows',
        type: 'number',
        required: false,
        default: '5',
        description: 'Number of rows',
      },
      {
        name: 'fields',
        type: 'number',
        required: false,
        default: '3',
        description: 'Number of fields',
      },
      {
        name: 'items',
        type: 'number',
        required: false,
        default: '5',
        description: 'Number of items',
      },
    ],
  },
  {
    name: 'Status Badge',
    slug: 'status-badge',
    status: 'ready',
    path: '@/components/badges/status-badge',
    description: 'Color-coded badges for deal status throughout the pipeline.',
    category: 'feedback',
    props: [
      { name: 'status', type: 'DealStatus', required: true, description: 'Deal status value' },
      {
        name: 'variant',
        type: '"solid" | "outline" | "subtle"',
        required: false,
        default: '"solid"',
        description: 'Visual style',
      },
      {
        name: 'showTooltip',
        type: 'boolean',
        required: false,
        default: 'true',
        description: 'Show description tooltip',
      },
    ],
  },
  {
    name: 'Priority Badge',
    slug: 'priority-badge',
    status: 'ready',
    path: '@/components/badges/priority-badge',
    description: 'Badges for task/deal priority (Critical, High, Medium, Low).',
    category: 'feedback',
    props: [
      {
        name: 'priority',
        type: '"critical" | "high" | "medium" | "low"',
        required: true,
        description: 'Priority level',
      },
      {
        name: 'variant',
        type: '"solid" | "outline" | "subtle"',
        required: false,
        default: '"solid"',
        description: 'Visual style',
      },
      {
        name: 'showIcon',
        type: 'boolean',
        required: false,
        default: 'true',
        description: 'Show priority icon',
      },
    ],
  },
  {
    name: 'Stage Badge',
    slug: 'stage-badge',
    status: 'ready',
    path: '@/components/badges/stage-badge',
    description: 'Badges for funding stages (Pre-Seed through IPO).',
    category: 'feedback',
    props: [
      {
        name: 'stage',
        type: 'FundingStage',
        required: true,
        description: 'Funding stage',
      },
      {
        name: 'variant',
        type: '"solid" | "outline" | "subtle"',
        required: false,
        default: '"solid"',
        description: 'Visual style',
      },
    ],
  },
  {
    name: 'Risk Badge',
    slug: 'risk-badge',
    status: 'ready',
    path: '@/components/badges/risk-badge',
    description: 'Badges for risk assessment levels.',
    category: 'feedback',
    props: [
      {
        name: 'risk',
        type: '"low" | "medium" | "high" | "critical"',
        required: true,
        description: 'Risk level',
      },
      {
        name: 'variant',
        type: '"solid" | "outline" | "subtle"',
        required: false,
        default: '"solid"',
        description: 'Visual style',
      },
      {
        name: 'showIcon',
        type: 'boolean',
        required: false,
        default: 'true',
        description: 'Show risk icon',
      },
    ],
  },
]

// Helper functions
export function getComponentBySlug(slug: string): ComponentMeta | undefined {
  return COMPONENT_REGISTRY.find((c) => c.slug === slug)
}

export function getComponentsByCategory(categoryId: string): ComponentMeta[] {
  return COMPONENT_REGISTRY.filter((c) => c.category === categoryId)
}

export function getComponentsByStatus(status: ComponentStatus): ComponentMeta[] {
  return COMPONENT_REGISTRY.filter((c) => c.status === status)
}

export function isComponentReady(slug: string): boolean {
  const component = getComponentBySlug(slug)
  return component?.status === 'ready'
}

export function getReadyCount(): number {
  return COMPONENT_REGISTRY.filter((c) => c.status === 'ready').length
}

export function getTotalCount(): number {
  return COMPONENT_REGISTRY.length
}

export function getStatusCounts(): Record<ComponentStatus, number> {
  return {
    ready: COMPONENT_REGISTRY.filter((c) => c.status === 'ready').length,
    draft: COMPONENT_REGISTRY.filter((c) => c.status === 'draft').length,
    skeleton: COMPONENT_REGISTRY.filter((c) => c.status === 'skeleton').length,
  }
}
