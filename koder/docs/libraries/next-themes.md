# next-themes Documentation

> Source: Context7 - /pacocoursey/next-themes
> Last Updated: 2025-11-26

## Overview

next-themes provides perfect dark mode for Next.js applications in just a few lines of code. It supports system preference detection and multiple custom themes with no flash on load.

## Installation

```bash
npm install next-themes
```

## Basic Setup

### 1. Configure Tailwind CSS

```js
// tailwind.config.js
module.exports = {
  darkMode: 'selector', // or 'class' for older Tailwind versions
  // ...
}
```

For custom selectors:
```js
// tailwind.config.js
module.exports = {
  darkMode: ['selector', '[data-mode="dark"]']
}
```

### 2. Add ThemeProvider

For Next.js App Router:

```jsx
// app/layout.jsx
import { ThemeProvider } from 'next-themes'

export default function Layout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

For Pages Router:

```tsx
// pages/_app.tsx
import { ThemeProvider } from 'next-themes'

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class">
      <Component {...pageProps} />
    </ThemeProvider>
  )
}

export default MyApp
```

**Important**: Add `suppressHydrationWarning` to `<html>` to prevent hydration mismatch warnings.

## ThemeProvider Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `attribute` | `'class'` \| `'data-*'` | `'data-theme'` | HTML attribute to set theme |
| `defaultTheme` | `string` | `'system'` | Default theme on first visit |
| `enableSystem` | `boolean` | `true` | Use system preference |
| `themes` | `string[]` | `['light', 'dark']` | Available themes |
| `storageKey` | `string` | `'theme'` | localStorage key |
| `forcedTheme` | `string` | - | Force a specific theme |

## useTheme Hook

```jsx
'use client'
import { useTheme } from 'next-themes'

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()

  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Resolved theme: {resolvedTheme}</p>
      <button onClick={() => setTheme('light')}>Light</button>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('system')}>System</button>
    </div>
  )
}
```

### Hook Return Values

| Value | Type | Description |
|-------|------|-------------|
| `theme` | `string` | Current theme name (may be 'system') |
| `setTheme` | `(theme: string) => void` | Function to change theme |
| `resolvedTheme` | `string` | Actual theme applied ('light' or 'dark') |
| `themes` | `string[]` | List of available themes |
| `systemTheme` | `string` | OS preference ('light' or 'dark') |

**Note**: `resolvedTheme` is useful when `theme` is 'system' - it tells you what theme is actually being displayed.

## Theme Toggle Component

Basic toggle:

```jsx
'use client'
import { useTheme } from 'next-themes'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded"
      onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
    >
      Toggle Theme
    </button>
  )
}
```

## Using with Tailwind CSS

Apply dark mode styles with the `dark:` prefix:

```jsx
function Component() {
  return (
    <div className="bg-white dark:bg-black">
      <h1 className="text-black dark:text-white">Hello</h1>
      <p className="text-gray-800 dark:text-gray-200">Content</p>
    </div>
  )
}
```

## System Preference

Enable automatic system preference detection:

```jsx
<ThemeProvider defaultTheme="system" enableSystem={true}>
  {children}
</ThemeProvider>
```

This respects the user's OS dark/light mode preference.

## Multiple Custom Themes

```jsx
<ThemeProvider
  attribute="class"
  themes={['light', 'dark', 'ocean', 'forest', 'midnight']}
  defaultTheme="light"
>
  {children}
</ThemeProvider>
```

Then create CSS for each theme:

```css
/* globals.css */
:root {
  --background: #ffffff;
  --foreground: #000000;
}

.dark {
  --background: #000000;
  --foreground: #ffffff;
}

.ocean {
  --background: #0f172a;
  --foreground: #e2e8f0;
  --primary: #06b6d4;
}

.forest {
  --background: #14532d;
  --foreground: #dcfce7;
  --primary: #22c55e;
}
```

## Avoiding Hydration Mismatch

The `useTheme` hook returns `undefined` on the server. To avoid hydration errors:

```jsx
'use client'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  // Only render after mounting to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null // or a skeleton/placeholder
  }

  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  )
}
```

## Conditional Styling with resolvedTheme

```jsx
'use client'
import { useTheme } from 'next-themes'

function ThemedImage() {
  const { resolvedTheme } = useTheme()

  return (
    <img
      src={resolvedTheme === 'dark' ? '/logo-dark.svg' : '/logo-light.svg'}
      alt="Logo"
    />
  )
}
```

Or with inline styles:

```jsx
const { resolvedTheme } = useTheme()

<div style={{ color: resolvedTheme === 'dark' ? 'white' : 'black' }}>
  Themed content
</div>
```

## Force Theme on Specific Pages

```jsx
// app/special-page/page.jsx
import { useTheme } from 'next-themes'
import { useEffect } from 'react'

export default function SpecialPage() {
  const { setTheme } = useTheme()

  useEffect(() => {
    setTheme('dark') // Force dark theme on this page
  }, [setTheme])

  return <div>Always dark page</div>
}
```

Or use `forcedTheme` in the provider for specific routes.
