# UI Aesthetic Preferences

> Visual source of truth for LLM agents building UI components.
> Reference the `/showcase` page for live examples.

--------------------------------------------------------------------------------

## 1. Philosophy

### Core Principles

| Principle | Meaning |
|-----------|---------|
| Minimal | Remove everything that isn't essential |
| Elegant | Refined, not flashy; quality over decoration |
| Beautiful | Attention to spacing, alignment, typography |
| Form follows function | UI serves the task, never the other way around |
| Native feel | Should feel like a desktop app, not a website |

### Build to Delight ✨

**This is the most important principle.** Every UI you build should make the user smile.

| Aspect | What it means |
|--------|---------------|
| **Welcoming** | Landing pages should feel like a warm invitation, not a blank slate |
| **Playful** | Include interactive elements that reward curiosity (theme switchers, animations) |
| **Informative** | Always tell the user what's happening - progress, status, next steps |
| **Personality** | Each agent's implementation should have character - you're not robots |
| **Surprising** | Add small delights - micro-interactions, easter eggs, clever copy |

**Examples of delight:**
- A landing page that explains what we're building with enthusiasm
- A showcase that feels like a playground, not a reference doc
- Progress indicators that celebrate milestones
- Theme switcher that lets users play with colors instantly
- Animated transitions that feel satisfying
- 1-2 custom components that show creativity beyond the basics

**Anti-patterns (avoid these):**
- Blank pages with just "Welcome"
- Gray/neutral color schemes that feel corporate and lifeless
- Static, boring component showcases
- No personality in copy or interactions
- Missing context about what the user is looking at

--------------------------------------------------------------------------------

## 2. Core Requirements

- **No layout janks** - Layout must be stable, no shifting content
- **No page scrolls** - Only panels/content areas scroll, not the whole page
- **Full viewport** - Application fills 100vh and 100vw
- **Responsive** - Works on mobile, tablet, desktop
- **Accessible** - WCAG 2.1 AA compliant
- **PWA** - Installable, works offline for cached data
- **Configurable theme** - Theme loaded from separate JSON file

--------------------------------------------------------------------------------

## 3. Component Library

| Aspect | Choice |
|--------|--------|
| Base library | shadcn/ui |
| Icons | Lucide React (consistent with shadcn) |
| Custom components | Must match shadcn visual language exactly |

**When building custom components:**
- Copy shadcn patterns (border-radius, shadows, transitions)
- Use same color CSS variables
- Match interaction patterns (focus rings, hover states)

--------------------------------------------------------------------------------

## 4. Theme System

Uses **shadcn/ui's official theming** with next-themes for light/dark mode.

### Setup

shadcn/ui initialization creates the theme structure automatically:

```bash
# During shadcn init, select a base color (recommended: Slate)
npx shadcn@latest init --style new-york --base-color slate -y

# Install next-themes for dark mode
npm install next-themes
```

### Theme Selection

Use a pre-built theme from `koder/docs/libraries/themes/`:

| Theme | File | Personality |
|-------|------|-------------|
| **Yellow** | `yellow.css` | Warm, inviting, delightful ✨ |

**Recommendation for OneSource:** Use **Yellow** - warm and welcoming for a VC platform.

```bash
# After shadcn init, copy the theme
cp koder/docs/libraries/themes/yellow.css src/app/globals.css
```

