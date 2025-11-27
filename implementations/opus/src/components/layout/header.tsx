'use client'

import { useAuth, MOCK_USERS } from '@/contexts/auth'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ThemeToggle } from '@/components/theme-toggle'
import { MobileSidebar } from './mobile-sidebar'
import { NotificationBell } from '@/components/notifications/notification-bell'
import { LogOut, Settings, User, Users } from 'lucide-react'

// ============================================================================
// Header Component
// ============================================================================

interface HeaderProps {
  mobileMenuOpen?: boolean
  onMobileMenuOpenChange?: (open: boolean) => void
}

export function Header({ mobileMenuOpen, onMobileMenuOpenChange }: HeaderProps) {
  const { user, logout, login, isAuthenticated } = useAuth()

  const initials = user?.profile
    ? `${user.profile.first_name?.[0] || ''}${user.profile.last_name?.[0] || ''}`
    : '?'

  return (
    <header
      className="bg-background flex h-14 shrink-0 items-center justify-between border-b px-4"
      data-testid="header"
    >
      {/* Left side - Mobile menu + breadcrumb area */}
      <div className="flex items-center gap-2">
        <MobileSidebar open={mobileMenuOpen} onOpenChange={onMobileMenuOpenChange} />
        {/* Future: Breadcrumbs can go here */}
      </div>

      {/* Right side - Theme toggle + Notifications + User menu */}
      <div className="flex items-center gap-2">
        <ThemeToggle />

        {isAuthenticated && user && <NotificationBell userId={user.id} />}

        {isAuthenticated && user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-9 w-9 rounded-full"
                data-testid="user-menu-btn"
              >
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56" data-testid="user-menu">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm leading-none font-medium">
                    {user.profile.first_name} {user.profile.last_name}
                  </p>
                  <p className="text-muted-foreground text-xs leading-none">
                    {user.currentOrganization.name}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />

              {/* Switch User (Dev Mode) */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger data-testid="switch-user-btn">
                  <Users className="mr-2 h-4 w-4" />
                  <span>Switch User (Demo)</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-64 max-h-[400px] overflow-y-auto">
                  <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground">
                    INVESTORS
                  </DropdownMenuLabel>
                  {MOCK_USERS.filter((u) => u.id.startsWith('user-vc') || u.id.startsWith('user-acc')).map((mockUser) => (
                    <DropdownMenuItem
                      key={mockUser.id}
                      onClick={() => login(mockUser.id)}
                      data-testid={`switch-user-${mockUser.id}`}
                      className={user?.id === mockUser.id ? 'bg-accent' : ''}
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">{mockUser.name}</span>
                        <span className="text-muted-foreground text-xs">
                          {mockUser.role} @ {mockUser.organization}
                        </span>
                      </div>
                    </DropdownMenuItem>
                  ))}

                  <DropdownMenuSeparator />

                  <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground">
                    STARTUPS
                  </DropdownMenuLabel>
                  {MOCK_USERS.filter((u) => u.id.startsWith('user-founder')).map((mockUser) => (
                    <DropdownMenuItem
                      key={mockUser.id}
                      onClick={() => login(mockUser.id)}
                      data-testid={`switch-user-${mockUser.id}`}
                      className={user?.id === mockUser.id ? 'bg-accent' : ''}
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">{mockUser.name}</span>
                        <span className="text-muted-foreground text-xs">
                          {mockUser.role} @ {mockUser.organization}
                        </span>
                      </div>
                    </DropdownMenuItem>
                  ))}

                  {MOCK_USERS.filter((u) => u.id.startsWith('user-admin')).length > 0 && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground">
                        ADMIN
                      </DropdownMenuLabel>
                      {MOCK_USERS.filter((u) => u.id.startsWith('user-admin')).map((mockUser) => (
                        <DropdownMenuItem
                          key={mockUser.id}
                          onClick={() => login(mockUser.id)}
                          data-testid={`switch-user-${mockUser.id}`}
                          className={user?.id === mockUser.id ? 'bg-accent' : ''}
                        >
                          <div className="flex flex-col">
                            <span className="font-medium">{mockUser.name}</span>
                            <span className="text-muted-foreground text-xs">
                              {mockUser.role} @ {mockUser.organization}
                            </span>
                          </div>
                        </DropdownMenuItem>
                      ))}
                    </>
                  )}
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuSeparator />

              <DropdownMenuItem data-testid="user-profile-btn">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>

              <DropdownMenuItem data-testid="user-settings-btn">
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={logout}
                className="text-destructive focus:text-destructive"
                data-testid="logout-btn"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button variant="outline" size="sm" data-testid="login-btn">
            Log in
          </Button>
        )}
      </div>
    </header>
  )
}
