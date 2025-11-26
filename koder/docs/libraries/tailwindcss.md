# Tailwind CSS Documentation

> Source: Context7 - /websites/tailwindcss
> Last Updated: 2025-11-26

## Overview

Tailwind CSS is a utility-first CSS framework for rapidly building custom user interfaces. It generates CSS by scanning your HTML, JavaScript components, and templates for class names.

## Core Concepts

### Utility-First Approach

Apply styles directly in your markup using utility classes:

```html
<div class="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg">
  <img class="size-12 shrink-0" src="/img/logo.svg" alt="Logo" />
  <div>
    <div class="text-xl font-medium text-black">ChitChat</div>
    <p class="text-gray-500">You have a new message!</p>
  </div>
</div>
```

## Common Utility Classes

### Layout

| Class | Description |
|-------|-------------|
| `flex` | Display flex |
| `grid` | Display grid |
| `block` | Display block |
| `hidden` | Display none |
| `items-center` | Align items center |
| `justify-center` | Justify content center |
| `gap-4` | Gap between items |

### Spacing

| Class | Description |
|-------|-------------|
| `p-4` | Padding all sides |
| `px-4` | Padding horizontal |
| `py-4` | Padding vertical |
| `m-4` | Margin all sides |
| `mx-auto` | Margin horizontal auto (centering) |
| `space-x-4` | Horizontal space between children |

### Sizing

| Class | Description |
|-------|-------------|
| `w-full` | Width 100% |
| `h-screen` | Height 100vh |
| `max-w-sm` | Max width small |
| `size-12` | Width and height 3rem |
| `min-h-screen` | Min height 100vh |

### Typography

| Class | Description |
|-------|-------------|
| `text-xl` | Font size extra large |
| `font-bold` | Font weight bold |
| `text-gray-500` | Text color gray-500 |
| `text-center` | Text align center |
| `uppercase` | Text transform uppercase |

### Colors & Background

| Class | Description |
|-------|-------------|
| `bg-white` | Background white |
| `bg-blue-500` | Background blue-500 |
| `text-white` | Text color white |
| `border-gray-200` | Border color gray-200 |

### Borders & Effects

| Class | Description |
|-------|-------------|
| `rounded-xl` | Border radius extra large |
| `border` | Border width 1px |
| `shadow-lg` | Large box shadow |
| `outline` | Outline |

## State Variants

### Hover States

```html
<button class="bg-sky-500 hover:bg-sky-700">
  Save changes
</button>
```

Generated CSS:
```css
.hover\:bg-sky-700 {
  &:hover {
    background-color: var(--color-sky-700);
  }
}
```

### Focus States

```html
<input class="border-gray-300 focus:border-blue-500 focus:ring-2">
```

### Active States

```html
<button class="bg-blue-500 active:bg-blue-700">Click me</button>
```

### Dark Mode

```html
<div class="bg-white dark:bg-slate-800">
  <p class="text-gray-700 dark:text-gray-300">Content</p>
</div>
```

## Responsive Design

Breakpoint prefixes for responsive design:

| Prefix | Min Width |
|--------|-----------|
| `sm:` | 640px |
| `md:` | 768px |
| `lg:` | 1024px |
| `xl:` | 1280px |
| `2xl:` | 1536px |

```html
<div class="w-full md:w-1/2 lg:w-1/3">
  Responsive width
</div>
```

## Combining Variants

Chain multiple variants for complex conditions:

```html
<button class="dark:lg:hover:bg-indigo-600">
  Complex variant button
</button>
```

## Text Decoration

```html
<p class="underline decoration-solid">Solid underline</p>
<p class="underline decoration-double">Double underline</p>
<p class="underline decoration-dotted">Dotted underline</p>
<p class="underline decoration-dashed">Dashed underline</p>
<p class="underline decoration-wavy">Wavy underline</p>
```

## Important Modifier

Force a utility with `!important`:

```html
<div class="bg-teal-500 bg-red-500!">
  Red wins with !important
</div>
```

## Dynamic Values with CSS Variables

### In React/JSX

```jsx
export function BrandedButton({ buttonColor, buttonColorHover, textColor, children }) {
  return (
    <button
      style={{
        "--bg-color": buttonColor,
        "--bg-color-hover": buttonColorHover,
        "--text-color": textColor,
      }}
      className="bg-(--bg-color) text-(--text-color) hover:bg-(--bg-color-hover) rounded-md px-3 py-1.5"
    >
      {children}
    </button>
  );
}
```

### Direct Style Prop

```jsx
export function BrandedButton({ buttonColor, textColor, children }) {
  return (
    <button
      style={{
        backgroundColor: buttonColor,
        color: textColor,
      }}
      className="rounded-md px-3 py-1.5 font-medium"
    >
      {children}
    </button>
  );
}
```

## Common Patterns

### Navigation Bar

```html
<nav class="flex justify-center space-x-4">
  <a href="/dashboard" class="font-bold rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">
    Home
  </a>
  <a href="/team" class="font-bold rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">
    Team
  </a>
  <a href="/projects" class="font-bold rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900">
    Projects
  </a>
</nav>
```

### Card Component

```html
<div class="max-w-sm rounded-xl bg-white p-6 shadow-lg">
  <h2 class="text-xl font-bold text-gray-900">Card Title</h2>
  <p class="mt-2 text-gray-600">Card description goes here.</p>
  <button class="mt-4 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
    Action
  </button>
</div>
```

### Centered Content

```html
<div class="flex min-h-screen items-center justify-center">
  <div class="text-center">
    <h1 class="text-4xl font-bold">Centered Content</h1>
  </div>
</div>
```
