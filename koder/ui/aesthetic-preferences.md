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

### Structure

```
src/styles/themes/
├── classic-trust.json    # Default theme - Royal blue + gold
├── ocean-breeze.json     # Fresh teal + coral
├── forest-dawn.json      # Natural green + warm amber
├── midnight-aurora.json  # Deep purple + electric cyan
└── index.ts              # Theme loader with switcher
```

### Available Themes

#### 1. Classic Trust (Default)
```json
{
  "name": "Classic Trust",
  "description": "Elegant banking with deep royal blue and champagne gold",
  "light": {
    "primary": "#1A4D8F",
    "primary-foreground": "#FFFFFF",
    "secondary": "#C5A572",
    "secondary-foreground": "#1A1A1A",
    "accent": "#3B82F6",
    "accent-foreground": "#FFFFFF",
    "background": "#FFFFFF",
    "foreground": "#1A1A1A",
    "muted": "#F3F4F6",
    "muted-foreground": "#6B7280",
    "border": "#E5E7EB",
    "success": "#10B981",
    "warning": "#F59E0B",
    "error": "#EF4444"
  },
  "dark": {
    "primary": "#3A6DB5",
    "primary-foreground": "#FFFFFF",
    "secondary": "#D4B483",
    "secondary-foreground": "#1A1A1A",
    "accent": "#60A5FA",
    "accent-foreground": "#000000",
    "background": "#0F172A",
    "foreground": "#F1F5F9",
    "muted": "#1E293B",
    "muted-foreground": "#94A3B8",
    "border": "#334155",
    "success": "#34D399",
    "warning": "#FBBF24",
    "error": "#F87171"
  }
}
```

#### 2. Ocean Breeze
```json
{
  "name": "Ocean Breeze",
  "description": "Fresh and energetic with teal waters and coral accents",
  "light": {
    "primary": "#0D9488",
    "primary-foreground": "#FFFFFF",
    "secondary": "#F97316",
    "secondary-foreground": "#FFFFFF",
    "accent": "#06B6D4",
    "accent-foreground": "#FFFFFF",
    "background": "#FAFAFA",
    "foreground": "#18181B",
    "muted": "#F4F4F5",
    "muted-foreground": "#71717A",
    "border": "#E4E4E7",
    "success": "#22C55E",
    "warning": "#EAB308",
    "error": "#EF4444"
  },
  "dark": {
    "primary": "#2DD4BF",
    "primary-foreground": "#042F2E",
    "secondary": "#FB923C",
    "secondary-foreground": "#431407",
    "accent": "#22D3EE",
    "accent-foreground": "#083344",
    "background": "#09090B",
    "foreground": "#FAFAFA",
    "muted": "#27272A",
    "muted-foreground": "#A1A1AA",
    "border": "#3F3F46",
    "success": "#4ADE80",
    "warning": "#FACC15",
    "error": "#F87171"
  }
}
```

#### 3. Forest Dawn
```json
{
  "name": "Forest Dawn",
  "description": "Natural and grounded with forest greens and warm amber sunrise",
  "light": {
    "primary": "#166534",
    "primary-foreground": "#FFFFFF",
    "secondary": "#D97706",
    "secondary-foreground": "#FFFFFF",
    "accent": "#65A30D",
    "accent-foreground": "#FFFFFF",
    "background": "#FEFCE8",
    "foreground": "#1C1917",
    "muted": "#FEF9C3",
    "muted-foreground": "#78716C",
    "border": "#E7E5E4",
    "success": "#16A34A",
    "warning": "#CA8A04",
    "error": "#DC2626"
  },
  "dark": {
    "primary": "#4ADE80",
    "primary-foreground": "#052E16",
    "secondary": "#FBBF24",
    "secondary-foreground": "#451A03",
    "accent": "#A3E635",
    "accent-foreground": "#1A2E05",
    "background": "#0C0A09",
    "foreground": "#FAFAF9",
    "muted": "#292524",
    "muted-foreground": "#A8A29E",
    "border": "#44403C",
    "success": "#22C55E",
    "warning": "#EAB308",
    "error": "#F87171"
  }
}
```

#### 4. Midnight Aurora
```json
{
  "name": "Midnight Aurora",
  "description": "Bold and modern with deep purple and electric cyan northern lights",
  "light": {
    "primary": "#7C3AED",
    "primary-foreground": "#FFFFFF",
    "secondary": "#06B6D4",
    "secondary-foreground": "#FFFFFF",
    "accent": "#EC4899",
    "accent-foreground": "#FFFFFF",
    "background": "#FFFFFF",
    "foreground": "#1E1B4B",
    "muted": "#EDE9FE",
    "muted-foreground": "#6B7280",
    "border": "#DDD6FE",
    "success": "#10B981",
    "warning": "#F59E0B",
    "error": "#EF4444"
  },
  "dark": {
    "primary": "#A78BFA",
    "primary-foreground": "#1E1B4B",
    "secondary": "#22D3EE",
    "secondary-foreground": "#083344",
    "accent": "#F472B6",
    "accent-foreground": "#500724",
    "background": "#0F0D1A",
    "foreground": "#F5F3FF",
    "muted": "#1E1B4B",
    "muted-foreground": "#A5B4FC",
    "border": "#312E81",
    "success": "#34D399",
    "warning": "#FBBF24",
    "error": "#F87171"
  }
}
```

### Theme Switcher Component

The showcase MUST include a prominent theme switcher that:
1. Shows all 4 themes as clickable options
2. Applies theme changes instantly (no page reload)
3. Persists selection in localStorage
4. Shows a preview swatch for each theme

### CSS Variables

Map theme JSON to Tailwind CSS variables in `globals.css`:

```css
:root {
  --primary: 213 68% 33%;          /* #1A4D8F */
  --primary-foreground: 0 0% 100%;
  --secondary: 37 35% 61%;          /* #C5A572 */
  /* ... etc */
}
```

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