*More themes (blue, green, orange) can be added from [ui.shadcn.com/themes](https://ui.shadcn.com/themes)*

### CSS Variables (OKLCH Format)

shadcn uses OKLCH color format in `globals.css`. Here's the Yellow theme:

```css
/* See koder/docs/libraries/themes/yellow.css for full theme */
:root {
  --radius: 0.65rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.141 0.005 285.823);
  --primary: oklch(0.852 0.199 91.936);        /* Yellow/amber */
  --primary-foreground: oklch(0.421 0.095 57.708);
  --destructive: oklch(0.577 0.245 27.325);
  /* ... see themes/yellow.css for complete variables */
}

.dark {
  --background: oklch(0.141 0.005 285.823);
  --foreground: oklch(0.985 0 0);
  --primary: oklch(0.795 0.184 86.047);
  --primary-foreground: oklch(0.421 0.095 57.708);
  /* ... see themes/yellow.css for complete variables */
}
```

### Adding Custom Colors

To add status colors (success, warning, error), extend the theme:

```css
/* Add to globals.css */
:root {
  --success: oklch(0.627 0.194 149.214);
  --success-foreground: oklch(0.982 0.018 155.826);
  --warning: oklch(0.769 0.188 70.08);
  --warning-foreground: oklch(0.279 0.077 45.635);
  --error: oklch(0.577 0.245 27.325);
  --error-foreground: oklch(0.985 0 0);
}

.dark {
  --success: oklch(0.765 0.177 163.223);
  --success-foreground: oklch(0.179 0.05 158.254);
  --warning: oklch(0.852 0.199 91.936);
  --warning-foreground: oklch(0.279 0.077 45.635);
  --error: oklch(0.704 0.191 22.216);
  --error-foreground: oklch(0.985 0 0);
}

/* Register with Tailwind v4 */
@theme inline {
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-error: var(--error);
  --color-error-foreground: var(--error-foreground);
}
```

### Theme Provider Setup

```tsx
// app/layout.tsx
import { ThemeProvider } from 'next-themes'

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### Theme Toggle Component

```tsx
'use client'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
```

### Documentation Reference

See `koder/docs/libraries/` for detailed documentation:
- `shadcn-theming-official.md` - Complete CSS variables for all base colors
- `next-themes.md` - Theme provider setup and hooks

--------------------------------------------------------------------------------

## 5. Spacing System

Use Tailwind spacing scale consistently:

| Context | Spacing |
|---------|---------|
| Page padding (desktop) | `p-6` or `p-8` |
| Page padding (mobile) | `p-4` |
| Section gap | `space-y-8` |
| Card padding | `p-4` or `p-6` |
| Component gaps | `gap-4` |
| Inline elements | `gap-2` |
| Form field spacing | `space-y-4` |

--------------------------------------------------------------------------------

## 6. Typography

### Font Stack

```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

### Scale

| Element | Class | Weight |
|---------|-------|--------|
| Page title | `text-2xl` or `text-3xl` | `font-bold` |
| Section heading | `text-xl` | `font-semibold` |
| Card title | `text-lg` | `font-semibold` |
| Body text | `text-sm` or `text-base` | `font-normal` |
| Small/caption | `text-xs` | `font-normal` |
| Muted text | any + `text-muted-foreground` | - |

### Rules

- Never use text larger than `text-3xl` except hero sections
- Always use `font-semibold` for headings, never `font-bold` except page titles
- Use `text-muted-foreground` for secondary information

--------------------------------------------------------------------------------

## 7. Component Patterns

### Buttons

```tsx
// Primary action (main CTA)
<Button>Submit</Button>

// Secondary action
<Button variant="secondary">Save Draft</Button>

// Outline (less emphasis)
<Button variant="outline">Cancel</Button>

// Ghost (minimal, often with icons)
<Button variant="ghost" size="icon">
  <Settings className="h-4 w-4" />
</Button>

// Destructive
<Button variant="destructive">Delete</Button>
```

**Placement rules:**
- Primary button on the right in forms
- Destructive actions require confirmation
- Ghost buttons for icon-only actions

### Forms

```tsx
<div className="space-y-4">
  <div className="space-y-2">
    <Label htmlFor="name">Company Name <span className="text-error">*</span></Label>
    <Input id="name" placeholder="Enter company name" />
    <p className="text-xs text-muted-foreground">This will be displayed publicly</p>
  </div>

  {/* Error state */}
  <div className="space-y-2">
    <Label htmlFor="email">Email</Label>
    <Input id="email" className="border-error" />
    <p className="text-xs text-error">Please enter a valid email address</p>
  </div>
</div>
```

**Form rules:**
- Labels always above inputs
- Required fields marked with red asterisk
- Help text in `text-muted-foreground` below label
- Error text in `text-error` below input

### Cards

```tsx
// Basic card
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Optional description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
  <CardFooter>
    {/* Actions */}
  </CardFooter>
</Card>

// Clickable card
<Card className="cursor-pointer hover:border-primary transition-colors">
  {/* ... */}
</Card>
```

### Tables

```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead className="font-medium text-muted-foreground">Name</TableHead>
      <TableHead className="font-medium text-muted-foreground">Status</TableHead>
      <TableHead className="text-right font-medium text-muted-foreground">Actions</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow className="hover:bg-muted/50">
      <TableCell>Company Name</TableCell>
      <TableCell><Badge variant="success">Active</Badge></TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="icon">...</Button>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
```

**Table rules:**
- Header text in `text-muted-foreground`
- Row hover: `hover:bg-muted/50`
- Actions column right-aligned
- Use skeleton rows for loading

### Badges (Status)

| Status | Variant | Color |
|--------|---------|-------|
| draft | `secondary` | gray |
| submitted | `default` | primary |
| new | `default` | primary |
| reviewing | `warning` | yellow/amber |
| pass | `destructive` | red |
| meeting_scheduled | `success` | green |
| partner_review | `accent` | purple/accent |
| investment | `success` | green |

```tsx
<Badge variant="success">Investment</Badge>
<Badge variant="warning">Reviewing</Badge>
<Badge variant="destructive">Pass</Badge>
```

### Empty States

```tsx
<div className="flex flex-col items-center justify-center py-12 text-center">
  <div className="rounded-full bg-muted p-3 mb-4">
    <FileText className="h-6 w-6 text-muted-foreground" />
  </div>
  <h3 className="text-lg font-semibold mb-1">No deals yet</h3>
  <p className="text-sm text-muted-foreground mb-4 max-w-sm">
    Get started by submitting your first deal to the platform.
  </p>
  <Button>Submit a Deal</Button>
</div>
```

### Loading States

```tsx
// Skeleton for text
<Skeleton className="h-4 w-[200px]" />

// Skeleton for card
<Card>
  <CardHeader>
    <Skeleton className="h-6 w-[150px]" />
    <Skeleton className="h-4 w-[250px]" />
  </CardHeader>
  <CardContent>
    <Skeleton className="h-20 w-full" />
  </CardContent>
</Card>

// Spinner for actions
<Button disabled>
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  Loading...
</Button>
```

**Loading rules:**
- Skeleton should match content shape
- Never block entire page for small loads
- Show spinner on buttons during submission

--------------------------------------------------------------------------------

## 8. Layout Patterns

### Full Viewport Layout (No Page Scroll)

```tsx
// Root layout - locks to viewport
<div className="h-screen w-screen overflow-hidden flex">
  {/* Sidebar - fixed */}
  <aside className="w-64 border-r bg-muted/30 flex flex-col shrink-0">
    {/* ... */}
  </aside>

  {/* Main area - this scrolls */}
  <main className="flex-1 flex flex-col overflow-hidden">
    <header className="border-b bg-background shrink-0 px-6 py-4">
      {/* Page header - sticky */}
    </header>
    <div className="flex-1 overflow-auto p-6">
      {/* Content - scrollable area */}
    </div>
  </main>
</div>
```

**Key rules:**
- Root is `h-screen overflow-hidden`
- Only content panels scroll (`overflow-auto`)
- Headers/sidebars are fixed (`shrink-0`)

### Sidebar

```tsx
<aside className="w-64 border-r bg-muted/30 flex flex-col">
  {/* Logo */}
  <div className="p-4 border-b shrink-0">
    <Logo />
  </div>

  {/* Navigation - scrollable if needed */}
  <nav className="flex-1 p-2 overflow-auto">
    <NavItem icon={Home} label="Dashboard" href="/" />
    <NavItem icon={Briefcase} label="Deals" href="/deals" />
    {/* ... */}
  </nav>

  {/* User menu - fixed at bottom */}
  <div className="p-4 border-t shrink-0">
    <UserMenu />
  </div>
</aside>
```

### Page Header

```tsx
<div className="flex items-center justify-between">
  <div>
    <h1 className="text-2xl font-bold">Page Title</h1>
    <p className="text-sm text-muted-foreground">Optional description</p>
  </div>
  <div className="flex items-center gap-2">
    <Button variant="outline">Secondary</Button>
    <Button>Primary Action</Button>
  </div>
</div>
```

### Responsive Breakpoints

| Breakpoint | Width | Behavior |
|------------|-------|----------|
| `sm` | 640px | Stack to single column |
| `md` | 768px | Sidebar collapses to icons or drawer |
| `lg` | 1024px | Full layout |
| `xl` | 1280px | Max content width |

--------------------------------------------------------------------------------

## 9. Animation & Transitions

### Defaults

```css
/* Standard transition for hover states */
transition-colors

/* For size/position changes */
transition-all duration-200
```

### Motion Rules

- Use `transition-colors` for hover/focus states
- Use `animate-spin` only for loading spinners
- Avoid motion for decorative purposes
- Respect `prefers-reduced-motion`
- No layout shifts (CLS = 0)

--------------------------------------------------------------------------------

## 10. Accessibility

### Focus States

All interactive elements must have visible focus:

```tsx
<Button className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
```

shadcn components include this by default.

### Color Contrast

- Body text on background: minimum 4.5:1 ratio
- Large text: minimum 3:1 ratio
- Never use color alone to convey meaning

### Labels

- All inputs must have associated labels
- Icon-only buttons must have `aria-label`
- Use semantic HTML (`<nav>`, `<main>`, `<aside>`)

### Keyboard Navigation

- All interactive elements must be keyboard accessible
- Logical tab order
- Escape closes modals/dropdowns

--------------------------------------------------------------------------------

## 11. PWA Requirements

- Manifest file with app name, icons, theme color
- Service worker for offline support
- Splash screen for iOS/Android
- App icons in all required sizes

**Required assets (request from user):**
- App icon (512x512 PNG)
- Favicon (32x32, 16x16)
- Apple touch icon (180x180)
- Social preview image (1200x630)
- Logo SVG

--------------------------------------------------------------------------------

## 12. Visual Reference

Open `/showcase` in development to see all patterns implemented:

```
http://localhost:3000/showcase
```

Sections:
1. **Colors** - Theme color palette
2. **Typography** - All text styles
3. **Buttons** - All variants and sizes
4. **Inputs** - Form controls with states
5. **Badges** - Status badges for all deal statuses
6. **Cards** - Card variations
7. **Tables** - Data table with sorting
8. **States** - Empty, loading, error patterns
9. **Layout** - Sidebar and page structure preview

--------------------------------------------------------------------------------

*Last updated: 2025-11-26*
