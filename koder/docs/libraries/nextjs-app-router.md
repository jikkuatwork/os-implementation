# Next.js App Router Documentation

> Source: Context7 - /websites/nextjs_app
> Last Updated: 2025-11-26

## Overview

The Next.js App Router is the modern approach for building Next.js applications with enhanced features including Server Components, file-system based routing, layouts, and more.

## Installation

```bash
npx create-next-app@latest my-app
```

## Project Structure

```
my-app/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   ├── about/
│   │   └── page.js        # About page
│   └── api/
│       └── route.js       # API route
├── public/                # Static assets
├── package.json
└── next.config.js         # Configuration
```

## File-System Conventions

### Core Files

| File | Purpose |
|------|---------|
| `page.js` | Define UI for a route segment (required for public routes) |
| `layout.js` | Share UI across multiple pages |
| `error.js` | Error boundary for route segment |
| `loading.js` | Suspense boundary for loading states |
| `not-found.js` | Custom 404 page for route segment |
| `middleware.js` | Run code before request is processed |
| `route.js` | Create API endpoints |

### Directives

| Directive | Purpose |
|-----------|---------|
| `'use client'` | Mark component as Client Component (enables browser APIs, hooks) |
| `'use server'` | Mark function as Server Function (database access, sensitive ops) |
| `'use cache'` | Enable caching for Server Component |

## Routing

### Basic Routing

Files in the `app` directory automatically become routes:

```
app/
  page.js           # → /
  about/
    page.js         # → /about
  blog/
    page.js         # → /blog
```

### Dynamic Routes

```
app/
  users/
    [id]/
      page.js       # → /users/123
  posts/
    [...slug]/
      page.js       # → /posts/a/b/c (catch-all)
  docs/
    [[...slug]]/
      page.js       # → /docs or /docs/a/b (optional catch-all)
```

### Accessing Dynamic Parameters

```jsx
// Server Component
export default function Post({ params }) {
  return <h1>Post {params.id}</h1>
}

// Client Component
'use client'
import { useParams } from 'next/navigation'

export default function Component() {
  const params = useParams()
  return <p>ID: {params.id}</p>
}
```

## Layouts

### Root Layout (Required)

```typescript
// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

### Nested Layouts

```typescript
// app/dashboard/layout.tsx
export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard">
      <nav>Navigation</nav>
      <main>{children}</main>
    </div>
  )
}
```

### Import Global Styles

```javascript
// app/layout.js
import '../styles/globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

## API Routes

```javascript
// app/api/users/route.js
export async function GET(request) {
  return Response.json({ users: [] })
}

export async function POST(request) {
  const data = await request.json()
  return Response.json({ success: true })
}
```

Supported methods: `GET`, `POST`, `PUT`, `DELETE`, `PATCH`, `HEAD`, `OPTIONS`

## Navigation

### Link Component

```jsx
import Link from 'next/link'

export default function Nav() {
  return (
    <nav>
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/about">About</Link>
    </nav>
  )
}
```

### Programmatic Navigation

```jsx
'use client'
import { useRouter } from 'next/navigation'

export default function Component() {
  const router = useRouter()

  return (
    <button onClick={() => router.push('/dashboard')}>
      Go to Dashboard
    </button>
  )
}
```

## Advanced Patterns

### Parallel Routes

Render multiple routes simultaneously in the same layout:

```
app/
  dashboard/
    @sidebar/
      page.js
    @content/
      page.js
    layout.js
```

```jsx
// app/dashboard/layout.js
export default function DashboardLayout({
  children,
  sidebar,
  content
}) {
  return (
    <div>
      {sidebar}
      {content}
      {children}
    </div>
  )
}
```

### Loading States

```jsx
// app/dashboard/loading.js
export default function Loading() {
  return <div>Loading...</div>
}
```

### Error Handling

```jsx
// app/dashboard/error.js
'use client'

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  )
}
```

## Server vs Client Components

- **Server Components** (default): Better performance, direct database access, smaller bundles
- **Client Components** (`'use client'`): Interactivity, browser APIs, hooks like useState/useEffect

```jsx
// Server Component (default)
async function ServerComponent() {
  const data = await fetchData() // Direct data fetching
  return <div>{data}</div>
}

// Client Component
'use client'
function ClientComponent() {
  const [state, setState] = useState(0)
  return <button onClick={() => setState(s => s + 1)}>{state}</button>
}
```
