'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { investorNavItems, startupNavItems } from './sidebar'
import { useAuth } from '@/contexts/auth'

// ============================================================================
// Mobile Sidebar (Sheet)
// ============================================================================

interface MobileSidebarProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function MobileSidebar({ open, onOpenChange }: MobileSidebarProps) {
  const pathname = usePathname()
  const { user, isFounder } = useAuth()

  // Choose navigation items based on user role
  const navItems = isFounder ? startupNavItems : investorNavItems

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" data-testid="mobile-menu-btn">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0" data-testid="mobile-sidebar">
        <SheetHeader className="flex h-14 flex-row items-center border-b px-4">
          <Link href="/" className="flex items-center gap-2" onClick={() => onOpenChange?.(false)}>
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
            <SheetTitle className="text-lg font-semibold">Onesource</SheetTitle>
          </Link>
        </SheetHeader>

        {/* Role Badge */}
        {user && (
          <div className="border-b px-4 py-3">
            <div className="text-xs text-muted-foreground">Logged in as</div>
            <div className="text-sm font-medium truncate">{user.currentOrganization.name}</div>
            <div className="text-xs text-muted-foreground capitalize">
              {isFounder ? 'Startup' : 'Investor'}
            </div>
          </div>
        )}

        <nav className="space-y-1 p-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' &&
                item.href !== '/my-deals' &&
                pathname.startsWith(item.href))
            const Icon = item.icon

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange?.(false)}
                data-testid={`mobile-${item.testId}`}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  'hover:bg-accent hover:text-accent-foreground',
                  isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
