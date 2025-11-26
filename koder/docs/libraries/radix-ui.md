# Radix UI Primitives Documentation

> Source: Context7 - /websites/radix-ui-primitives
> Last Updated: 2025-11-26

## Overview

Radix Primitives is an open-source UI component library for building high-quality, accessible design systems and web apps. Components are unstyled, accessible, and highly customizable.

## Installation

### Install All Primitives (Recommended)

```bash
npm install radix-ui
```

### Install Individual Primitives

```bash
npm install @radix-ui/react-dialog
npm install @radix-ui/react-dropdown-menu
npm install @radix-ui/react-tooltip
```

## Import Patterns

### From Main Package

```javascript
import { Dialog, DropdownMenu, Tooltip } from "radix-ui"
```

### From Individual Packages

```javascript
import * as Dialog from '@radix-ui/react-dialog'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
```

## Core Concepts

### Compound Components

Radix uses compound components pattern:

```jsx
import { Dialog } from "radix-ui"

function MyDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Open</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay />
        <Dialog.Content>
          <Dialog.Title>Dialog Title</Dialog.Title>
          <Dialog.Description>Dialog description</Dialog.Description>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
```

### The `asChild` Prop

Merge primitive behavior with your own components:

```jsx
import { Slot } from "radix-ui"

function Button({ asChild, ...props }) {
  const Comp = asChild ? Slot.Root : "button"
  return <Comp {...props} />
}

// Usage - renders as <a> with button behavior
<Button asChild>
  <a href="/contact">Contact</a>
</Button>
```

## Component Examples

### Popover

```jsx
import * as React from "react"
import { Popover } from "radix-ui"
import { MixerHorizontalIcon, Cross2Icon } from "@radix-ui/react-icons"

const PopoverDemo = () => (
  <Popover.Root>
    <Popover.Trigger asChild>
      <button aria-label="Update dimensions">
        <MixerHorizontalIcon />
      </button>
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Content sideOffset={5}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <p style={{ marginBottom: 10 }}>Dimensions</p>
          <fieldset>
            <label htmlFor="width">Width</label>
            <input id="width" defaultValue="100%" />
          </fieldset>
          <fieldset>
            <label htmlFor="height">Height</label>
            <input id="height" defaultValue="25px" />
          </fieldset>
        </div>
        <Popover.Close aria-label="Close">
          <Cross2Icon />
        </Popover.Close>
        <Popover.Arrow />
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
)
```

### Select

```jsx
import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons"

export const Select = React.forwardRef(({ children, ...props }, forwardedRef) => {
  return (
    <SelectPrimitive.Root {...props}>
      <SelectPrimitive.Trigger ref={forwardedRef}>
        <SelectPrimitive.Value />
        <SelectPrimitive.Icon>
          <ChevronDownIcon />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content>
          <SelectPrimitive.ScrollUpButton>
            <ChevronUpIcon />
          </SelectPrimitive.ScrollUpButton>
          <SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport>
          <SelectPrimitive.ScrollDownButton>
            <ChevronDownIcon />
          </SelectPrimitive.ScrollDownButton>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
})

export const SelectItem = React.forwardRef(({ children, ...props }, forwardedRef) => {
  return (
    <SelectPrimitive.Item {...props} ref={forwardedRef}>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator>
        <CheckIcon />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
})

// Usage
<Select defaultValue="2">
  <SelectItem value="1">Item 1</SelectItem>
  <SelectItem value="2">Item 2</SelectItem>
  <SelectItem value="3">Item 3</SelectItem>
</Select>
```

### Slider

```jsx
import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"

export const Slider = React.forwardRef((props, forwardedRef) => {
  const value = props.value || props.defaultValue

  return (
    <SliderPrimitive.Slider {...props} ref={forwardedRef}>
      <SliderPrimitive.Track>
        <SliderPrimitive.Range />
      </SliderPrimitive.Track>
      {value.map((_, i) => (
        <SliderPrimitive.Thumb key={i} />
      ))}
    </SliderPrimitive.Slider>
  )
})

// Usage
<Slider defaultValue={[25]} />
```

### Extending Primitives

```jsx
import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>((props, forwardedRef) => (
  <AccordionPrimitive.Item {...props} ref={forwardedRef} />
))
AccordionItem.displayName = "AccordionItem"
```

### Composing Multiple Primitives

```jsx
import * as React from "react"
import { Dialog, Tooltip } from "radix-ui"

const MyButton = React.forwardRef((props, forwardedRef) => (
  <button {...props} ref={forwardedRef} />
))

export default () => {
  return (
    <Dialog.Root>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <Dialog.Trigger asChild>
            <MyButton>Open dialog</MyButton>
          </Dialog.Trigger>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content>Opens a dialog</Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>

      <Dialog.Portal>
        <Dialog.Overlay />
        <Dialog.Content>
          <Dialog.Title>Dialog Title</Dialog.Title>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
```

## API Reference

### Label

```jsx
import { Label } from "radix-ui"

<Label.Root htmlFor="email">Email</Label.Root>
```

| Prop | Type | Default |
|------|------|---------|
| `asChild` | `boolean` | `false` |
| `htmlFor` | `string` | - |

### Visually Hidden

Hide content visually but keep it accessible to screen readers:

```jsx
import { VisuallyHidden } from "radix-ui"

<button>
  <VisuallyHidden.Root>Save document</VisuallyHidden.Root>
  <SaveIcon />
</button>
```

| Prop | Type | Default |
|------|------|---------|
| `asChild` | `boolean` | `false` |

## Available Primitives

| Component | Description |
|-----------|-------------|
| Accordion | Vertically stacked interactive headings |
| Alert Dialog | Modal dialog that interrupts user |
| Aspect Ratio | Display content within desired ratio |
| Avatar | Image with fallback |
| Checkbox | Toggle input |
| Collapsible | Expandable/collapsible content |
| Context Menu | Right-click menu |
| Dialog | Modal dialog |
| Dropdown Menu | Menu opened from button |
| Hover Card | Preview content on hover |
| Label | Accessible label |
| Menubar | Horizontal menu |
| Navigation Menu | Links with dropdowns |
| Popover | Floating content anchored to trigger |
| Progress | Progress indicator |
| Radio Group | Set of radio buttons |
| Scroll Area | Custom scrollbars |
| Select | Dropdown select |
| Separator | Visual separator |
| Slider | Value selection |
| Switch | Toggle switch |
| Tabs | Tabbed interface |
| Toast | Notification |
| Toggle | Two-state button |
| Toggle Group | Group of toggles |
| Toolbar | Group of controls |
| Tooltip | Text popup on hover |

## Styling

Radix primitives are unstyled - add your own styles:

```jsx
// With Tailwind CSS
<Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-xl">
  {/* content */}
</Dialog.Content>

// With CSS Modules
<Dialog.Content className={styles.dialogContent}>
  {/* content */}
</Dialog.Content>

// With styled-components
const StyledContent = styled(Dialog.Content)`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`
```
