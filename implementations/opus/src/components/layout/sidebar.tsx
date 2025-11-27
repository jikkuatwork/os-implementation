'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Settings,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Upload,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/contexts/auth'

// ============================================================================
// Navigation Items
// ============================================================================

export interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  testId: string
}

// Investor/VC Navigation
export const investorNavItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    testId: 'nav-dashboard',
  },
  {
    label: 'Deals',
    href: '/deals',
    icon: FileText,
    testId: 'nav-deals',
  },
  {
    label: 'Portfolio',
    href: '/portfolio',
    icon: Briefcase,
    testId: 'nav-portfolio',
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
    testId: 'nav-settings',
  },
]

// Startup/Founder Navigation
export const startupNavItems: NavItem[] = [
  {
    label: 'My Deals',
    href: '/my-deals',
    icon: FolderOpen,
    testId: 'nav-my-deals',
  },
  {
    label: 'Analytics',
    href: '/my-deals/analytics',
    icon: LayoutDashboard,
    testId: 'nav-analytics',
  },
  {
    label: 'Submit Deal',
    href: '/submit/horizon-ventures',
    icon: Upload,
    testId: 'nav-submit-deal',
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
    testId: 'nav-settings',
  },
]

// ============================================================================
// Sidebar Component
// ============================================================================

interface SidebarProps {
  collapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
}

export function Sidebar({ collapsed = false, onCollapsedChange }: SidebarProps) {
  const pathname = usePathname()
  const { user, isFounder } = useAuth()

  // Choose navigation items based on user role
  const navItems = isFounder ? startupNavItems : investorNavItems

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        data-testid="sidebar"
        className={cn(
          'bg-muted/30 flex flex-col border-r transition-all duration-300',
          collapsed ? 'w-16' : 'w-64'
        )}
      >
        {/* Logo Section */}
        <div className="flex h-14 shrink-0 items-center border-b px-4">
          <Link href="/" className="flex items-center gap-2" data-testid="sidebar-logo">
            <div className="h-8 w-8 relative shrink-0">
              <Image 
                src="/logo/black.svg" 
                alt="Onesource Logo" 
                fill
                className="dark:hidden object-contain" 
              />
              <Image 
                src="/logo/white.svg" 
                alt="Onesource Logo" 
                fill
                className="hidden dark:block object-contain" 
              />
            </div>
            {!collapsed && <span className="text-lg font-semibold">Onesource</span>}
          </Link>
        </div>

        {/* Role Badge */}
        {!collapsed && user && (
          <div className="border-b px-4 py-2">
            <div className="text-xs text-muted-foreground">Logged in as</div>
            <div className="text-sm font-medium truncate">{user.currentOrganization.name}</div>
            <div className="text-xs text-muted-foreground capitalize">
              {isFounder ? 'Startup' : 'Investor'}
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-auto p-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' &&
                item.href !== '/my-deals' &&
                pathname.startsWith(item.href))
            const Icon = item.icon

            const linkContent = (
              <Link
                href={item.href}
                data-testid={item.testId}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  'hover:bg-accent hover:text-accent-foreground',
                  isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground',
                  collapsed && 'justify-center px-2'
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            )

            if (collapsed) {
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                  <TooltipContent side="right" className="font-medium">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              )
            }

            return <div key={item.href}>{linkContent}</div>
          })}
        </nav>

        {/* Collapse Button */}
        <Separator />
        <div className="shrink-0 p-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onCollapsedChange?.(!collapsed)}
                className={cn('w-full', collapsed ? 'px-2' : 'justify-start')}
                data-testid="sidebar-collapse-btn"
              >
                {collapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <>
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    <span>Collapse</span>
                  </>
                )}
              </Button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">Expand sidebar</TooltipContent>}
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  )
}
