# React Documentation

> Source: Context7 - /websites/react_dev
> Last Updated: 2025-11-26

## Overview

React is a JavaScript library for building user interfaces. It allows developers to create interactive web and native applications using reusable components.

## Core Concepts

### Components

React components are JavaScript functions that return markup:

```jsx
function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>
}

export default function App() {
  return <Welcome name="World" />
}
```

## Hooks

### useState

Manage component state:

```javascript
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  )
}
```

### Multiple State Variables

```javascript
import { useState } from 'react'

export default function Gallery() {
  const [index, setIndex] = useState(0)
  const [showMore, setShowMore] = useState(false)

  function handleNextClick() {
    setIndex(index + 1)
  }

  function handleMoreClick() {
    setShowMore(!showMore)
  }

  return (
    <>
      <button onClick={handleNextClick}>Next</button>
      <button onClick={handleMoreClick}>
        {showMore ? 'Hide' : 'Show'} details
      </button>
      {showMore && <p>Details here...</p>}
    </>
  )
}
```

### useEffect

Perform side effects:

```javascript
import { useState, useEffect } from 'react'

function OnlineStatus() {
  const [isOnline, setIsOnline] = useState(true)

  useEffect(() => {
    function handleOnline() {
      setIsOnline(true)
    }
    function handleOffline() {
      setIsOnline(false)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return <h1>{isOnline ? '✅ Online' : '❌ Disconnected'}</h1>
}
```

### useReducer

Complex state management:

```javascript
import { useReducer } from 'react'

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    default:
      throw new Error()
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 })

  return (
    <>
      Count: {state.count}
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
    </>
  )
}
```

### useReducer with Complex State

```javascript
import { useReducer } from 'react'

const initialState = {
  selectedId: 0,
  message: ''
}

function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection':
      return { ...state, selectedId: action.contactId, message: '' }
    case 'edited_message':
      return { ...state, message: action.message }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState)

  return (
    <div>
      <ContactList
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        message={state.message}
        dispatch={dispatch}
      />
    </div>
  )
}
```

## Custom Hooks

Reuse stateful logic:

```javascript
// useOnlineStatus.js
import { useState, useEffect } from 'react'

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true)

  useEffect(() => {
    function handleOnline() { setIsOnline(true) }
    function handleOffline() { setIsOnline(false) }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return isOnline
}
```

Using the custom hook:

```javascript
function StatusBar() {
  const isOnline = useOnlineStatus()
  return <h1>{isOnline ? '✅ Online' : '❌ Disconnected'}</h1>
}

function SaveButton() {
  const isOnline = useOnlineStatus()

  function handleSaveClick() {
    console.log('✅ Progress saved')
  }

  return (
    <button disabled={!isOnline} onClick={handleSaveClick}>
      {isOnline ? 'Save progress' : 'Reconnecting...'}
    </button>
  )
}
```

## State Preservation

React preserves state for components at the same position in the tree:

```javascript
import { useState } from 'react'

export default function App() {
  const [showB, setShowB] = useState(true)

  return (
    <div>
      <Counter />
      {showB && <Counter />}  {/* Removing this resets its state */}
      <label>
        <input
          type="checkbox"
          checked={showB}
          onChange={e => setShowB(e.target.checked)}
        />
        Render the second counter
      </label>
    </div>
  )
}

function Counter() {
  const [score, setScore] = useState(0)
  const [hover, setHover] = useState(false)

  return (
    <div
      className={hover ? 'counter hover' : 'counter'}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <h1>{score}</h1>
      <button onClick={() => setScore(score + 1)}>
        Add one
      </button>
    </div>
  )
}
```

## Event Handling

```javascript
function Button() {
  function handleClick() {
    alert('Button clicked!')
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  )
}

// Inline handler
function InlineButton() {
  return (
    <button onClick={() => alert('Clicked!')}>
      Click me
    </button>
  )
}

// With event parameter
function FormButton() {
  function handleSubmit(e) {
    e.preventDefault()
    console.log('Form submitted')
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Submit</button>
    </form>
  )
}
```

## Conditional Rendering

```javascript
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>
  }
  return <h1>Please sign in.</h1>
}

// Using ternary
function Message({ isImportant }) {
  return (
    <p className={isImportant ? 'important' : 'normal'}>
      {isImportant ? '⚠️ ' : ''}Message here
    </p>
  )
}

// Using &&
function Notification({ count }) {
  return (
    <div>
      {count > 0 && <span className="badge">{count}</span>}
    </div>
  )
}
```

## Lists and Keys

```javascript
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
        </li>
      ))}
    </ul>
  )
}
```

## Forms

```javascript
import { useState } from 'react'

function Form() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    console.log({ name, email })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        type="email"
      />
      <button type="submit">Submit</button>
    </form>
  )
}
```

## Context

Share data without prop drilling:

```javascript
import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext('light')

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext)

  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      style={{
        background: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#333' : '#fff'
      }}
    >
      Toggle Theme
    </button>
  )
}
```
