# Library Documentation

> Auto-generated documentation from Context7 MCP
> Last Updated: 2025-11-26

This directory contains documentation for the core libraries used in the OneSource project.

## Stack Overview

| Layer | Technology | Documentation |
|-------|------------|---------------|
| Framework | Next.js 14+ (App Router) | [nextjs-app-router.md](./nextjs-app-router.md) |
| UI Library | React 19 | [react.md](./react.md) |
| Styling | Tailwind CSS | [tailwindcss.md](./tailwindcss.md) |
| Theming | next-themes | [next-themes.md](./next-themes.md) |
| Components | shadcn/ui | [shadcn-ui.md](./shadcn-ui.md) |
| Theme Presets | OKLCH CSS Variables | [themes/](./themes/) (use yellow.css) |
| Primitives | Radix UI | [radix-ui.md](./radix-ui.md) |
| Backend | Supabase | [supabase.md](./supabase.md) |

## Quick Reference

### Next.js App Router
- File-system based routing in `/app` directory
- Server Components by default, `'use client'` for client components
- Layouts, loading states, error boundaries

### Tailwind CSS
- Utility-first CSS framework
- Responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`
- State variants: `hover:`, `focus:`, `dark:`

### shadcn/ui
- Copy-paste component library
- Install with: `npx shadcn@latest add <component>`
- Built on Radix UI + Tailwind CSS
- Use `themes/yellow.css` for warm, delightful colors

### React
- `useState` for state management
- `useEffect` for side effects
- `useReducer` for complex state
- Custom hooks for reusable logic

### Radix UI
- Unstyled, accessible primitives
- Compound component pattern
- `asChild` prop for composition

### next-themes
- `ThemeProvider` with `attribute="class"` for Tailwind
- `useTheme()` hook returns `theme`, `setTheme`, `resolvedTheme`
- Add `suppressHydrationWarning` to `<html>`
- Use `mounted` state to avoid hydration mismatch

### Supabase
- PostgreSQL database with RLS
- Authentication (email, OAuth, magic links)
- Storage with access policies
- Real-time subscriptions

## Context7 Library IDs

For fetching updated documentation:

| Library | Context7 ID |
|---------|-------------|
| Next.js App Router | `/websites/nextjs_app` |
| Tailwind CSS | `/websites/tailwindcss` |
| next-themes | `/pacocoursey/next-themes` |
| shadcn/ui | `/websites/ui_shadcn` |
| Supabase | `/supabase/supabase` |
| React | `/websites/react_dev` |
| Radix UI | `/websites/radix-ui-primitives` |
